export type ProductCategory =
  | "All"
  | "Makhana & Puffs"
  | "Energy Laddoos"
  | "Millet & Seed Mixes"
  | "Herbal Infusions"
  | "Healthy Combo Packs";

export type WellnessGoal =
  | "Exam Focus"
  | "Late-Night Craving"
  | "Gut & Digestion"
  | "Immunity & Strength";

export interface PackOption {
  label: string;
  weight: string;
  price: number;
  mrp: number;
}

export interface NutritionRow {
  nutrient: string;
  perServing: string;
  per100g: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, "All">;
  badge?: string;
  doshaNote: string;
  goals: WellnessGoal[];
  image: string;
  price: number;
  mrp: number;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  doctorNote: string;
  ingredients: {
    name: string;
    role: string;
  }[];
  benefits: string[];
  servingSuggestions: string[];
  nutritionServingSize: string;
  nutrition: NutritionRow[];
  packs: PackOption[];
  isFeatured?: boolean;
  isCombo?: boolean;
}

export interface BlogArticle {
  slug: string;
  title: string;
  category: "Nutrition Basics" | "Hostel Nutrition" | "Ingredient Deep-Dive" | "Exam Wellness";
  readTime: string;
  publishedAt: string;
  author: {
    name: string;
    credentials: string;
    role: string;
  };
  image: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  recommendedProductSlugs: string[];
}

export type OrderStatus =
  | "Confirmed"
  | "Quality Checked"
  | "Dispatched"
  | "Out for Delivery"
  | "Delivered";

export interface OrderItem {
  productId: string;
  slug: string;
  name: string;
  packLabel: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  userId?: string;
  createdAt: string;
  createdTimestamp?: number;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  pincode: string;
  paymentMethod: "ONLINE" | "COD";
  paymentStatus: "Paid" | "UPI Paid (UTR Submitted)" | "Cash on Delivery";
  utrNumber?: string;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  trackingId: string;
  estimatedDelivery: string;
  items: OrderItem[];
}

export interface Enquiry {
  id?: string;
  name: string;
  contact: string;
  topic: string;
  message: string;
  createdAt: string;
}

export interface PromoPopupConfig {
  enabled: boolean;
  badgeText: string;
  title: string;
  subtitle: string;
  couponCode: string;
  discountPercent: number;
  minOrder: number;
  updatedAt?: string;
}
