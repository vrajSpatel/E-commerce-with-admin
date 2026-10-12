import { Routes, Route } from "react-router";
import RequireAdmin from "./components/RequireAdmin.jsx";
import AdminLayout from "./components/AdminLayout.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";
import ProductFormPage from "./pages/ProductFormPage.jsx";

// Maps URLs (under /admin) to pages. Everything except /login is wrapped in
// RequireAdmin, then AdminLayout (header + nav).
export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<RequireAdmin />}>
        <Route element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="products/new" element={<ProductFormPage />} />
          {/* :id is a URL parameter, read with useParams() */}
          <Route path="products/:id/edit" element={<ProductFormPage />} />
          {/* "*" matches any URL not matched above */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
