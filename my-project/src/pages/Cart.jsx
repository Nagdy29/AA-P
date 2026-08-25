import { Link, useNavigate } from "react-router-dom";

import {
  FiMinus,
  FiPlus,
  FiTrash2,
  FiArrowLeft,
  FiShoppingBag,
} from "react-icons/fi";

import { motion } from "framer-motion";

import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    subtotal,
  } = useCart();

  const navigate = useNavigate();

  if (!cart.length) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center px-6">
        <div className="text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-[30px] bg-[#f6e8ed] text-[#a9677b]">
            <FiShoppingBag size={38} />
          </div>

          <h1 className="mt-7 text-3xl font-extrabold">
            السلة فاضية
          </h1>

          <p className="mt-3 text-sm text-[#95858b]">
            اختاري المنتجات اللي عجبتك وابدئي التسوق 🤍
          </p>

          <Link
            to="/products"
            className="mt-7 inline-flex items-center gap-3 rounded-2xl bg-[#30262b] px-7 py-4 text-sm font-bold text-white"
          >
            ابدئي التسوق
            <FiArrowLeft />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
      <div className="mb-10">
        <span className="text-xs font-bold tracking-[3px] text-[#b17b8b]">
          YOUR BAG
        </span>

        <h1 className="mt-2 text-4xl font-extrabold">
          سلة التسوق
        </h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          {cart.map((item) => (
            <motion.div
              layout
              key={item.id}
              className="flex gap-4 rounded-[25px] border border-[#f0e2e7] bg-white p-4"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-28 w-24 rounded-2xl object-cover"
              />

              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between">
                  <div>
                    <span className="text-[10px] text-[#b17b8b]">
                      {item.category}
                    </span>

                    <h2 className="mt-1 font-bold">
                      {item.name}
                    </h2>
                  </div>

                  <button
                    onClick={() =>
                      removeFromCart(item.id)
                    }
                    className="text-red-400"
                  >
                    <FiTrash2 />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <strong>
                    {Number(item.price) *
                      item.quantity}{" "}
                    ج.م
                  </strong>

                  <div className="flex items-center gap-2 rounded-xl bg-[#fff5f8] p-1">
                    <button
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-white"
                    >
                      <FiMinus size={14} />
                    </button>

                    <span className="w-6 text-center text-sm font-bold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        increaseQuantity(item.id)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#30262b] text-white"
                    >
                      <FiPlus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="h-fit rounded-[30px] border border-[#f0e2e7] bg-white p-6 lg:sticky lg:top-28">
          <h2 className="text-xl font-extrabold">
            ملخص الطلب
          </h2>

          <div className="mt-7 flex justify-between">
            <span className="text-sm text-[#95858b]">
              المنتجات
            </span>

            <strong>
              {subtotal} ج.م
            </strong>
          </div>

          <div className="mt-4 flex justify-between">
            <span className="text-sm text-[#95858b]">
              الشحن
            </span>

            <span className="text-xs text-[#a9677b]">
              يُحسب في الخطوة التالية
            </span>
          </div>

          <div className="my-6 border-t border-[#f0e2e7]" />

          <div className="flex justify-between">
            <span className="font-bold">
              الإجمالي
            </span>

            <strong className="text-xl">
              {subtotal} ج.م
            </strong>
          </div>

          <button
            onClick={() =>
              navigate("/checkout")
            }
            className="mt-7 flex w-full items-center justify-center gap-3 rounded-2xl bg-[#30262b] py-4 font-bold text-white transition hover:bg-[#a9677b]"
          >
            إتمام الطلب
            <FiArrowLeft />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Cart;