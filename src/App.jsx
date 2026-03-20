import React, { useState } from "react";
import { Toaster } from "react-hot-toast";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CartDrawer from "./components/CartDrawer";
import Wishlist from "./pages/Wishlist";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Products from "./components/Products";
import About from "./components/About";
import VipSection from "./components/VipSection";
import Footer from "./components/Footer";
import SigninCard from "./components/SigninCard";
import SignupCard from "./components/SignupCard";
import ProductsCarousel from "./components/ProductsCarousel";
import ProductSearch from "./components/ProductSearch";
import FAQ from "./components/FAQ";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import GlobalScroll from "./components/GlobalScroll";
import "./components/GlobalScroll.css";
import PaymentCheck from "./pages/PaymentCheck";
import AdminOrders from "./Admin/AdminOrders";


// NEW AUTH CONTEXT IMPORT
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute"; // make sure you have this

function Home({ searchResults, clearSearch }) {
  return (
    <>
      {searchResults && searchResults.length > 0 && (
        <ProductSearch searchResults={searchResults} clearSearch={clearSearch} />
      )}

      {(!searchResults || searchResults.length === 0) && (
        <>
          <Hero />
          <Stats />
          <Products />
          <About />
          <VipSection />
          <ProductsCarousel />
        </>
      )}
    </>
  );
}

function App() {
  const [searchResults, setSearchResults] = useState([]);
  const [query, setQuery] = useState("");

  const clearSearch = () => {
    setQuery("");
    setSearchResults([]);
  };

  return (
    <Router>
      {/* Wrap everything in AuthProvider */}
      <AuthProvider>
        {/* Toast System */}
        <ToastContainer
          position="bottom-center"
          autoClose={4000}
          hideProgressBar
          newestOnTop
          closeOnClick
          pauseOnHover={false}
          draggable={false}
          toastClassName="apple-toast"
          bodyClassName="apple-toast-body"
        />

        <div className="text-white min-h-screen bg-[#060B2C] custom-scrollbar-app">
          <GlobalScroll />

          <Navbar
            query={query}
            setQuery={setQuery}
            setSearchResults={setSearchResults}
          />

          <CartDrawer />

          <Routes>
            {/* Public Routes */}
            <Route
              path="/"
              element={<Home searchResults={searchResults} clearSearch={clearSearch} />}
            />
            <Route path="/register" element={<SignupCard />} />
            <Route path="/login" element={<SigninCard />} />
            <Route
              path="/products"
              element={
                searchResults && searchResults.length > 0 ? (
                  <ProductSearch searchResults={searchResults} clearSearch={clearSearch} />
                ) : (
                  <Products />
                )
              }
            />
            <Route path="/about" element={<About searchResults={searchResults} />} />
            <Route path="/faq" element={<FAQ searchResults={searchResults} />} />
            <Route path="/wishlist" element={<Wishlist />} />

            {/* Protected Routes */}
            <Route
              path="/payment"
              element={
                <ProtectedRoute>
                  <PaymentCheck />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/orders"
              element={
                <ProtectedRoute admin>
                  <AdminOrders />
                </ProtectedRoute>
              }
            />
          </Routes>

          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;