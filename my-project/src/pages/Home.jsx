import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FiArrowLeft,
  FiArrowUpLeft,
} from "react-icons/fi";

import { getProducts } from "../firebase/products";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  // =========================
  // تحميل المنتجات
  // =========================
useEffect(() => {
  const loadProducts = async () => {
    try {
      setLoading(true);

      const data =
        await getProducts();

      console.log(
        "🔥 HOME PRODUCTS:",
        data
      );

      // المنتجات المتاحة فقط
      const availableProducts =
        data.filter(
          (product) =>
            product.available !== false
        );

      // المنتجات المميزة
      const featuredProducts =
        availableProducts.filter(
          (product) =>
            product.featured === true
        );

      // لو فيه مميزة نعرضها
      // لو مفيش نعرض المنتجات العادية
      setProducts(
        featuredProducts.length > 0
          ? featuredProducts
          : availableProducts
      );

    } catch (error) {
      console.error(
        "❌ HOME PRODUCTS ERROR:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  loadProducts();
}, []);

  return (
    <div>

      {/* ========================= */}
      {/* HERO */}
      {/* ========================= */}

      <section className="relative min-h-[650px] overflow-hidden">

        <div className="absolute -right-32 top-10 h-[500px] w-[500px] rounded-full bg-[#f4dfe6]/70 blur-3xl" />

        <div className="absolute -left-32 bottom-0 h-[350px] w-[350px] rounded-full bg-[#eee0e7]/60 blur-3xl" />

        <div className="relative mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8">

          {/* Text */}

          <div className="z-10">

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
              }}
              className="mb-5 inline-flex rounded-full border border-[#ead4dc] bg-white/70 px-4 py-2 text-[11px] font-semibold text-[#a9677b] backdrop-blur"
            >
              ✦ المجموعة الجديدة وصلت
            </motion.div>

            <motion.h1
              initial={{
                opacity: 0,
                y: 35,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.15,
                duration: 0.7,
              }}
              className="max-w-2xl text-5xl font-extrabold leading-[1.25] text-[#30262b] sm:text-6xl lg:text-7xl"
            >
              أناقتك تبدأ من

              <span className="mt-2 block text-[#a9677b]">
                تفاصيلك
              </span>
            </motion.h1>

            <motion.p
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.3,
                duration: 0.6,
              }}
              className="mt-6 max-w-xl text-sm leading-8 text-[#8e7c83] sm:text-base"
            >
              اكتشفي تشكيلتنا المختارة بعناية من الملابس والشنط والإكسسوارات، لتكملي كل إطلالة بطريقتك الخاصة.
            </motion.p>

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.45,
              }}
              className="mt-8 flex flex-wrap gap-3"
            >

              <Link
                to="/products"
                className="group flex items-center gap-3 rounded-2xl bg-[#30262b] px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-black/10 transition hover:-translate-y-1 hover:bg-[#a9677b]"
              >
                تسوقي الآن

                <FiArrowLeft className="transition group-hover:-translate-x-1" />
              </Link>

              <Link
                to="/products"
                className="rounded-2xl border border-[#e9d8df] bg-white px-7 py-4 text-sm font-semibold text-[#59484f] transition hover:-translate-y-1 hover:border-[#c995a6]"
              >
                اكتشفي المجموعة
              </Link>

            </motion.div>

          </div>

          {/* Logo Circle */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.7,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.8,
            }}
            className="relative mx-auto hidden h-[460px] w-[460px] items-center justify-center lg:flex"
          >

            <motion.div
              animate={{
                y: [0, -18, 0],
                rotate: [-3, 3, -3],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative flex h-[350px] w-[350px] items-center justify-center rounded-full bg-gradient-to-br from-[#d9a5b5] via-[#bb7e93] to-[#7e5263] shadow-[0_40px_100px_rgba(130,70,90,0.25)]"
            >

              <div className="absolute inset-5 rounded-full border border-white/20" />

              <div className="text-center text-white">

                <div className="text-8xl font-extrabold tracking-[12px]">
                  AA
                </div>

                <div className="mt-3 text-[10px] tracking-[5px] opacity-80">
                  AMANI ABD ELRAHMAN
                </div>

              </div>

            </motion.div>

            <motion.div
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="absolute right-5 top-16 rounded-3xl border border-white bg-white/80 p-5 shadow-xl backdrop-blur"
            >
              ✨
            </motion.div>

            <motion.div
              animate={{
                y: [0, 15, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute bottom-20 left-0 rounded-3xl border border-white bg-white/80 p-5 shadow-xl backdrop-blur"
            >
              👜
            </motion.div>

          </motion.div>

        </div>

      </section>

      {/* ========================= */}
      {/* Categories */}
      {/* ========================= */}

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">

        <div className="mb-10 text-center">

          <span className="text-xs font-semibold tracking-widest text-[#b17b8b]">
            DISCOVER
          </span>

          <h2 className="mt-2 text-3xl font-extrabold text-[#30262b]">
            اختاري ستايلك
          </h2>

          <p className="mt-3 text-sm text-[#9a898f]">
            كل اللي تحتاجيه لإطلالة مميزة
          </p>

        </div>

        <div className="grid gap-5 md:grid-cols-3">

          {[
            {
              title: "ملابس",
              subtitle: "أناقة كل يوم",
              icon: "👗",
              category: "ملابس",
            },
            {
              title: "شنط",
              subtitle: "تفاصيل تكمل إطلالتك",
              icon: "👜",
              category: "شنط",
            },
            {
              title: "إكسسوارات",
              subtitle: "لمستك الخاصة",
              icon: "✨",
              category: "إكسسوارات",
            },
          ].map(
            (item, index) => (

              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  y: 35,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.1,
                }}
              >

                <Link
                  to={`/products?category=${item.category}`}
                  className="group relative block overflow-hidden rounded-[30px] border border-[#f0e2e7] bg-white p-8 shadow-[0_10px_35px_rgba(70,40,50,0.04)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_25px_55px_rgba(90,40,60,0.1)]"
                >

                  <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-[#f7e8ed] transition duration-500 group-hover:scale-150" />

                  <div className="relative">

                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f8edf0] text-3xl">
                      {item.icon}
                    </div>

                    <h3 className="text-xl font-bold">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs text-[#9b8a90]">
                      {item.subtitle}
                    </p>

                    <div className="mt-7 flex h-10 w-10 items-center justify-center rounded-full bg-[#30262b] text-white transition group-hover:bg-[#a9677b]">
                      <FiArrowUpLeft />
                    </div>

                  </div>

                </Link>

              </motion.div>

            )
          )}

        </div>

      </section>

      {/* ========================= */}
      {/* Products */}
      {/* ========================= */}

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">

        <div className="mb-10 flex items-end justify-between">

          <div>

            <span className="text-xs font-semibold tracking-widest text-[#b17b8b]">
              AA COLLECTION
            </span>

            <h2 className="mt-2 text-3xl font-extrabold">
              أحدث المنتجات
            </h2>

          </div>

          <Link
            to="/products"
            className="hidden text-xs font-semibold text-[#a9677b] transition hover:-translate-x-1 sm:block"
          >
            مشاهدة كل المنتجات ←
          </Link>

        </div>

        {loading ? (

          <div className="flex justify-center py-20">

            <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#efd9e0] border-t-[#a9677b]" />

          </div>

        ) : products.length === 0 ? (

          <div className="rounded-[30px] border border-dashed border-[#ead9df] bg-white py-20 text-center">

            <div className="text-4xl">
              🛍️
            </div>

            <p className="mt-4 text-sm text-[#95858b]">
              مفيش منتجات متاحة حاليًا
            </p>

            <Link
              to="/products"
              className="mt-5 inline-block rounded-xl bg-[#a9677b] px-5 py-3 text-sm font-bold text-white"
            >
              مشاهدة المنتجات
            </Link>

          </div>

        ) : (

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {products
              .slice(0, 8)
              .map(
                (product) => (

                  <ProductCard
                    key={product.id}
                    product={product}
                  />

                )
              )}

          </div>

        )}

      </section>

      {/* ========================= */}
      {/* CTA */}
      {/* ========================= */}

      <section className="mx-auto mb-24 max-w-7xl px-6 lg:px-8">

        <div className="relative overflow-hidden rounded-[35px] bg-[#30262b] px-8 py-16 text-center text-white sm:px-16">

          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#a9677b]/30 blur-3xl" />

          <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-[#d59bad]/20 blur-3xl" />

          <div className="relative">

            <span className="text-xs tracking-widest text-[#ddb1bf]">
              AA — AMANI ABD ELRAHMAN
            </span>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              خلي إطلالتك تحكي عنكِ ✨
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/60">
              اختاري القطع اللي تشبهك وخلي كل تفصيلة تكمل أناقتك.
            </p>

            <Link
              to="/products"
              className="mt-7 inline-flex rounded-2xl bg-white px-7 py-3.5 text-sm font-bold text-[#30262b] transition hover:-translate-y-1 hover:bg-[#f6e7ec]"
            >
              اكتشفي المنتجات
            </Link>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;