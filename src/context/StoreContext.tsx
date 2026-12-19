import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  User as FirebaseUser,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { BlogArticle, Order, OrderStatus, Product, PromoPopupConfig } from "@/types";
import { PRODUCTS as DEFAULT_PRODUCTS } from "@/data/products";
import { ARTICLES as DEFAULT_ARTICLES } from "@/data/articles";
import { SAMPLE_ORDERS } from "@/data/orders";
import { auth, googleProvider, isFirebaseConfigured } from "@/lib/firebase";
import {
  createOrderInStore,
  fetchArticlesFromStore,
  fetchOrdersFromStore,
  fetchProductsFromStore,
  fetchPromoConfigFromStore,
  saveProductToStore,
  savePromoConfigToStore,
  updateOrderStatusInStore,
} from "@/services/firebaseStore";

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  packLabel: string;
  price: number;
  mrp: number;
  image: string;
  quantity: number;
}

interface StoreContextValue {
  products: Product[];
  articles: BlogArticle[];
  addCustomProduct: (product: Product) => Promise<void>;
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (
    product: Product,
    packLabel: string,
    price: number,
    mrp: number,
    qty?: number
  ) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  couponCode: string;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  discountAmount: number;
  deliveryFee: number;
  cartTotal: number;
  orders: Order[];
  placeOrder: (
    orderData: Omit<
      Order,
      "id" | "createdAt" | "status" | "trackingId" | "estimatedDelivery"
    >
  ) => Promise<Order>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
  user: FirebaseUser | null;
  authLoading: boolean;
  firebaseReady: boolean;
  loginWithEmail: (email: string, pass: string) => Promise<void>;
  signupWithEmail: (name: string, email: string, pass: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  promoConfig: PromoPopupConfig;
  savePromoConfig: (config: PromoPopupConfig) => Promise<void>;
  isOfferPopupOpen: boolean;
  setIsOfferPopupOpen: (open: boolean) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = "hostelers_bite_cart_v1";
const ORDERS_STORAGE_KEY = "hostelers_bite_orders_v1";
const PRODUCTS_STORAGE_KEY = "hostelers_bite_custom_products_v1";
const PROMO_STORAGE_KEY = "hostelers_bite_promo_v1";

export const DEFAULT_PROMO_CONFIG: PromoPopupConfig = {
  enabled: true,
  badgeText: "Special Welcome Offer",
  title: "Enjoy 25% Off Your Healthy Snack Box!",
  subtitle:
    "Clean, zero-palm-oil roasted makhana, ragi laddoos, and millet mixes crafted by BAMS doctors for everyday energy.",
  couponCode: "HOSTEL25",
  discountPercent: 25,
  minOrder: 0,
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(DEFAULT_PRODUCTS);
  const [articles, setArticles] = useState<BlogArticle[]>(DEFAULT_ARTICLES);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(SAMPLE_ORDERS);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [promoConfig, setPromoConfig] = useState<PromoPopupConfig>(DEFAULT_PROMO_CONFIG);
  const [isOfferPopupOpen, setIsOfferPopupOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(isFirebaseConfigured);
  const [hydrated, setHydrated] = useState(false);

  // Load local persistence
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (savedOrders) setOrders(JSON.parse(savedOrders));

      const savedProducts = localStorage.getItem(PRODUCTS_STORAGE_KEY);
      if (savedProducts) {
        const custom: Product[] = JSON.parse(savedProducts);
        if (custom.length > 0) {
          setProducts((prev) => {
            const existingIds = new Set(prev.map((p) => p.id));
            return [...custom.filter((c) => !existingIds.has(c.id)), ...prev];
          });
        }
      }

      const savedPromo = localStorage.getItem(PROMO_STORAGE_KEY);
      if (savedPromo) {
        setPromoConfig(JSON.parse(savedPromo));
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  // Load catalog & promo popup config from Firestore when configured
  useEffect(() => {
    fetchProductsFromStore().then((list) => {
      if (list.length > 0) setProducts(list);
    });
    fetchArticlesFromStore().then((list) => {
      if (list.length > 0) setArticles(list);
    });
    fetchPromoConfigFromStore().then((remotePromo) => {
      if (remotePromo) setPromoConfig(remotePromo);
    });
  }, []);

  // Firebase Auth listener
  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setAuthLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setAuthLoading(false);
      if (firebaseUser) {
        const remoteOrders = await fetchOrdersFromStore(firebaseUser.uid);
        if (remoteOrders && remoteOrders.length > 0) {
          setOrders(remoteOrders);
        }
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore
    }
  }, [orders, hydrated]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const addCustomProduct = async (product: Product) => {
    setProducts((prev) => [product, ...prev]);
    try {
      const existing = JSON.parse(
        localStorage.getItem(PRODUCTS_STORAGE_KEY) || "[]"
      );
      localStorage.setItem(
        PRODUCTS_STORAGE_KEY,
        JSON.stringify([product, ...existing])
      );
    } catch {
      // Ignore
    }
    await saveProductToStore(product);
    showToast(`Saved ${product.name}`);
  };

  const addToCart = (
    product: Product,
    packLabel: string,
    price: number,
    mrp: number,
    qty = 1
  ) => {
    const key = `${product.id}__${packLabel}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          packLabel,
          price,
          mrp,
          image: product.image,
          quantity: qty,
        },
      ];
    });
    showToast(`Added ${product.name} to cart`);
    setIsCartOpen(true);
  };

  const updateQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(key);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => {
    setCart([]);
    setCouponCode("");
  };

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cart]
  );

  const savePromoConfig = async (config: PromoPopupConfig) => {
    const cleanConfig: PromoPopupConfig = {
      ...config,
      couponCode: config.couponCode.trim().toUpperCase() || "HOSTEL25",
      discountPercent: Math.min(90, Math.max(1, Number(config.discountPercent) || 25)),
      minOrder: Math.max(0, Number(config.minOrder) || 0),
      updatedAt: new Date().toISOString(),
    };
    setPromoConfig(cleanConfig);
    try {
      localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify(cleanConfig));
    } catch {
      // Ignore
    }
    await savePromoConfigToStore(cleanConfig);
    showToast(`Saved popup offer (${cleanConfig.couponCode} • ${cleanConfig.discountPercent}% OFF)`);
  };

  const discountAmount = useMemo(() => {
    if (!cartSubtotal || !couponCode) return 0;
    const activePromoCode = promoConfig.couponCode.trim().toUpperCase();
    if (couponCode === activePromoCode) {
      if (promoConfig.minOrder > 0 && cartSubtotal < promoConfig.minOrder) {
        return 0;
      }
      return Math.round(cartSubtotal * (promoConfig.discountPercent / 100));
    }
    if (couponCode === "HOSTEL15") return Math.round(cartSubtotal * 0.15);
    if (couponCode === "BAMS10") return Math.round(cartSubtotal * 0.1);
    return 0;
  }, [cartSubtotal, couponCode, promoConfig]);

  const deliveryFee = useMemo(() => {
    if (cartSubtotal === 0) return 0;
    return cartSubtotal - discountAmount >= 499 ? 0 : 49;
  }, [cartSubtotal, discountAmount]);

  const cartTotal = Math.max(0, cartSubtotal - discountAmount + deliveryFee);

  const applyCoupon = (code: string) => {
    const normalized = code.trim().toUpperCase();
    const activePromoCode = promoConfig.couponCode.trim().toUpperCase();

    if (normalized && normalized === activePromoCode) {
      setCouponCode(activePromoCode);
      if (promoConfig.minOrder > 0 && cartSubtotal > 0 && cartSubtotal < promoConfig.minOrder) {
        return {
          ok: true,
          message: `${activePromoCode} saved! Add ₹${promoConfig.minOrder - cartSubtotal} more to unlock ${promoConfig.discountPercent}% off.`,
        };
      }
      return {
        ok: true,
        message: `${activePromoCode} applied! ${promoConfig.discountPercent}% discount added.`,
      };
    }
    if (normalized === "HOSTEL15") {
      setCouponCode("HOSTEL15");
      return {
        ok: true,
        message: "HOSTEL15 applied! 15% student wellness discount added.",
      };
    }
    if (normalized === "BAMS10") {
      setCouponCode("BAMS10");
      return {
        ok: true,
        message: "BAMS10 applied! 10% doctor-care discount added.",
      };
    }
    return {
      ok: false,
      message: `Try code ${activePromoCode} (${promoConfig.discountPercent}% off) or HOSTEL15.`,
    };
  };

  const removeCoupon = () => setCouponCode("");

  const placeOrder: StoreContextValue["placeOrder"] = async (orderData) => {
    const now = new Date();
    const id = `HB-2026-${Math.floor(4200 + Math.random() * 5700)}`;
    const newOrder: Order = {
      ...orderData,
      id,
      userId: user?.uid ?? "guest",
      createdTimestamp: Date.now(),
      createdAt: now.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      status: "Confirmed",
      trackingId: `DLV-IND-${Math.floor(100000 + Math.random() * 899999)}`,
      estimatedDelivery: "Dispatches within 24 hrs • Est. 2–4 days",
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    await createOrderInStore(newOrder);
    return newOrder;
  };

  const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    await updateOrderStatusInStore(orderId, status);
    showToast(`Order ${orderId} updated to ${status}`);
  };

  const loginWithEmail = async (email: string, pass: string) => {
    if (!auth) throw new Error("Firebase Auth not configured in .env");
    await signInWithEmailAndPassword(auth, email, pass);
    showToast("Signed in successfully");
  };

  const signupWithEmail = async (name: string, email: string, pass: string) => {
    if (!auth) throw new Error("Firebase Auth not configured in .env");
    const cred = await createUserWithEmailAndPassword(auth, email, pass);
    await updateProfile(cred.user, { displayName: name });
    showToast("Welcome to Hosteler's Bite!");
  };

  const loginWithGoogle = async () => {
    if (!auth || !googleProvider) {
      throw new Error("Firebase Auth not configured in .env");
    }
    await signInWithPopup(auth, googleProvider);
    showToast("Signed in with Google");
  };

  const logout = async () => {
    if (!auth) return;
    await signOut(auth);
    showToast("Signed out");
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        articles,
        addCustomProduct,
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        couponCode,
        applyCoupon,
        removeCoupon,
        discountAmount,
        deliveryFee,
        cartTotal,
        orders,
        placeOrder,
        updateOrderStatus,
        user,
        authLoading,
        firebaseReady: isFirebaseConfigured,
        loginWithEmail,
        signupWithEmail,
        loginWithGoogle,
        logout,
        toastMessage,
        showToast,
        promoConfig,
        savePromoConfig,
        isOfferPopupOpen,
        setIsOfferPopupOpen,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
