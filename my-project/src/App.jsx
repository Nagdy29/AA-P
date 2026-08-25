import {
  Routes,
  Route,
  Outlet,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AdminRoute from "./components/AdminRoute";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminLayout from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import ProductsAdmin from "./pages/admin/ProductsAdmin";
import OrdersAdmin from "./pages/admin/OrdersAdmin";
import ShippingAdmin from "./pages/admin/ShippingAdmin";
import SettingsAdmin from "./pages/admin/SettingsAdmin";

function StoreLayout() {
  return (
    <>
      <Navbar />

      <main className="min-h-[70vh]">
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

function App() {
  return (
    <div
      dir="rtl"
      className="min-h-screen overflow-x-hidden bg-[#fffafc]"
    >
      <Routes>

        {/* ================= STORE ================= */}

        <Route element={<StoreLayout />}>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/products"
            element={<Products />}
          />

          <Route
            path="/products/:id"
            element={<ProductDetails />}
          />

          <Route
            path="/cart"
            element={<Cart />}
          />

          <Route
            path="/checkout"
            element={<Checkout />}
          />

          <Route
            path="/order-success"
            element={<OrderSuccess />}
          />
        </Route>

        {/* ================= ADMIN LOGIN ================= */}

        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        {/* ================= ADMIN ================= */}

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route
            index
            element={<Dashboard />}
          />

          <Route
            path="products"
            element={<ProductsAdmin />}
          />

          <Route
            path="orders"
            element={<OrdersAdmin />}
          />

          <Route
            path="shipping"
            element={<ShippingAdmin />}
          />

          <Route
            path="settings"
            element={<SettingsAdmin />}
          />
        </Route>

        {/* 404 */}
        <Route
          path="*"
          element={
            <div className="flex min-h-[70vh] items-center justify-center">
              <div className="text-center">
                <h1 className="text-6xl font-extrabold text-[#a9677b]">
                  404
                </h1>

                <p className="mt-3 text-sm text-[#95858b]">
                  الصفحة غير موجودة
                </p>
              </div>
            </div>
          }
        />

      </Routes>
    </div>
  );
}

export default App;