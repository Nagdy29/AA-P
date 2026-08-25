import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiLock, FiMail, FiArrowLeft } from "react-icons/fi";

import { useAuth } from "../../context/AuthContext";

function AdminLogin() {
  const { user, login } = useAuth();

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (user) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      await login(email, password);

      navigate("/admin");
    } catch (error) {
      console.error(error);

      setError(
        "الإيميل أو كلمة المرور غير صحيحة"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      dir="rtl"
      className="flex min-h-screen items-center justify-center overflow-hidden bg-[#fff8fb] px-5"
    >
      {/* Background */}
      <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#efd3dc] blur-3xl" />

      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#eadde5] blur-3xl" />

      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="relative w-full max-w-md rounded-[32px] border border-[#f0e0e6] bg-white p-8 shadow-[0_30px_80px_rgba(80,40,60,0.1)]"
      >
        {/* Logo */}
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#d7a0b0] to-[#8f5d70] text-xl font-extrabold tracking-widest text-white shadow-xl shadow-[#a9677b]/20">
            AA
          </div>

          <h1 className="mt-5 text-2xl font-extrabold text-[#30262b]">
            لوحة التحكم
          </h1>

          <p className="mt-2 text-xs text-[#9b8a90]">
            أماني عبدالرحمن
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >
          {/* Email */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-[#5d4d54]">
              البريد الإلكتروني
            </label>

            <div className="flex items-center gap-3 rounded-2xl border border-[#eee0e5] bg-[#fffafc] px-4 py-3 transition focus-within:border-[#bd8799]">
              <FiMail className="text-[#a9677b]" />

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="admin@example.com"
                required
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-[#5d4d54]">
              كلمة المرور
            </label>

            <div className="flex items-center gap-3 rounded-2xl border border-[#eee0e5] bg-[#fffafc] px-4 py-3 transition focus-within:border-[#bd8799]">
              <FiLock className="text-[#a9677b]" />

              <input
                type="password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                placeholder="••••••••"
                required
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
          </div>

          {error && (
            <div className="rounded-2xl bg-red-50 px-4 py-3 text-center text-xs text-red-600">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#30262b] py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#a9677b] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              "جاري الدخول..."
            ) : (
              <>
                دخول لوحة التحكم
                <FiArrowLeft />
              </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
}

export default AdminLogin;