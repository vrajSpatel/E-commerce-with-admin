"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { addToCart, setItemQuantity, removeFromCart, countItems, subtotalCents } from "./cart-logic";
import { readCart, writeCart } from "./cart-storage";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  // False until the saved cart has been read. Pages use it to show
  // "Loading cart…" instead of flashing "Your cart is empty".
  const [loaded, setLoaded] = useState(false);

  // localStorage only exists in the browser, so it's read after the first
  // render. Reading it during render would make the server HTML (empty cart)
  // differ from the browser's first render (a hydration mismatch).
  useEffect(() => {
    setItems(readCart());
    setLoaded(true);
  }, []);

  // Save after every change, but not before loading: that would overwrite
  // the saved cart with the empty starting value.
  useEffect(() => {
    if (loaded) writeCart(items);
  }, [items, loaded]);

  const value = {
    items,
    loaded,
    itemCount: countItems(items),
    subtotalCents: subtotalCents(items),
    addItem: (product, quantity) => setItems((current) => addToCart(current, product, quantity)),
    setQuantity: (productId, quantity) => setItems((current) => setItemQuantity(current, productId, quantity)),
    removeItem: (productId) => setItems((current) => removeFromCart(current, productId)),
    clearCart: () => setItems([]),
  };

  return <CartContext value={value}>{children}</CartContext>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used inside <CartProvider>");
  return cart;
}
