import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";
import { ProductList } from "./pages/ProductList";
import { Checkout } from "./pages/Checkout";
import { ProductDetails } from "./pages/ProductDetails";
import { CartPage } from "./pages/CartPage";
import { Footer } from "./components/Footer";
import { CartProvider } from "./components/CartContext";
import { WishlistProvider } from "./components/WishlistContext";
import { WishlistPage } from "./pages/WishlistPage";
import { LoadingProvider, useLoading } from "./components/LoadingContext";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { AuthProvider } from "./components/AuthContext"; 
import { Login } from "./pages/Login";
import { ProtectedRoute } from "./components/ProtectedRoute";

const AppLayout = () => {
  const { loading } = useLoading();

  return (
    <>
      {loading && <LoadingSpinner />}
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/login" element={<Login />} />
           <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  );
};

export const App = () => {
  return (
    <AuthProvider> {/* ✅ Wrap everything inside AuthProvider */}
      <CartProvider>
        <WishlistProvider>
          <LoadingProvider>
            <Router>
              <div className="flex flex-col min-h-screen">
                <AppLayout />
              </div>
            </Router>
          </LoadingProvider>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
