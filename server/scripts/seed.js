// Fills the database with demo data: categories, products, users and
// about 50 orders spread over the last 30 days (so the dashboard has numbers).
// WARNING: it first deletes all existing users, categories, products and orders.
// Run with: npm run seed
import mongoose from "mongoose";
import { connectDB } from "../src/config/db.js";
import { hashPassword } from "../src/lib/password.js";
import { slugify } from "../src/lib/slugify.js";
import User from "../src/models/User.js";
import Category from "../src/models/Category.js";
import Product from "../src/models/Product.js";
import Order from "../src/models/Order.js";
import { categories, products, demoCustomer, sampleCustomers, addresses } from "./seed-data.js";

const ORDER_COUNT = 50;
const ORDER_HISTORY_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;

function randomInt(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function pick(list) {
  return list[randomInt(0, list.length - 1)];
}

function daysAgo(days) {
  return new Date(Date.now() - days * DAY_MS);
}

// Placeholder product photo that shows the product's name.
function placeholderImage(name) {
  return `https://placehold.co/800x800/f4f4f5/52525b/png?text=${encodeURIComponent(name)}`;
}

// Older orders have moved further along: PAID -> SHIPPED -> DELIVERED.
function statusForAge(ageInDays) {
  if (Math.random() < 0.08) return "CANCELLED";
  if (ageInDays >= 7) return "DELIVERED";
  if (ageInDays >= 3) return "SHIPPED";
  if (ageInDays >= 1) return "PAID";
  return pick(["PENDING_PAYMENT", "PAID"]);
}

// One order with 1 to 3 different products, priced from the products' current prices.
function buildOrder(customer, sellableProducts) {
  const ageInDays = Math.random() * ORDER_HISTORY_DAYS;
  const createdAt = daysAgo(ageInDays);

  const itemCount = randomInt(1, 3);
  const chosen = new Set();
  while (chosen.size < itemCount) {
    chosen.add(pick(sellableProducts));
  }

  const items = [...chosen].map((product) => ({
    product: product._id,
    name: product.name,
    unitPriceCents: product.priceCents,
    quantity: Math.random() < 0.8 ? 1 : 2,
  }));

  const totalCents = items.reduce((sum, item) => sum + item.unitPriceCents * item.quantity, 0);

  return {
    user: customer._id,
    items,
    status: statusForAge(ageInDays),
    totalCents,
    shipping: { name: customer.name, ...pick(addresses) },
    createdAt,
    updatedAt: createdAt,
  };
}

function requireEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is not set. Add it to server/.env (see server/.env.example).`);
  }
  return value;
}

async function seed() {
  const adminEmail = requireEnv("ADMIN_EMAIL");
  const adminPassword = requireEnv("ADMIN_PASSWORD");
  if (adminPassword.length < 8) {
    throw new Error("ADMIN_PASSWORD must be at least 8 characters.");
  }

  await connectDB();

  console.log("Clearing old data...");
  await Promise.all([
    User.deleteMany({}),
    Category.deleteMany({}),
    Product.deleteMany({}),
    Order.deleteMany({}),
  ]);

  // Make MongoDB's indexes match the ones declared in the schemas
  // (creates missing ones, drops ones no longer in the code).
  console.log("Syncing indexes...");
  await Promise.all([User.syncIndexes(), Category.syncIndexes(), Product.syncIndexes(), Order.syncIndexes()]);

  console.log("Creating users...");
  const [admin, demo] = await User.create([
    {
      name: "Store Admin",
      email: adminEmail,
      passwordHash: await hashPassword(adminPassword),
      role: "ADMIN",
    },
    {
      name: demoCustomer.name,
      email: demoCustomer.email,
      passwordHash: await hashPassword(demoCustomer.password),
    },
  ]);

  // Hash once and reuse: hashing is deliberately slow.
  const sharedHash = await hashPassword("customer12345");
  const others = await User.insertMany(
    sampleCustomers.map((customer) => ({ ...customer, passwordHash: sharedHash }))
  );

  console.log("Creating categories and products...");
  const savedCategories = await Category.insertMany(categories);
  const categoryIdBySlug = new Map(savedCategories.map((category) => [category.slug, category._id]));

  const savedProducts = await Product.insertMany(
    products.map((product) => {
      // Spread creation dates so "Newest" sorting shows a real order.
      const createdAt = daysAgo(randomInt(1, 60));
      return {
        ...product,
        slug: slugify(product.name),
        imageUrl: placeholderImage(product.name),
        category: categoryIdBySlug.get(product.category),
        createdAt,
        updatedAt: createdAt,
      };
    })
  );

  // Orders only for products that are still for sale. Seeded orders don't
  // change stock: the stock numbers above are simply "what's left now".
  console.log("Creating orders...");
  const sellable = savedProducts.filter((product) => product.isActive);
  const orders = [];
  for (let i = 0; i < ORDER_COUNT; i++) {
    // Every 10th order belongs to the demo customer, so "My Orders" has history.
    const customer = i % 10 === 0 ? demo : pick(others);
    orders.push(buildOrder(customer, sellable));
  }
  await Order.insertMany(orders);

  console.log(`
Done:
  ${await User.countDocuments()} users, ${savedCategories.length} categories,
  ${savedProducts.length} products, ${await Order.countDocuments()} orders

Log in as:
  Admin:    ${admin.email} (password from ADMIN_PASSWORD in server/.env)
  Customer: ${demo.email} / ${demoCustomer.password}`);
}

try {
  await seed();
} catch (error) {
  console.error("Seeding failed:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
