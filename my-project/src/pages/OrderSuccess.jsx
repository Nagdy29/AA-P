import {
  useLocation,
  Link,
} from "react-router-dom";

import {
  FiCheck,
  FiMessageCircle,
} from "react-icons/fi";

function OrderSuccess() {
  const location = useLocation();

  const orderId =
    location.state?.orderId;

  const message =
    location.state?.message || "";

  /*
    حط رقم واتساب المحل هنا مؤقتًا.
    بعدين هنخليه يتغير من لوحة الأدمن.
  */
  const whatsappNumber =
    "201000000000";

  const whatsappUrl =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

  return (
    <section className="flex min-h-[75vh] items-center justify-center px-6 py-20">
      <div className="max-w-lg text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#eaf7ee] text-[#4a9b62]">
          <FiCheck size={45} />
        </div>

        <h1 className="mt-7 text-3xl font-extrabold">
          تم تسجيل طلبك 🎉
        </h1>

        <p className="mt-4 text-sm leading-8 text-[#95858b]">
          شكرًا ليكي على طلبك من
          أماني عبدالرحمن 🤍
        </p>

        {orderId && (
          <div className="mt-5 rounded-2xl bg-[#fff5f8] p-4 text-sm">
            رقم الطلب:
            <strong className="mr-2 text-[#a9677b]">
              {orderId}
            </strong>
          </div>
        )}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-7 flex items-center justify-center gap-3 rounded-2xl bg-[#25D366] py-4 font-bold text-white transition hover:-translate-y-1"
        >
          <FiMessageCircle size={20} />
          إكمال الطلب عبر WhatsApp
        </a>

        <Link
          to="/products"
          className="mt-4 block text-sm text-[#a9677b]"
        >
          العودة للمتجر
        </Link>
      </div>
    </section>
  );
}

export default OrderSuccess;