import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import { PRODUCTS } from "@/data/products";
import { ARTICLES } from "@/data/articles";
import {
  BlogArticle,
  Enquiry,
  Order,
  OrderStatus,
  Product,
  PromoPopupConfig,
} from "@/types";

export const LOCAL_GALLERY_IMAGES = [
  { label: "Roasted Makhana Bowl", path: "/images/product-makhana.jpg" },
  { label: "Ragi & Date Laddoos", path: "/images/product-laddoo.jpg" },
  { label: "Millet & Seed Chivda", path: "/images/product-millet.jpg" },
  { label: "Hostel Survival Combo Box", path: "/images/product-combo.jpg" },
  { label: "Herbal Tea & Whole Spices", path: "/images/ayurveda-hub.jpg" },
  { label: "Healthy Snacks Spread", path: "/images/hero-snacks.jpg" },
  { label: "Founder Dr. Ruchita R. Harde", path: "/images/founder-ruchita.jpg" },
  { label: "Co-Founder Dr. Akash M. G. Kshirsagar", path: "/images/cofounder-akash.jpg" },
  { label: "Co-Founder Dr. Krushna K. S. More", path: "/images/cofounder-krushna.jpg" },
  { label: "BAMS Doctors Portrait", path: "/images/bams-doctors.jpg" },
];

export async function fetchProductsFromStore(): Promise<Product[]> {
  if (!isFirebaseConfigured || !db) return PRODUCTS;
  try {
    const snap = await getDocs(collection(db, "products"));
    if (snap.empty) return PRODUCTS;
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Product, "id">) }));
  } catch {
    return PRODUCTS;
  }
}

export async function saveProductToStore(product: Product): Promise<void> {
  if (!isFirebaseConfigured || !db) return;
  await setDoc(doc(db, "products", product.id), product);
}

export async function fetchArticlesFromStore(): Promise<BlogArticle[]> {
  if (!isFirebaseConfigured || !db) return ARTICLES;
  try {
    const snap = await getDocs(collection(db, "articles"));
    if (snap.empty) return ARTICLES;
    return snap.docs.map((d) => d.data() as BlogArticle);
  } catch {
    return ARTICLES;
  }
}

export async function createOrderInStore(order: Order): Promise<void> {
  if (!isFirebaseConfigured || !db) return;
  await setDoc(doc(db, "orders", order.id), {
    ...order,
    createdTimestamp: Date.now(),
  });
}

export async function fetchOrdersFromStore(userId?: string): Promise<Order[] | null> {
  if (!isFirebaseConfigured || !db) return null;
  try {
    const ordersRef = collection(db, "orders");
    const q = userId
      ? query(ordersRef, where("userId", "==", userId))
      : query(ordersRef, orderBy("createdTimestamp", "desc"));
    const snap = await getDocs(q);
    if (snap.empty) return [];
    const list = snap.docs.map((d) => d.data() as Order);
    return list.sort((a, b) => (b.createdTimestamp ?? 0) - (a.createdTimestamp ?? 0));
  } catch {
    return null;
  }
}

export async function updateOrderStatusInStore(
  orderId: string,
  status: OrderStatus
): Promise<void> {
  if (!isFirebaseConfigured || !db) return;
  await updateDoc(doc(db, "orders", orderId), { status });
}

export async function submitEnquiryToStore(enquiry: Omit<Enquiry, "id" | "createdAt">): Promise<void> {
  const payload = {
    ...enquiry,
    createdAt: new Date().toISOString(),
  };
  if (!isFirebaseConfigured || !db) return;
  await addDoc(collection(db, "enquiries"), payload);
}

export async function fetchEnquiriesFromStore(): Promise<Enquiry[]> {
  if (!isFirebaseConfigured || !db) return [];
  try {
    const snap = await getDocs(collection(db, "enquiries"));
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<Enquiry, "id">),
    }));
  } catch {
    return [];
  }
}

export async function fetchPromoConfigFromStore(): Promise<PromoPopupConfig | null> {
  if (!isFirebaseConfigured || !db) return null;
  try {
    const snap = await getDoc(doc(db, "settings", "promoPopup"));
    if (!snap.exists()) return null;
    return snap.data() as PromoPopupConfig;
  } catch {
    return null;
  }
}

export async function savePromoConfigToStore(config: PromoPopupConfig): Promise<void> {
  if (!isFirebaseConfigured || !db) return;
  await setDoc(doc(db, "settings", "promoPopup"), config);
}

export async function seedInitialCatalogToFirestore(): Promise<{
  productsSeeded: number;
  articlesSeeded: number;
}> {
  if (!isFirebaseConfigured || !db) {
    throw new Error("Firebase is not configured yet. Add VITE_FIREBASE_* keys to .env.");
  }
  for (const product of PRODUCTS) {
    await setDoc(doc(db, "products", product.id), product);
  }
  for (const article of ARTICLES) {
    await setDoc(doc(db, "articles", article.slug), article);
  }
  return {
    productsSeeded: PRODUCTS.length,
    articlesSeeded: ARTICLES.length,
  };
}
