import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "./config";

const ordersRef = collection(db, "orders");

export const createOrder = async (orderData) => {
  const ref = await addDoc(ordersRef, {
    ...orderData,
    status: "new",
    createdAt: serverTimestamp(),
  });

  return ref.id;
};

export const getOrders = async () => {
  const q = query(
    ordersRef,
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
};

export const updateOrderStatus = async (
  id,
  status
) => {
  const orderRef = doc(db, "orders", id);

  await updateDoc(orderRef, {
    status,
  });
};