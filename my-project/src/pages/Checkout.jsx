import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FiMapPin,
  FiPhone,
  FiUser,
  FiArrowLeft,
} from "react-icons/fi";

import { useCart } from "../context/CartContext";
import { createOrder } from "../firebase/orders";

function Checkout() {
  const {
    cart,
    subtotal,
    clearCart,
  } = useCart();

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    governorate: "",
    address: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);

  // الشحن مجاني
  const shippingPrice = 0;

  // الإجمالي = المنتجات فقط
  const total = Number(subtotal) + shippingPrice;

  // تغيير بيانات العميل
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // إرسال الطلب
  const handleSubmit = async (e) => {
    e.preventDefault();

    // التأكد من وجود البيانات الأساسية
    if (
      !form.name.trim() ||
      !form.phone.trim() ||
      !form.governorate.trim() ||
      !form.address.trim()
    ) {
      alert("من فضلك اكتب جميع بيانات التوصيل المطلوبة");
      return;
    }

    if (!cart.length) {
      alert("السلة فارغة");
      navigate("/cart");
      return;
    }

    setLoading(true);

    try {
      // بيانات الطلب التي سيتم حفظها في Firebase
      const order = {
        customer: {
          name: form.name.trim(),
          phone: form.phone.trim(),
          governorate: form.governorate.trim(),
          address: form.address.trim(),
          notes: form.notes.trim(),
        },

        items: cart.map((item) => ({
          id: item.id,
          name: item.name,
          price: Number(item.price),
          quantity: item.quantity,
          image: item.image || "",
        })),

        // الأسعار
        subtotal: Number(subtotal),
        shipping: 0,
        total: Number(total),

        governorate: form.governorate.trim(),

        // حالة الطلب
        status: "new",

        // طريقة الشحن
        shippingType: "free",

        // وقت إنشاء الطلب
        createdAt: new Date().toISOString(),
      };

      // إنشاء الطلب في Firebase
      const orderId = await createOrder(order);

      // المنتجات في رسالة الواتساب / الطلب
      const itemsText = cart
        .map(
          (item) =>
            `• ${item.name} × ${item.quantity} = ${
              Number(item.price) * item.quantity
            } ج.م`
        )
        .join("\n");

      // الرسالة التي تظهر في صفحة نجاح الطلب
      const message = `
طلب جديد من متجر AA - أماني عبدالرحمن 🤍

رقم الطلب:
${orderId}

👤 الاسم:
${form.name}

📱 الهاتف:
${form.phone}

📍 المحافظة:
${form.governorate}

🏠 العنوان:
${form.address}

🛍️ المنتجات:
${itemsText}

💰 المنتجات:
${subtotal} ج.م

🚚 الشحن:
مجاني

💵 الإجمالي:
${total} ج.م

${form.notes ? `📝 ملاحظات:\n${form.notes}` : ""}
      `.trim();

      // تفريغ السلة
      clearCart();

      // الانتقال لصفحة نجاح الطلب
      navigate("/order-success", {
        state: {
          orderId,
          message,
        },
      });
    } catch (error) {
      console.error("Order Error:", error);

      alert(
        "حصل خطأ أثناء إرسال الطلب، حاول مرة أخرى"
      );
    } finally {
      setLoading(false);
    }
  };

  // لو السلة فاضية
  if (!cart.length) {
    return (
      <section
        dir="rtl"
        className="mx-auto max-w-3xl px-6 py-20 text-center"
      >
        <h1 className="text-3xl font-extrabold">
          السلة فارغة 🛒
        </h1>

        <p className="mt-3 text-sm text-[#95858b]">
          أضف بعض المنتجات أولاً
        </p>

        <button
          onClick={() => navigate("/products")}
          className="mt-7 rounded-2xl bg-[#30262b] px-8 py-4 font-bold text-white transition hover:bg-[#a9677b]"
        >
          تصفح المنتجات
        </button>
      </section>
    );
  }

  return (
    <section
      dir="rtl"
      className="mx-auto max-w-6xl px-6 py-14 lg:px-8"
    >
      {/* العنوان */}
      <div className="mb-10">
        <span className="text-xs font-bold tracking-[3px] text-[#b17b8b]">
          CHECKOUT
        </span>

        <h1 className="mt-2 text-4xl font-extrabold">
          إتمام الطلب
        </h1>

        <p className="mt-2 text-sm text-[#95858b]">
          اكتب بياناتك عشان نجهز طلبك ونوصله لحد باب البيت 🤍
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid gap-8 lg:grid-cols-[1fr_380px]"
      >
        {/* ========================= */}
        {/* بيانات العميل */}
        {/* ========================= */}

        <div className="rounded-[30px] border border-[#f0e2e7] bg-white p-6 shadow-sm">
          <h2 className="text-xl font-extrabold">
            بيانات التوصيل
          </h2>

          <p className="mt-2 text-xs text-[#95858b]">
            من فضلك اكتب بيانات صحيحة عشان نقدر نتواصل معاك.
          </p>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">

            {/* الاسم */}
            <div>
              <label className="mb-2 block text-xs font-bold">
                الاسم بالكامل *
              </label>

              <div className="flex items-center gap-3 rounded-2xl border border-[#eee0e5] bg-[#fffafc] px-4 py-3 transition focus-within:border-[#c792a3]">
                <FiUser className="text-[#a9677b]" />

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="محمد أحمد"
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            {/* الهاتف */}
            <div>
              <label className="mb-2 block text-xs font-bold">
                رقم الهاتف *
              </label>

              <div className="flex items-center gap-3 rounded-2xl border border-[#eee0e5] bg-[#fffafc] px-4 py-3 transition focus-within:border-[#c792a3]">
                <FiPhone className="text-[#a9677b]" />

                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  type="tel"
                  inputMode="tel"
                  placeholder="01xxxxxxxxx"
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            {/* المحافظة */}
            <div className="sm:col-span-2">
              <label className="mb-2 block text-xs font-bold">
                المحافظة *
              </label>

              <div className="flex items-center gap-3 rounded-2xl border border-[#eee0e5] bg-[#fffafc] px-4 py-3 transition focus-within:border-[#c792a3]">
                <FiMapPin className="text-[#a9677b]" />

                <input
                  name="governorate"
                  value={form.governorate}
                  onChange={handleChange}
                  required
                  placeholder="مثال: الإسكندرية"
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            {/* العنوان */}
            <div className="sm:col-span-2">
              <label className="mb-2 block text-xs font-bold">
                العنوان بالتفصيل *
              </label>

              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                required
                rows="4"
                placeholder="المنطقة، الشارع، رقم العقار، الدور، الشقة..."
                className="w-full resize-none rounded-2xl border border-[#eee0e5] bg-[#fffafc] px-4 py-3 text-sm outline-none transition focus:border-[#c792a3]"
              />
            </div>

            {/* ملاحظات */}
            <div className="sm:col-span-2">
              <label className="mb-2 block text-xs font-bold">
                ملاحظات
              </label>

              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows="3"
                placeholder="مثلاً: اتصل بيا قبل التوصيل..."
                className="w-full resize-none rounded-2xl border border-[#eee0e5] bg-[#fffafc] px-4 py-3 text-sm outline-none transition focus:border-[#c792a3]"
              />
            </div>
          </div>
        </div>

        {/* ========================= */}
        {/* ملخص الطلب */}
        {/* ========================= */}

        <div className="h-fit rounded-[30px] border border-[#f0e2e7] bg-white p-6 shadow-sm lg:sticky lg:top-28">
          <h2 className="text-xl font-extrabold">
            ملخص الطلب
          </h2>

          {/* المنتجات */}
          <div className="mt-6 space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between gap-3 text-xs"
              >
                <span className="text-[#85747a]">
                  {item.name} × {item.quantity}
                </span>

                <span className="whitespace-nowrap font-bold">
                  {Number(item.price) * item.quantity} ج.م
                </span>
              </div>
            ))}
          </div>

          <div className="my-6 border-t border-[#f0e2e7]" />

          {/* الأسعار */}
          <div className="space-y-4 text-sm">

            {/* المنتجات */}
            <div className="flex justify-between">
              <span className="text-[#95858b]">
                المنتجات
              </span>

              <span>
                {subtotal} ج.م
              </span>
            </div>

            {/* الشحن */}
            <div className="flex justify-between">
              <span className="text-[#95858b]">
                الشحن
              </span>

              <span className="font-bold text-green-600">
                مجاني
              </span>
            </div>

            {/* الإجمالي */}
            <div className="flex justify-between border-t border-[#f0e2e7] pt-4">
              <strong>
                الإجمالي
              </strong>

              <strong className="text-xl text-[#a9677b]">
                {total} ج.م
              </strong>
            </div>
          </div>

          {/* زر تأكيد الطلب */}
          <button
            disabled={loading}
            type="submit"
            className="mt-7 flex w-full items-center justify-center gap-3 rounded-2xl bg-[#30262b] py-4 font-bold text-white transition hover:bg-[#a9677b] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "جاري إنشاء الطلب..."
              : "تأكيد الطلب"}

            {!loading && <FiArrowLeft />}
          </button>

          {/* تنبيه الشحن */}
          <div className="mt-4 rounded-2xl bg-[#fffafc] p-4 text-center text-xs text-[#85747a]">
            🚚 الشحن 
          </div>
        </div>
      </form>
    </section>
  );
}

export default Checkout;