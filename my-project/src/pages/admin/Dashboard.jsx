import {
  useEffect,
  useState,
} from "react";

import {
  FiPackage,
  FiShoppingBag,
  FiTruck,
  FiDollarSign,
} from "react-icons/fi";

import { getProducts } from "../../firebase/products";
import { getOrders } from "../../firebase/orders";

function Dashboard() {
  const [products, setProducts] =
    useState([]);

  const [orders, setOrders] =
    useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [
          productsData,
          ordersData,
        ] = await Promise.all([
          getProducts(),
          getOrders(),
        ]);

        setProducts(productsData);
        setOrders(ordersData);
      } catch (error) {
        console.error(error);
      }
    };

    load();
  }, []);

  const sales = orders.reduce(
    (total, order) =>
      total + Number(order.total || 0),
    0
  );

  const stats = [
    {
      title: "المنتجات",
      value: products.length,
      icon: <FiPackage />,
    },
    {
      title: "الطلبات",
      value: orders.length,
      icon: <FiShoppingBag />,
    },
    {
      title: "طلبات جديدة",
      value: orders.filter(
        (x) => x.status === "new"
      ).length,
      icon: <FiTruck />,
    },
    {
      title: "المبيعات",
      value: `${sales} ج.م`,
      icon: <FiDollarSign />,
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <p className="text-xs font-bold text-[#a9677b]">
          AA ADMIN
        </p>

        <h1 className="mt-2 text-3xl font-extrabold">
          أهلاً بيك 👋
        </h1>

        <p className="mt-2 text-sm text-[#97878c]">
          إدارة متجر أماني عبدالرحمن.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.title}
            className="rounded-[25px] border border-[#f0e2e7] bg-white p-5 shadow-sm"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f8eaf0] text-[#a9677b]">
              {item.icon}
            </div>

            <p className="mt-5 text-xs text-[#95858b]">
              {item.title}
            </p>

            <h2 className="mt-1 text-2xl font-extrabold">
              {item.value}
            </h2>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-[30px] border border-[#f0e2e7] bg-white p-7">
        <h2 className="font-extrabold">
          آخر الطلبات
        </h2>

        {orders.length === 0 ? (
          <p className="mt-5 text-sm text-[#95858b]">
            مفيش طلبات لسه.
          </p>
        ) : (
          <div className="mt-5 space-y-3">
            {orders
              .slice(0, 5)
              .map((order) => (
                <div
                  key={order.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#fff8fa] p-4"
                >
                  <div>
                    <strong className="text-sm">
                      {order.customer?.name}
                    </strong>

                    <p className="text-xs text-[#95858b]">
                      {order.customer?.phone}
                    </p>
                  </div>

                  <strong>
                    {order.total} ج.م
                  </strong>

                  <span className="rounded-full bg-white px-3 py-1 text-xs">
                    {order.status}
                  </span>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;