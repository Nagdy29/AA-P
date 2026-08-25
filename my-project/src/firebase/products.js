import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  getDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "./config";

const productsRef = collection(db, "products");

// ===============================
// GET ALL PRODUCTS
// ===============================
export const getProducts = async () => {
  try {
    const snapshot = await getDocs(productsRef);

    const products = snapshot.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    }));

    console.log("🔥 PRODUCTS FROM FIREBASE:", products);

    return products;
  } catch (error) {
    console.error("❌ getProducts error:", error);
    throw error;
  }
};

// ===============================
// GET PRODUCT BY ID
// ===============================
export const getProductById = async (id) => {
  try {
    const productRef = doc(db, "products", id);

    const snapshot = await getDoc(productRef);

    if (!snapshot.exists()) {
      return null;
    }

    return {
      id: snapshot.id,
      ...snapshot.data(),
    };
  } catch (error) {
    console.error("❌ getProductById error:", error);
    throw error;
  }
};

// ===============================
// ADD PRODUCT
// ===============================
export const addProduct = async (data) => {
  try {
    const productData = {
      name: String(data.name || "").trim(),

      description: String(
        data.description || ""
      ).trim(),

      price: Number(data.price) || 0,

      oldPrice:
        data.oldPrice !== "" &&
        data.oldPrice !== null &&
        data.oldPrice !== undefined
          ? Number(data.oldPrice)
          : null,

      category: String(
        data.category || ""
      ).trim(),

      image: String(
        data.image || ""
      ).trim(),

      rating:
        Number(data.rating) || 5,

      featured:
        data.featured === true,

      // مهم جدًا:
      available:
        data.available !== false,

      createdAt:
        serverTimestamp(),

      updatedAt:
        serverTimestamp(),
    };

    const ref = await addDoc(
      productsRef,
      productData
    );

    console.log(
      "✅ PRODUCT ADDED:",
      ref.id
    );

    return ref.id;
  } catch (error) {
    console.error(
      "❌ addProduct error:",
      error
    );

    throw error;
  }
};

// ===============================
// UPDATE PRODUCT
// ===============================
export const updateProduct = async (
  id,
  data
) => {
  try {
    const productRef = doc(
      db,
      "products",
      id
    );

    await updateDoc(productRef, {
      name: String(
        data.name || ""
      ).trim(),

      description: String(
        data.description || ""
      ).trim(),

      price:
        Number(data.price) || 0,

      oldPrice:
        data.oldPrice !== "" &&
        data.oldPrice !== null &&
        data.oldPrice !== undefined
          ? Number(data.oldPrice)
          : null,

      category: String(
        data.category || ""
      ).trim(),

      image: String(
        data.image || ""
      ).trim(),

      rating:
        Number(data.rating) || 5,

      featured:
        data.featured === true,

      available:
        data.available !== false,

      updatedAt:
        serverTimestamp(),
    });

    console.log(
      "✅ PRODUCT UPDATED:",
      id
    );
  } catch (error) {
    console.error(
      "❌ updateProduct error:",
      error
    );

    throw error;
  }
};

// ===============================
// DELETE PRODUCT
// ===============================
export const deleteProduct = async (
  id
) => {
  try {
    const productRef = doc(
      db,
      "products",
      id
    );

    await deleteDoc(productRef);

    console.log(
      "🗑️ PRODUCT DELETED:",
      id
    );
  } catch (error) {
    console.error(
      "❌ deleteProduct error:",
      error
    );

    throw error;
  }
};