import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../../firebase/config";
const emptyShipping = {
  governorate: "",
  price: "",
  active: true,
};

function ShippingAdmin() {
  const [shipping, setShipping] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState(emptyShipping);

  const getShipping = async () => {
    try {
      setLoading(true);

      const snapshot = await getDocs(
        collection(db, "shipping")
      );

      const data = snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
      }));

      setShipping(data);
    } catch (error) {
      console.error(error);
      alert("حصل خطأ أثناء تحميل الشحن");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getShipping();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const resetForm = () => {
    setForm(emptyShipping);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.governorate.trim()) {
      alert("اكتب اسم المحافظة");
      return;
    }

    if (form.price === "") {
      alert("اكتب سعر الشحن");
      return;
    }

    try {
      setSaving(true);

      const data = {
        governorate: form.governorate.trim(),
        price: Number(form.price),
        active: Boolean(form.active),
        updatedAt: serverTimestamp(),
      };

      if (editingId) {
        await updateDoc(
          doc(db, "shipping", editingId),
          data
        );

        alert("تم تعديل الشحن");
      } else {
        await addDoc(collection(db, "shipping"), {
          ...data,
          createdAt: serverTimestamp(),
        });

        alert("تم إضافة المحافظة");
      }

      resetForm();
      await getShipping();
    } catch (error) {
      console.error(error);
      alert("حصل خطأ أثناء حفظ الشحن");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);

    setForm({
      governorate: item.governorate || "",
      price: item.price ?? "",
      active:
        item.active === undefined
          ? true
          : Boolean(item.active),
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("هل تريد حذف سعر الشحن؟")) {
      return;
    }

    try {
      await deleteDoc(doc(db, "shipping", id));

      setShipping((prev) =>
        prev.filter((item) => item.id !== id)
      );

      alert("تم الحذف");
    } catch (error) {
      console.error(error);
      alert("حصل خطأ أثناء الحذف");
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-[#4a3940]">
          إدارة الشحن
        </h1>

        <p className="mt-2 text-sm text-[#9a858d]">
          حددي سعر الشحن حسب المحافظة
        </p>
      </div>

      {/* Form */}

      <div className="rounded-3xl border border-[#f0dce2] bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-bold">
            {editingId
              ? "تعديل سعر الشحن"
              : "إضافة محافظة"}
          </h2>

          {editingId && (
            <button
              onClick={resetForm}
              className="rounded-xl bg-[#fff0f4] px-4 py-2 text-sm font-bold text-[#a9677b]"
            >
              إلغاء
            </button>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-5 md:grid-cols-2"
        >
          <div>
            <label className="mb-2 block text-sm font-bold">
              المحافظة
            </label>

            <input
              name="governorate"
              value={form.governorate}
              onChange={handleChange}
              placeholder="مثال: الإسكندرية"
              className="w-full rounded-2xl border border-[#ead9de] bg-[#fffafd] px-4 py-3 outline-none focus:border-[#c98b9d]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold">
              سعر الشحن
            </label>

            <input
              name="price"
              type="number"
              value={form.price}
              onChange={handleChange}
              placeholder="مثال: 60"
              className="w-full rounded-2xl border border-[#ead9de] bg-[#fffafd] px-4 py-3 outline-none"
            />
          </div>

          <div className="rounded-2xl bg-[#fff7fa] p-4">
            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                name="active"
                checked={form.active}
                onChange={handleChange}
                className="h-5 w-5 accent-[#b96f83]"
              />

              <span className="text-sm font-bold">
                الشحن متاح للمحافظة
              </span>
            </label>
          </div>

          <div className="flex items-end">
            <button
              disabled={saving}
              className="w-full rounded-2xl bg-[#a9677b] py-3 font-bold text-white transition hover:bg-[#95596c] disabled:opacity-50"
            >
              {saving
                ? "جاري الحفظ..."
                : editingId
                ? "حفظ التعديل"
                : "إضافة المحافظة"}
            </button>
          </div>
        </form>
      </div>

      {/* Shipping list */}

      <div className="rounded-3xl border border-[#f0dce2] bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-lg font-extrabold">
          المحافظات وأسعار الشحن
        </h2>

        {loading ? (
          <div className="py-10 text-center">
            جاري تحميل بيانات الشحن...
          </div>
        ) : shipping.length === 0 ? (
          <div className="rounded-2xl bg-[#fff7fa] p-10 text-center">
            لا يوجد أسعار شحن حتى الآن
          </div>
        ) : (
          <div className="space-y-3">
            {shipping.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 rounded-2xl border border-[#f0dce2] p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h3 className="font-bold text-[#4a3940]">
                    {item.governorate}
                  </h3>

                  <p className="mt-1 text-sm text-[#a18e95]">
                    {item.price} ج.م
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      item.active
                        ? "bg-green-50 text-green-600"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {item.active ? "متاح" : "متوقف"}
                  </span>

                  <button
                    onClick={() => handleEdit(item)}
                    className="rounded-xl bg-[#fff0f4] px-4 py-2 text-sm font-bold text-[#a9677b]"
                  >
                    تعديل
                  </button>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="rounded-xl bg-red-50 px-4 py-2 text-sm font-bold text-red-500"
                  >
                    حذف
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ShippingAdmin;