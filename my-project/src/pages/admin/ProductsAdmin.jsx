import {
  useEffect,
  useState,
} from "react";

import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../../firebase/products";
import { seedProducts } from "../../firebase/seedProducts";
const emptyProduct = {
  name: "",
  description: "",
  price: "",
  oldPrice: "",
  category: "",
  image: "",
  rating: 5,
  featured: false,
  available: true,
};

function ProductsAdmin() {
  const [products, setProducts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [editingId, setEditingId] =
    useState(null);

  const [form, setForm] =
    useState(emptyProduct);

  // ===============================
  // LOAD PRODUCTS
  // ===============================
  const loadProducts = async () => {
    try {
      setLoading(true);

      const data =
        await getProducts();

      setProducts(data);
    } catch (error) {
      console.error(error);

      alert(
        "حصل خطأ أثناء تحميل المنتجات"
      );
    } finally {
      setLoading(false);
    }
  };
const [seeding, setSeeding] = useState(false);

const handleSeedProducts = async () => {
  const confirmed = window.confirm(
    "هل تريد إضافة المنتجات التجريبية؟\n\nسيتم إضافة 10 منتجات حريمي إلى المتجر."
  );

  if (!confirmed) return;

  try {
    setSeeding(true);

    const count = await seedProducts();

    alert(`تم إضافة ${count} منتجات بنجاح ❤️`);

    await loadProducts();
  } catch (error) {
    console.error(error);

    alert("حصل خطأ أثناء إضافة المنتجات");
  } finally {
    setSeeding(false);
  }
};
  useEffect(() => {
    loadProducts();
  }, []);

  // ===============================
  // CHANGE FORM
  // ===============================
  const handleChange = (e) => {
    const {
      name,
      value,
      type,
      checked,
    } = e.target;

    setForm((prev) => ({
      ...prev,

      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  // ===============================
  // RESET
  // ===============================
  const resetForm = () => {
    setForm({
      ...emptyProduct,
    });

    setEditingId(null);
  };

  // ===============================
  // SAVE PRODUCT
  // ===============================
  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    if (!form.name.trim()) {
      alert("اكتب اسم المنتج");
      return;
    }

    if (!form.price) {
      alert("اكتب سعر المنتج");
      return;
    }

    if (!form.category) {
      alert("اختار قسم المنتج");
      return;
    }

    try {
      setSaving(true);

      const productData = {
        name: form.name,

        description:
          form.description,

        price: form.price,

        oldPrice:
          form.oldPrice,

        category:
          form.category,

        image:
          form.image,

        rating:
          form.rating,

        featured:
          form.featured,

        // مهم جدًا
        available:
          form.available,
      };

      // EDIT
      if (editingId) {
        await updateProduct(
          editingId,
          productData
        );

        alert(
          "تم تعديل المنتج بنجاح ❤️"
        );
      }

      // ADD
      else {
        await addProduct(
          productData
        );

        alert(
          "تم إضافة المنتج بنجاح ❤️"
        );
      }

      resetForm();

      await loadProducts();
    } catch (error) {
      console.error(error);

      alert(
        "حصل خطأ أثناء حفظ المنتج"
      );
    } finally {
      setSaving(false);
    }
  };

  // ===============================
  // EDIT
  // ===============================
  const handleEdit = (
    product
  ) => {
    setEditingId(
      product.id
    );

    setForm({
      name:
        product.name || "",

      description:
        product.description ||
        "",

      price:
        product.price || "",

      oldPrice:
        product.oldPrice || "",

      category:
        product.category || "",

      image:
        product.image || "",

      rating:
        product.rating || 5,

      featured:
        product.featured === true,

      available:
        product.available !== false,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ===============================
  // DELETE
  // ===============================
  const handleDelete = async (
    id
  ) => {
    const confirmed =
      window.confirm(
        "هل أنت متأكد من حذف المنتج؟"
      );

    if (!confirmed) return;

    try {
      await deleteProduct(id);

      setProducts(
        (prev) =>
          prev.filter(
            (product) =>
              product.id !== id
          )
      );

      alert(
        "تم حذف المنتج"
      );
    } catch (error) {
      console.error(error);

      alert(
        "حصل خطأ أثناء الحذف"
      );
    }
  };

  return (
    <div
      dir="rtl"
      className="space-y-8"
    >
      {/* HEADER */}

      <div>
        <h1 className="text-2xl font-extrabold text-[#4a3940]">
          إدارة المنتجات
        </h1>

        <p className="mt-2 text-sm text-[#9a858d]">
          أضيفي وعدلي واحذفي منتجات متجر
          أماني عبدالرحمن
        </p>
      </div>
      <button
  type="button"
  onClick={handleSeedProducts}
  disabled={seeding}
  className="mt-5 rounded-2xl bg-[#30262b] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#a9677b] disabled:opacity-50"
>
  {seeding
    ? "جاري إضافة المنتجات..."
    : "✨ إضافة منتجات تجريبية"}
</button>

      {/* FORM */}

      <div className="rounded-3xl border border-[#f0dce2] bg-white p-6 shadow-sm">

        <div className="mb-6 flex items-center justify-between">

          <div>
            <h2 className="text-lg font-bold text-[#59434b]">
              {editingId
                ? "تعديل المنتج"
                : "إضافة منتج جديد"}
            </h2>

            <p className="mt-1 text-xs text-[#a28f96]">
              البيانات هتتحفظ مباشرة في Firebase
            </p>
          </div>

          {editingId && (
            <button
              onClick={resetForm}
              type="button"
              className="rounded-xl bg-[#fff1f5] px-4 py-2 text-sm font-bold text-[#a9677b]"
            >
              إلغاء التعديل
            </button>
          )}

        </div>

        <form
          onSubmit={
            handleSubmit
          }
          className="grid gap-5 md:grid-cols-2"
        >

          {/* NAME */}

          <div>
            <label className="mb-2 block text-sm font-bold">
              اسم المنتج
            </label>

            <input
              name="name"
              value={form.name}
              onChange={
                handleChange
              }
              placeholder="مثال: شنطة جلد أنيقة"
              className="w-full rounded-2xl border border-[#ead9de] bg-[#fffafd] px-4 py-3 outline-none"
            />
          </div>

          {/* CATEGORY */}

          <div>
            <label className="mb-2 block text-sm font-bold">
              القسم
            </label>

            <select
              name="category"
              value={
                form.category
              }
              onChange={
                handleChange
              }
              className="w-full rounded-2xl border border-[#ead9de] bg-[#fffafd] px-4 py-3 outline-none"
            >
              <option value="">
                اختار القسم
              </option>

              <option value="ملابس">
                ملابس
              </option>

              <option value="شنط">
                شنط
              </option>

              <option value="إكسسوارات">
                إكسسوارات
              </option>

              <option value="أحذية">
                أحذية
              </option>

              <option value="عروض">
                عروض
              </option>
            </select>
          </div>

          {/* PRICE */}

          <div>
            <label className="mb-2 block text-sm font-bold">
              السعر
            </label>

            <input
              name="price"
              type="number"
              value={
                form.price
              }
              onChange={
                handleChange
              }
              placeholder="450"
              className="w-full rounded-2xl border border-[#ead9de] bg-[#fffafd] px-4 py-3 outline-none"
            />
          </div>

          {/* OLD PRICE */}

          <div>
            <label className="mb-2 block text-sm font-bold">
              السعر القديم
            </label>

            <input
              name="oldPrice"
              type="number"
              value={
                form.oldPrice
              }
              onChange={
                handleChange
              }
              placeholder="اختياري"
              className="w-full rounded-2xl border border-[#ead9de] bg-[#fffafd] px-4 py-3 outline-none"
            />
          </div>

          {/* IMAGE */}

          <div className="md:col-span-2">

            <label className="mb-2 block text-sm font-bold">
              رابط صورة المنتج
            </label>

            <input
              name="image"
              value={
                form.image
              }
              onChange={
                handleChange
              }
              placeholder="https://..."
              className="w-full rounded-2xl border border-[#ead9de] bg-[#fffafd] px-4 py-3 outline-none"
            />

          </div>

          {/* DESCRIPTION */}

          <div className="md:col-span-2">

            <label className="mb-2 block text-sm font-bold">
              وصف المنتج
            </label>

            <textarea
              name="description"
              value={
                form.description
              }
              onChange={
                handleChange
              }
              rows="4"
              placeholder="اكتب وصف المنتج..."
              className="w-full resize-none rounded-2xl border border-[#ead9de] bg-[#fffafd] px-4 py-3 outline-none"
            />

          </div>

          {/* RATING */}

          <div>

            <label className="mb-2 block text-sm font-bold">
              التقييم
            </label>

            <input
              name="rating"
              type="number"
              min="1"
              max="5"
              step="0.1"
              value={
                form.rating
              }
              onChange={
                handleChange
              }
              className="w-full rounded-2xl border border-[#ead9de] bg-[#fffafd] px-4 py-3 outline-none"
            />

          </div>

          {/* OPTIONS */}

          <div className="flex flex-col justify-center gap-4 rounded-2xl bg-[#fff7fa] p-4">

            <label className="flex cursor-pointer items-center gap-3">

              <input
                type="checkbox"
                name="featured"
                checked={
                  form.featured
                }
                onChange={
                  handleChange
                }
                className="h-5 w-5 accent-[#b96f83]"
              />

              <span className="text-sm font-bold">
                منتج مميز
              </span>

            </label>

            <label className="flex cursor-pointer items-center gap-3">

              <input
                type="checkbox"
                name="available"
                checked={
                  form.available
                }
                onChange={
                  handleChange
                }
                className="h-5 w-5 accent-[#b96f83]"
              />

              <span className="text-sm font-bold">
                المنتج متاح للبيع
              </span>

            </label>

          </div>

          {/* BUTTON */}

          <div className="md:col-span-2">

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-2xl bg-[#a9677b] px-6 py-4 font-bold text-white shadow-lg transition hover:bg-[#95596c] disabled:opacity-50"
            >
              {saving
                ? "جاري الحفظ..."
                : editingId
                ? "حفظ تعديلات المنتج"
                : "إضافة المنتج"}
            </button>

          </div>

        </form>
      </div>

      {/* PRODUCTS */}

      <div>

        <div className="mb-5 flex items-center justify-between">

          <h2 className="text-xl font-extrabold text-[#4a3940]">
            المنتجات
          </h2>

          <span className="rounded-full bg-[#fff0f4] px-4 py-2 text-sm font-bold text-[#a9677b]">
            {products.length} منتج
          </span>

        </div>

        {loading ? (
          <div className="rounded-3xl bg-white p-12 text-center">
            جاري تحميل المنتجات...
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-3xl bg-white p-12 text-center">
            🛍️
            <h3 className="mt-4 text-lg font-bold">
              مفيش منتجات لسه
            </h3>
          </div>
        ) : (

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {products.map(
              (product) => (
                <div
                  key={product.id}
                  className="overflow-hidden rounded-3xl border border-[#f0dce2] bg-white shadow-sm"
                >

                  <div className="relative h-64 bg-[#fff5f8]">

                    {product.image ? (
                      <img
                        src={
                          product.image
                        }
                        alt={
                          product.name
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-5xl">
                        👜
                      </div>
                    )}

                    {!product.available && (
                      <span className="absolute right-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-bold text-white">
                        غير متاح
                      </span>
                    )}

                  </div>

                  <div className="p-5">

                    <div className="mb-2 flex items-start justify-between gap-3">

                      <h3 className="font-extrabold">
                        {product.name}
                      </h3>

                      {product.featured && (
                        <span className="rounded-full bg-[#fff0c9] px-2 py-1 text-xs font-bold text-[#9c7725]">
                          مميز
                        </span>
                      )}

                    </div>

                    <p className="mb-3 text-xs text-gray-400">
                      {product.category ||
                        "بدون قسم"}
                    </p>

                    <div className="mb-5 flex items-center gap-2">

                      <span className="text-lg font-extrabold text-[#a9677b]">
                        {product.price} ج.م
                      </span>

                      {product.oldPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          {product.oldPrice} ج.م
                        </span>
                      )}

                    </div>

                    <div className="flex gap-2">

                      <button
                        onClick={() =>
                          handleEdit(
                            product
                          )
                        }
                        className="flex-1 rounded-xl bg-[#fff0f4] py-3 text-sm font-bold text-[#a9677b]"
                      >
                        تعديل
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(
                            product.id
                          )
                        }
                        className="flex-1 rounded-xl bg-red-50 py-3 text-sm font-bold text-red-500"
                      >
                        حذف
                      </button>

                    </div>

                  </div>

                </div>
              )
            )}

          </div>

        )}

      </div>
    </div>
  );
}

export default ProductsAdmin;