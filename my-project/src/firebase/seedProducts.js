import {
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "./config";

const demoProducts = [
  {
    name: "فستان أسود أنيق",
    description: "فستان حريمي أنيق مناسب للخروجات والمناسبات.",
    price: 650,
    oldPrice: 800,
    category: "ملابس",
    image:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    featured: true,
    available: true,
  },

  {
    name: "فستان بيج ناعم",
    description: "فستان بلون بيج هادئ بتصميم أنيق.",
    price: 720,
    oldPrice: 900,
    category: "ملابس",
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    featured: true,
    available: true,
  },

  {
    name: "بلوزة حريمي كاجوال",
    description: "بلوزة مريحة وأنيقة للاستخدام اليومي.",
    price: 390,
    oldPrice: 450,
    category: "ملابس",
    image:
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    featured: false,
    available: true,
  },

  {
    name: "شنطة حريمي بيج",
    description: "شنطة أنيقة مناسبة للخروجات اليومية.",
    price: 550,
    oldPrice: 700,
    category: "شنط",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    featured: true,
    available: true,
  },

  {
    name: "شنطة سوداء كلاسيك",
    description: "شنطة سوداء بتصميم كلاسيكي أنيق.",
    price: 620,
    oldPrice: 750,
    category: "شنط",
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    featured: false,
    available: true,
  },

  {
    name: "حلق ذهبي ناعم",
    description: "حلق أنيق بتصميم بسيط وراقي.",
    price: 180,
    oldPrice: 250,
    category: "إكسسوارات",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    featured: true,
    available: true,
  },

  {
    name: "سلسلة ذهبية ناعمة",
    description: "سلسلة رقيقة مناسبة للإطلالات اليومية.",
    price: 220,
    oldPrice: 300,
    category: "إكسسوارات",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    featured: true,
    available: true,
  },

  {
    name: "أسورة أنيقة",
    description: "أسورة حريمي بتصميم أنيق وناعم.",
    price: 150,
    oldPrice: 200,
    category: "إكسسوارات",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    featured: false,
    available: true,
  },

  {
    name: "كوتشي أبيض حريمي",
    description: "كوتشي أبيض مريح مناسب للكاجوال.",
    price: 480,
    oldPrice: 600,
    category: "أحذية",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    featured: true,
    available: true,
  },

  {
    name: "صندل حريمي أنيق",
    description: "صندل أنيق مناسب للصيف والخروجات.",
    price: 350,
    oldPrice: 450,
    category: "أحذية",
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    featured: false,
    available: true,
  },
];

export async function seedProducts() {
  const productsRef = collection(db, "products");

  for (const product of demoProducts) {
    await addDoc(productsRef, {
      ...product,
      createdAt: serverTimestamp(),
    });
  }

  return demoProducts.length;
}