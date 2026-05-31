import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import ErrorBoundary from "./components/ErrorBoundary";
import Index from "./pages/Index";
import ExplorePage from "./pages/ExplorePage";
import CraftDetailPage from "./pages/CraftDetailPage";
import MarketplacePage from "./pages/MarketplacePage";
import ResearchersPage from "./pages/ResearchersPage";
import TcodesPage from "./pages/TcodesPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import VerificationPage from "./pages/VerificationPage";
import CartPage from "./pages/CartPage";
import ArtisanDashboard from "./pages/ArtisanDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import CustomerDashboard from "./pages/CustomerDashboard";
import ResearcherDashboard from "./pages/ResearcherDashboard";
import LoginPage from "./pages/login";
import RegisterPage from "./pages/register";
import ArtisanVerificationPage from "./pages/ArtisanVerificationPage";
import AddProductPage from "./pages/AddProductPage";
import DocumentationRequestPage from "./pages/DocumentationRequestPage";
import ConfigCheck from "./pages/ConfigCheck";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <AuthProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/explore" element={<ExplorePage />} />
                <Route path="/craft/:id" element={<CraftDetailPage />} />
                <Route path="/marketplace" element={<MarketplacePage />} />
                <Route path="/product/:id" element={<ProductDetailPage />} />
                <Route path="/verify" element={<VerificationPage />} />
                <Route path="/verify/:id" element={<VerificationPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/verify-artisan" element={<ArtisanVerificationPage />} />
                <Route path="/dashboard/artisan/add-product" element={<AddProductPage />} />
                <Route path="/dashboard/researcher/request-docs" element={<DocumentationRequestPage />} />
                <Route path="/researchers" element={<ResearchersPage />} />
                <Route path="/tcodes" element={<TcodesPage />} />
                <Route path="/dashboard/artisan" element={<ArtisanDashboard />} />
                <Route path="/dashboard/admin" element={<AdminDashboard />} />
                <Route path="/dashboard/customer" element={<CustomerDashboard />} />
                <Route path="/dashboard/researcher" element={<ResearcherDashboard />} />
                <Route path="/config-check" element={<ConfigCheck />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </AuthProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
};

export default App;
