import {
  useEffect,
  useState,
} from "react";

import {
  Link,
  useParams,
} from "react-router-dom";

import {
  FiArrowRight,
  FiMinus,
  FiPlus,
  FiShoppingBag,
} from "react-icons/fi";

import { motion } from "framer-motion";

import {
  getProductById,
  getProducts,
} from "../firebase/products";

import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();

  const { addToCart } = useCart();

  const [product, setProduct] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [quantity, setQuantity] =
    useState(1);

  const [related, setRelated] =
    useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const data =
          await getProductById(id);

        setProduct(data);

        const all =
          await getProducts();

        setRelated(
          all
            .filter(
              (item) =>
                item.id !== id &&
                item.category ===
                  data?.category
            )
            .slice(0, 4)
        );
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#efd9e0] border-t-[#a9677b]" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center">
        <h1 className="text-2xl font-bold">
          المنتج غير موجود
        </h1>

        <Link
          to="/products"
          className="mt-5 text-[#a9677b]"
        >
          الرجوع للمنتجات
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
      <Link
        to="/products"
        className="mb-8 inline-flex items-center gap-2 text-xs font-semibold text-[#a9677b]"
      >
        <FiArrowRight />
        رجوع للمنتجات
      </Link>

      <div className="grid gap-10 lg:grid-cols-2">
        <motion.div
          initial={{
            opacity: 0,
            x: -30,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          className="overflow-hidden rounded-[35px] bg-[#f7eff2]"
        >
          <img
            src={
              product.image ||
              "https://placehold.co/800x900/f7eff2/9a6979?text=AA"
            }
            alt={product.name}
            className="h-[550px] w-full object-cover"
          />
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            x: 30,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          className="flex flex-col justify-center"
        >
          <span className="text-xs font-bold tracking-widest text-[#b17b8b]">
            {product.category}
          </span>

          <h1 className="mt-3 text-4xl font-extrabold">
            {product.name}
          </h1>

          <div className="mt-6 flex items-center gap-4">
            <strong className="text-3xl text-[#a9677b]">
              {Number(product.price)} ج.م
            </strong>

            {product.oldPrice && (
              <del className="text-sm text-[#b9a8ae]">
                {Number(product.oldPrice)} ج.م
              </del>
            )}
          </div>

          <p className="mt-7 leading-8 text-[#89777e]">
            {product.description}
          </p>

          <div className="mt-8 flex items-center gap-4">
            <span className="text-sm font-bold">
              الكمية
            </span>

            <div className="flex items-center gap-2 rounded-2xl bg-[#fff2f5] p-1">
              <button
                onClick={() =>
                  setQuantity(
                    Math.max(1, quantity - 1)
                  )
                }
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white"
              >
                <FiMinus />
              </button>

              <span className="w-8 text-center font-bold">
                {quantity}
              </span>

              <button
                onClick={() =>
                  setQuantity(quantity + 1)
                }
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#30262b] text-white"
              >
                <FiPlus />
              </button>
            </div>
          </div>

          <button
            onClick={handleAdd}
            className="mt-8 flex items-center justify-center gap-3 rounded-2xl bg-[#30262b] py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-[#a9677b]"
          >
            <FiShoppingBag />
            إضافة للسلة
          </button>
        </motion.div>
      </div>

      {related.length > 0 && (
        <div className="mt-24">
          <h2 className="mb-8 text-2xl font-extrabold">
            ممكن يعجبك كمان
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/products/${item.id}`}
                className="overflow-hidden rounded-[25px] border border-[#f0e2e7] bg-white"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-64 w-full object-cover"
                />

                <div className="p-4">
                  <h3 className="font-bold">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-[#a9677b]">
                    {item.price} ج.م
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default ProductDetails;