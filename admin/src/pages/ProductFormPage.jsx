import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { apiRequest } from "../lib/api.js";
import { centsToDollars, dollarsToCents } from "../lib/format.js";
import TextField from "../components/TextField.jsx";

const inputClass =
  "mt-1 block w-full rounded-md border border-zinc-300 bg-white px-3 py-2 outline-none focus:border-accent focus:ring-2 focus:ring-accent/20";

// One form for both /products/new and /products/:id/edit.
export default function ProductFormPage() {
  const { id } = useParams(); // undefined when creating
  const isNew = !id;
  const navigate = useNavigate();

  const [categories, setCategories] = useState(null);
  const [product, setProduct] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [pending, setPending] = useState(false);

  // Load the categories for the dropdown, and the product when editing.
  useEffect(() => {
    const requests = [apiRequest("/api/categories")];
    if (!isNew) requests.push(apiRequest(`/api/admin/products/${id}`));

    Promise.all(requests)
      .then(([categoryData, productData]) => {
        setCategories(categoryData.categories);
        if (productData) setProduct(productData.product);
      })
      .catch((err) => setLoadError(err.message));
  }, [id, isNew]);

  if (loadError) return <p className="text-red-600">{loadError}</p>;
  if (!categories || (!isNew && !product)) return <p className="text-zinc-500">Loading…</p>;

  async function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const body = {
      name: form.get("name"),
      description: form.get("description"),
      priceCents: dollarsToCents(form.get("price")),
      stock: Number(form.get("stock")),
      imageUrl: form.get("imageUrl"),
      category: form.get("category"),
      isActive: form.get("isActive") === "on", // a checked checkbox sends "on"
    };

    setPending(true);
    setError("");
    setFieldErrors({});

    try {
      const saved = isNew
        ? await apiRequest("/api/admin/products", { method: "POST", body })
        : await apiRequest(`/api/admin/products/${id}`, { method: "PUT", body });
      navigate("/products", { state: { message: `Saved ${saved.product.name}.` } });
    } catch (err) {
      setError(err.message);
      setFieldErrors(err.fields || {});
      setPending(false);
    }
  }

  async function handleRemove() {
    const ok = window.confirm(
      `Remove "${product.name}"?\n\nIf it has been ordered before, it will be hidden from the store instead of deleted.`
    );
    if (!ok) return;

    try {
      const { result } = await apiRequest(`/api/admin/products/${id}`, { method: "DELETE" });
      const message =
        result === "deleted"
          ? `Deleted ${product.name}.`
          : `${product.name} has orders, so it was deactivated (hidden from the store) instead of deleted.`;
      navigate("/products", { state: { message } });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="max-w-2xl">
      <Link to="/products" className="text-sm text-zinc-500 hover:text-zinc-900">
        ← Products
      </Link>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">{isNew ? "New product" : `Edit ${product.name}`}</h1>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-lg border border-zinc-200 bg-white p-4">
        {error && (
          <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        <TextField label="Name" name="name" defaultValue={product?.name} required error={fieldErrors.name} />

        <label className="block">
          <span className="text-sm font-medium text-zinc-700">Description</span>
          <textarea name="description" rows={4} defaultValue={product?.description} required className={inputClass} />
          {fieldErrors.description && <span className="mt-1 block text-sm text-red-600">{fieldErrors.description}</span>}
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Price (USD)"
            name="price"
            type="number"
            min="0"
            step="0.01"
            defaultValue={product ? centsToDollars(product.priceCents) : ""}
            required
            error={fieldErrors.priceCents}
          />
          <TextField
            label="Stock"
            name="stock"
            type="number"
            min="0"
            step="1"
            defaultValue={product?.stock ?? 0}
            required
            error={fieldErrors.stock}
          />
        </div>

        <TextField
          label="Image URL"
          name="imageUrl"
          type="url"
          placeholder="https://placehold.co/800x800/png?text=New+Sneaker"
          defaultValue={product?.imageUrl}
          required
          error={fieldErrors.imageUrl}
        />

        <label className="block">
          <span className="text-sm font-medium text-zinc-700">Category</span>
          <select name="category" defaultValue={product?.category?.slug ?? ""} required className={inputClass}>
            <option value="" disabled>
              Choose a category
            </option>
            {categories.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
          {fieldErrors.category && <span className="mt-1 block text-sm text-red-600">{fieldErrors.category}</span>}
        </label>

        <label className="flex items-center gap-2">
          <input type="checkbox" name="isActive" defaultChecked={product?.isActive ?? true} className="h-4 w-4 accent-accent" />
          <span className="text-sm text-zinc-700">Active (shown in the store)</span>
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="submit"
            disabled={pending}
            className="rounded-md bg-accent px-5 py-2 font-medium text-white hover:bg-accent-dark disabled:opacity-60"
          >
            {pending ? "Saving…" : isNew ? "Create product" : "Save changes"}
          </button>
          {!isNew && (
            <button type="button" onClick={handleRemove} className="text-sm font-medium text-zinc-500 hover:text-red-600">
              Remove product
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
