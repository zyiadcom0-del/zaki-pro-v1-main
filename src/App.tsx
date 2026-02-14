import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { CartProvider } from "@/hooks/useCart";
import GiftCardPopup from "@/components/GiftCardPopup";
import ScrollToTop from "@/components/ScrollToTop";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

// Pages
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProfilePage from "./pages/ProfilePage";
import PaymentPage from "./pages/PaymentPage";
import Dashboard from "./pages/Dashboard";
import ProductPage from "./pages/ProductPage";
import CategoryPage from "./pages/CategoryPage";
import StoresPage from "./pages/StoresPage";
import GiftCard from "./pages/GiftCard";
import CheckoutPage from "./pages/CheckoutPage";
import CollectionPage from "./pages/CollectionPage";
import OrderConfirmation from "./pages/OrderConfirmation";
import AdminDashboard from "./pages/AdminDashboard";
import ZakiAdminDashboard from "./pages/ZakiAdminDashboard";

import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";

// Protected Route Component for Admin
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    const checkAdmin = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setIsAdmin(false);
        return;
      }

      const role = user.app_metadata?.role || user.user_metadata?.role;
      const isHardcodedAdmin = sessionStorage.getItem("adminAuth") === "true";

      setIsAdmin(role === 'admin' || isHardcodedAdmin);
    };
    checkAdmin();
  }, []);

  if (isAdmin === null) return <div className="min-h-screen bg-black flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold"></div></div>;

  if (!isAdmin) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <CartProvider>
        <TooltipProvider>
          <Toaster />
          <HashRouter>
            <GiftCardPopup />
            <ScrollToTop />
            <FloatingWhatsApp />
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Index />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/payment" element={<PaymentPage />} />
              <Route path="/stores" element={<StoresPage />} />
              <Route path="/gift-card" element={<GiftCard />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/collection" element={<CollectionPage />} />
              <Route path="/order-confirmation" element={<OrderConfirmation />} />

              {/* Categories */}
              <Route path="/men" element={<CategoryPage category="men" />} />
              <Route path="/women" element={<CategoryPage category="women" />} />
              <Route path="/bags" element={<CategoryPage category="bags" />} />
              <Route path="/shawls" element={<CategoryPage category="shawls" />} />

              {/* Products */}
              <Route path="/product/:id" element={<ProductPage />} />

              {/* Protected Admin Routes */}
              <Route path="/zaki-admin" element={<ZakiAdminDashboard />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />

              {/* Catch-all */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </HashRouter>
        </TooltipProvider>
      </CartProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;
