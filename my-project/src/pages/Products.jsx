import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  useSearchParams,
} from "react-router-dom";

import {
  FiSearch,
  FiSliders,
} from "react-icons/fi";

import {
  getProducts,
} from "../firebase/products";

import ProductCard from "../components/ProductCard";

function Products() {
  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [
    searchParams,
  ] = useSearchParams();

  const urlCategory =
    searchParams.get(
      "category"
    ) || "الكل";

  const [
    category,
    setCategory,
  ] = useState(
    urlCategory
  );

  const [search, setSearch] =
    useState("");

  const [sort, setSort] =
    useState("newest");

  // ===============================
  // CATEGORY FROM URL
  // ===============================

  useEffect(() => {
    setCategory(
      urlCategory
    );
  }, [urlCategory]);

  // ===============================
  // LOAD PRODUCTS
  // ===============================

  useEffect(() => {
    let mounted = true;

    const loadProducts =
      async () => {
        try {
          setLoading(true);
          setError("");

          console.log(
            "🔄 Loading products..."
          );

          const data =
            await getProducts();

          console.log(
            "🔥 Store products:",
            data
          );

          if (!mounted) return;

          // المنتج يظهر طالما available
          const availableProducts =
            data.filter(
              (product) =>
                product.available !==
                false
            );

          console.log(
            "✅ Available products:",
            availableProducts
          );

          setProducts(
            availableProducts
          );
        } catch (error) {
          console.error(
            "❌ Products page error:",
            error
          );

          if (!mounted) return;

          setError(
            "حصل خطأ أثناء تحميل المنتجات"
          );
        } finally {
          if (mounted) {
            setLoading(false);
          }
        }
      };

    loadProducts();

    return () => {
      mounted = false;
    };
  }, []);

  // ===============================
  // FILTER
  // ===============================

  const filteredProducts =
    useMemo(() => {
      let result =
        products.filter(
          (product) => {

            const categoryMatch =
              category === "الكل" ||
              product.category ===
                category;

            const searchMatch =
              String(
                product.name || ""
              )
                .toLowerCase()
                .includes(
                  search
                    .toLowerCase()
                );

            return (
              categoryMatch &&
              searchMatch
            );
          }
        );

      // NEWEST
      if (
        sort === "newest"
      ) {
        result.sort(
          (a, b) => {

            const aTime =
              a.createdAt?.seconds ||
              0;

            const bTime =
              b.createdAt?.seconds ||
              0;

            return (
              bTime - aTime
            );
          }
        );
      }

      // LOW PRICE
      if (
        sort === "low"
      ) {
        result.sort(
          (a, b) =>
            Number(a.price) -
            Number(b.price)
        );
      }

      // HIGH PRICE
      if (
        sort === "high"
      ) {
        result.sort(
          (a, b) =>
            Number(b.price) -
            Number(a.price)
        );
      }

      return result;
    }, [
      products,
      category,
      search,
      sort,
    ]);

  // ===============================
  // CATEGORIES
  // ===============================

  const categories = [
    "الكل",
    "ملابس",
    "شنط",
    "إكسسوارات",
    "أحذية",
    "عروض",
  ];

  return (
    <section
      dir="rtl"
      className="mx-auto max-w-7xl px-6 py-14 lg:px-8"
    >

      {/* HEADER */}

      <div className="mb-10 text-center">

        <span className="text-xs font-semibold tracking-[4px] text-[#b17b8b]">
          AA COLLECTION
        </span>

        <h1 className="mt-3 text-4xl font-extrabold">
          كل المنتجات
        </h1>

        <p className="mt-3 text-sm text-[#9a898f]">
          اختاري القطعة اللي تناسبك ✨
        </p>

      </div>

      {/* SEARCH */}

      <div className="mb-8 flex flex-col gap-4 rounded-[25px] border border-[#f0e2e7] bg-white p-4 lg:flex-row">

        <div className="flex flex-1 items-center gap-3 rounded-2xl bg-[#fff8fa] px-4 py-3">

          <FiSearch className="text-[#a9677b]" />

          <input
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            placeholder="ابحثي عن منتج..."
            className="w-full bg-transparent text-sm outline-none"
          />

        </div>

        <div className="flex items-center gap-3">

          <FiSliders className="text-[#a9677b]" />

          <select
            value={sort}
            onChange={(e) =>
              setSort(
                e.target.value
              )
            }
            className="rounded-2xl border border-[#eee0e5] bg-white px-4 py-3 text-xs outline-none"
          >

            <option value="newest">
              الأحدث
            </option>

            <option value="low">
              السعر الأقل
            </option>

            <option value="high">
              السعر الأعلى
            </option>

          </select>

        </div>

      </div>

      {/* CATEGORIES */}

      <div className="mb-10 flex flex-wrap justify-center gap-2">

        {categories.map(
          (item) => (

            <button
              key={item}
              onClick={() =>
                setCategory(
                  item
                )
              }
              className={`rounded-full px-5 py-2.5 text-xs font-semibold transition ${
                category === item
                  ? "bg-[#a9677b] text-white shadow-lg"
                  : "border border-[#eddee3] bg-white text-[#75646b]"
              }`}
            >
              {item}
            </button>

          )
        )}

      </div>

      {/* LOADING */}

      {loading && (
        <div className="flex flex-col items-center justify-center py-20">

          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#efd9e0] border-t-[#a9677b]" />

          <p className="mt-5 text-sm text-gray-400">
            جاري تحميل المنتجات...
          </p>

        </div>
      )}

      {/* ERROR */}

      {!loading &&
        error && (
          <div className="rounded-[30px] border border-red-100 bg-red-50 py-20 text-center">

            <div className="text-5xl">
              ⚠️
            </div>

            <h3 className="mt-5 font-bold text-red-600">
              {error}
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              افتح Console وشوف رسالة Firebase
            </p>

          </div>
        )}

      {/* PRODUCTS */}

      {!loading &&
        !error &&
        filteredProducts.length >
          0 && (

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {filteredProducts.map(
              (product) => (
                <ProductCard
                  key={product.id}
                  product={
                    product
                  }
                />
              )
            )}

          </div>
        )}

      {/* EMPTY */}

      {!loading &&
        !error &&
        filteredProducts.length ===
          0 && (

          <div className="rounded-[30px] border border-dashed border-[#ead9df] bg-white py-24 text-center">

            <div className="text-5xl">
              🔎
            </div>

            <h3 className="mt-5 font-bold">
              مفيش منتجات
            </h3>

            <p className="mt-2 text-sm text-[#9a898f]">
              جرّبي تغيير القسم أو البحث
            </p>

          </div>
        )}

    </section>
  );
}

export default Products;