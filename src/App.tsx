import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { StoreProvider } from "@/context/StoreContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { ToastBanner } from "@/components/ToastBanner";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { OfferPopupModal } from "@/components/OfferPopupModal";
import { HomePage } from "@/pages/HomePage";
import { AboutPage } from "@/pages/AboutPage";
import { ShopPage } from "@/pages/ShopPage";
import { ProductDetailsPage } from "@/pages/ProductDetailsPage";
import { AyurvedaHubPage } from "@/pages/AyurvedaHubPage";
import { ArticleDetailPage } from "@/pages/ArticleDetailPage";
import { CartPage } from "@/pages/CartPage";
import { CheckoutPage } from "@/pages/CheckoutPage";
import { AccountPage } from "@/pages/AccountPage";
import { ContactPage } from "@/pages/ContactPage";
import { AdminPage } from "@/pages/AdminPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <StoreProvider>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <CartDrawer />
          <OfferPopupModal />
          <ToastBanner />
          <main className="flex-1 pb-16 md:pb-0">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/shop/:slug" element={<ProductDetailsPage />} />
              <Route path="/ayurveda-hub" element={<AyurvedaHubPage />} />
              <Route path="/ayurveda-hub/:slug" element={<ArticleDetailPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </main>
          <Footer />
          <MobileBottomNav />
          <WhatsAppFloat />
        </div>
      </StoreProvider>
    </BrowserRouter>
  );
}

export default App;
