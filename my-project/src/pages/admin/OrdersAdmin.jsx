import {
  useEffect,
  useState,
} from "react";

import {
  getOrders,
  updateOrderStatus,
} from "../../firebase/orders";

function OrdersAdmin() {
  const [orders, setOrders] =
    useState([]);

  const load = async () => {
    try {
      const data =
        await getOrders();

      setOrders(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const changeStatus = async (
    id,
    status
  ) => {
    try {
      await updateOrderStatus(
        id,
        status
      );

      await load();
    } catch (error) {
      console.error(error);
    }
  };

  const statuses = [
    {
      value: "new",
      label: "جديد",
    },
    {
      value: "processing",
      label: "قيد التجهيز",
    },
    {
      value: "shipping",
      label: "خرج للشحن",
    },
    {
      value: "delivered",
      label: "تم التسليم",
    },
    {
      value: "cancelled",
      label: "ملغي",
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <p className="text-xs font-bold text-[#a9677b]">
          ORDERS
        </p>

        <h1 className="mt-2 text-3xl font-extrabold">
          الطلبات
        </h1>
      </div>

      <div className="space-y-4">
        {orders.length === 0 ? (
          <div className="rounded-[30px] bg-white p-20 text-center text-sm text-[#95858b]">
            مفيش طلبات لسه.
          </div>
        ) : (
          orders.map((order) => (
            <div
              key={order.id}
              className="rounded-[28px] border border-[#f0e2e7] bg-white p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] text-[#b17b8b]">
                    ORDER
                  </span>

                  <h2 className="mt-1 font-extrabold">
                    #{order.id}
                  </h2>
                </div>

                <div>
                  <p className="font-bold">
                    {order.customer?.name}
                  </p>

                  <p className="text-xs text-[#95858b]">
                    {order.customer?.phone}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#95858b]">
                    الإجمالي
                  </p>

                  <strong>
                    {order.total} ج.م
                  </strong>
                </div>

                <select
                  value={
                    order.status || "new"
                  }
                  onChange={(e) =>
                    changeStatus(
                      order.id,
                      e.target.value
                    )
                  }
                  className="rounded-xl border border-[#eee0e5] bg-[#fffafc] px-3 py-2 text-xs outline-none"
                >
                  {statuses.map(
                    (status) => (
                      <option
                        key={status.value}
                        value={status.value}
                      >
                        {status.label}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div className="mt-5 border-t border-[#f3e7eb] pt-5">
                <p className="text-xs font-bold">
                  العنوان
                </p>

                <p className="mt-2 text-sm text-[#8f7d84]">
                  {order.customer?.governorate}
                  {" - "}
                  {order.customer?.address}
                </p>

                <div className="mt-4 space-y-2">
                  {order.items?.map(
                    (item) => (
                      <div
                        key={item.id}
                        className="flex justify-between rounded-xl bg-[#fff8fa] p-3 text-xs"
                      >
                        <span>
                          {item.name} ×{" "}
                          {item.quantity}
                        </span>

                        <span>
                          {item.price *
                            item.quantity}{" "}
                          ج.م
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default OrdersAdmin;