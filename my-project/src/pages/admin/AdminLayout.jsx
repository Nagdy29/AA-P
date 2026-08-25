import {
  Link,
  Outlet,
  useNavigate,
} from "react-router-dom";

import {
  FiGrid,
  FiPackage,
  FiShoppingBag,
  FiTruck,
  FiSettings,
  FiLogOut,
  FiHome,
} from "react-icons/fi";

import { useAuth } from "../../context/AuthContext";

function AdminLayout() {
  const {
    logout,
  } = useAuth();

  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();

    navigate("/admin/login");
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#fff9fb]"
    >
      <div className="flex min-h-screen">

        <aside className="hidden w-64 shrink-0 border-l border-[#eee1e6] bg-white p-5 lg:block">
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#d7a0b0] to-[#8f5d70] font-extrabold text-white">
              AA
            </div>

            <div>
              <h2 className="text-sm font-extrabold">
                أماني عبدالرحمن
              </h2>

              <p className="text-[9px] text-[#a9677b]">
                ADMIN PANEL
              </p>
            </div>
          </div>

          <nav className="space-y-2">
            <AdminLink
              to="/admin"
              icon={<FiGrid />}
              text="الرئيسية"
            />

            <AdminLink
              to="/admin/products"
              icon={<FiPackage />}
              text="المنتجات"
            />

            <AdminLink
              to="/admin/orders"
              icon={<FiShoppingBag />}
              text="الطلبات"
            />

            <AdminLink
              to="/admin/shipping"
              icon={<FiTruck />}
              text="الشحن"
            />

            <AdminLink
              to="/admin/settings"
              icon={<FiSettings />}
              text="الإعدادات"
            />

            <Link
              to="/"
              className="mt-8 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-[#75656b] hover:bg-[#fff3f6]"
            >
              <FiHome />
              المتجر
            </Link>
          </nav>

          <button
            onClick={handleLogout}
            className="mt-5 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm text-red-500 hover:bg-red-50"
          >
            <FiLogOut />
            تسجيل الخروج
          </button>
        </aside>

        <main className="min-w-0 flex-1">
          <div className="p-5 lg:p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

function AdminLink({
  to,
  icon,
  text,
}) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-[#67565d] transition hover:bg-[#fff1f5] hover:text-[#a9677b]"
    >
      {icon}
      {text}
    </Link>
  );
}

export default AdminLayout;