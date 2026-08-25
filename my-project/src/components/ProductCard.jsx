import { motion, AnimatePresence } from "framer-motion";
import {
  FiHeart,
  FiShoppingBag,
  FiCheck,
  FiX,
} from "react-icons/fi";

import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const [showAlert, setShowAlert] =
    useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    // إضافة المنتج للسلة
    addToCart(product);

    // إظهار التنبيه
    setShowAlert(true);

    // إخفاء التنبيه تلقائيًا
    setTimeout(() => {
      setShowAlert(false);
    }, 2500);
  };

  return (
    <>
      <motion.article
        initial={{
          opacity: 0,
          y: 30,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.15,
        }}
        whileHover={{
          y: -8,
        }}
        transition={{
          duration: 0.45,
        }}
        className="group overflow-hidden rounded-[28px] border border-[#f0e3e8] bg-white shadow-[0_10px_40px_rgba(70,40,50,0.05)]"
      >
        {/* IMAGE */}

        <Link
          to={`/products/${product.id}`}
          className="relative block h-[330px] overflow-hidden bg-[#f7eff2]"
        >
          <img
            src={
              product.image ||
              "https://placehold.co/600x700/f7eff2/9a6979?text=AA"
            }
            alt={product.name}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
          />

          {/* FEATURED */}

          {product.featured && (
            <span className="absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold text-[#a9677b] shadow-sm">
              ✦ مميز
            </span>
          )}

          {/* HEART */}

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#765963] shadow-sm transition hover:scale-110 hover:text-[#c46e88]"
          >
            <FiHeart />
          </button>
        </Link>

        {/* CONTENT */}

        <div className="p-5">
          {/* CATEGORY */}

          <span className="text-[10px] font-semibold text-[#b17b8b]">
            {product.category}
          </span>

          {/* NAME */}

          <Link
            to={`/products/${product.id}`}
          >
            <h3 className="mt-1.5 font-bold text-[#30262b]">
              {product.name}
            </h3>
          </Link>

          {/* DESCRIPTION */}

          <p className="mt-2 line-clamp-2 text-xs leading-6 text-[#9a898f]">
            {product.description}
          </p>

          {/* PRICE + CART */}

          <div className="mt-5 flex items-center justify-between">
            <div>
              <strong className="block text-[17px] font-extrabold">
                {Number(product.price)} ج.م
              </strong>

              {product.oldPrice && (
                <del className="text-[10px] text-[#b9a8ae]">
                  {Number(product.oldPrice)} ج.م
                </del>
              )}
            </div>

            {/* ADD TO CART */}

            <motion.button
              type="button"
              onClick={handleAddToCart}
              whileHover={{
                scale: 1.08,
                rotate: -5,
              }}
              whileTap={{
                scale: 0.92,
              }}
              className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f6e8ed] text-[#a9677b] transition hover:bg-[#a9677b] hover:text-white"
              title="إضافة للسلة"
            >
              <FiShoppingBag />
            </motion.button>
          </div>
        </div>
      </motion.article>

      {/* ================================= */}
      {/* SUCCESS ALERT */}
      {/* ================================= */}

      <AnimatePresence>
        {showAlert && (
          <motion.div
            initial={{
              opacity: 0,
              x: 100,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              x: 100,
              scale: 0.9,
            }}
            transition={{
              duration: 0.3,
            }}
            className="fixed bottom-6 right-6 z-[9999] w-[340px] max-w-[calc(100vw-32px)]"
            dir="rtl"
          >
            <div className="overflow-hidden rounded-2xl border border-[#ead9df] bg-white shadow-[0_20px_60px_rgba(60,30,40,0.18)]">
              
              {/* TOP */}

              <div className="flex items-center gap-4 p-4">

                {/* CHECK */}

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f6e8ed] text-xl text-[#a9677b]">
                  <FiCheck />
                </div>

                {/* TEXT */}

                <div className="min-w-0 flex-1">
                  <h4 className="font-extrabold text-[#30262b]">
                    تم إضافة المنتج ❤️
                  </h4>

                  <p className="mt-1 truncate text-xs text-[#95858b]">
                    {product.name}
                  </p>

                  <p className="mt-1 text-[11px] text-[#b17b8b]">
                    تمت إضافته إلى سلة التسوق
                  </p>
                </div>

                {/* CLOSE */}

                <button
                  type="button"
                  onClick={() =>
                    setShowAlert(false)
                  }
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#9a898f] transition hover:bg-[#fff1f5] hover:text-[#a9677b]"
                >
                  <FiX />
                </button>
              </div>

              {/* PROGRESS */}

              <motion.div
                initial={{
                  width: "100%",
                }}
                animate={{
                  width: "0%",
                }}
                transition={{
                  duration: 2.5,
                  ease: "linear",
                }}
                className="h-1 bg-[#a9677b]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default ProductCard;