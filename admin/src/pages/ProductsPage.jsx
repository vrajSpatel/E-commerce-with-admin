import { useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router";
import { apiRequest } from "../lib/api.js";
import { formatPrice } from "../lib/format.js";

export default function ProductsPage() {
  // The search lives in the URL (?q=...), like the storefront's filters.
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const location = useLocation();
  const message = location.state?.message; // e.g. "Saved Stride Pro 3" after the form

  const [data, setData] = useState(null); // { products, lowStockThreshold }
  const [error, setError] = useState("");

  useEffect(() => {
    setData(null);
    setError("");
    apiRequest(`/api/admin/products?q=${encodeURIComponent(q)}`)
      .then(setData)
      .catch((err) => setError(err.message));
  }, [q]);

  function handleSearch(event) {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("q").trim();
    setSearchParams(value ? { q: value } : {});
  }

  const lowStockCount = data ? data.products.filter((p) => p.isActive && p.stock <= data.lowStockThreshold).length : 0;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">Products</h1>
        <Link to="/products/new" className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark">
          New product
        </Link>
      </div>

      {message && (
        <p role="status" className="mt-4 rounded-md bg-accent/10 px-3 py-2 text-sm text-zinc-800">
          {message}
        </p>
      )}

      <form onSubmit={handleSearch} className="mt-4 flex gap-2" key={q}>
        <input
          name="q"
          type="search"
          defaultValue={q}
          placeholder="Search by name, e.g. trail"
          className="w-full max-w-sm rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
        />
        <button type="submit" className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium hover:bg-zinc-50">
          Search
        </button>
      </form>

      {error && <p className="mt-6 text-red-600">{error}</p>}
      {!data && !error && <p className="mt-6 text-zinc-500">Loading products…</p>}

      {data && (
        <>
          <p className="mt-4 text-sm text-zinc-600">
            {data.products.length} products
            {lowStockCount > 0 && (
              <span className="font-medium text-accent">
                {" "}· {lowStockCount} low on stock ({data.lowStockThreshold} or fewer)
              </span>
            )}
          </p>

          {data.products.length === 0 ? (
            <p className="mt-6 rounded-lg border border-dashed border-zinc-300 bg-white p-8 text-center text-zinc-600">
              No products match &quot;{q}&quot;.
            </p>
          ) : (
            // On phones the table scrolls sideways instead of squashing.
            <div className="mt-3 overflow-x-auto rounded-lg border border-zinc-200 bg-white">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase tracking-wide text-zinc-500">
                  <tr>
                    <th className="px-4 py-3">Product</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3">Stock</th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {data.products.map((product) => {
                    const lowStock = product.isActive && product.stock <= data.lowStockThreshold;
                    return (
                      <tr key={product.id} className={lowStock ? "bg-accent/5" : ""}>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <img src={product.imageUrl} alt="" width={40} height={40} className="h-10 w-10 rounded bg-zinc-100 object-cover" />
                            <span className={product.isActive ? "font-medium" : "font-medium text-zinc-400"}>{product.name}</span>
                            {!product.isActive && (
                              <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-500">Inactive</span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-zinc-600">{product.category?.name}</td>
                        <td className="px-4 py-3">{formatPrice(product.priceCents)}</td>
                        <td className={`px-4 py-3 ${lowStock ? "font-semibold text-accent" : ""}`}>
                          {product.stock}
                          {lowStock && <span className="ml-1 text-xs font-medium">{product.stock === 0 ? "Sold out" : "Low"}</span>}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Link to={`/products/${product.id}/edit`} className="font-medium text-accent hover:text-accent-dark">
                            Edit
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}
