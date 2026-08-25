import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { db } from "./config";

const shippingRef = collection(
  db,
  "shipping"
);

export const getShipping = async () => {
  const snapshot = await getDocs(shippingRef);

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
};

export const addShipping = async (data) => {
  const ref = await addDoc(shippingRef, {
    governorate: data.governorate,
    price: Number(data.price),
  });

  return ref.id;
};

export const updateShipping = async (
  id,
  data
) => {
  const ref = doc(db, "shipping", id);

  await updateDoc(ref, {
    governorate: data.governorate,
    price: Number(data.price),
  });
};

export const deleteShipping = async (id) => {
  await deleteDoc(doc(db, "shipping", id));
};