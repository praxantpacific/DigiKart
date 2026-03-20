import React, { useState, useEffect } from "react";
import DigiKart from "../components/DigiKart";
import SearchBar from "../components/SearchBar";
import CartDrawer from "./CartDrawer";
import { Link } from "react-router-dom";
import { FaBars, FaTimes, FaShoppingCart, FaHeart } from "react-icons/fa";
import { useCart } from "../context/CartContext";

function Navbar({ query, setQuery, setSearchResults }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { cart, wishlist } = useCart();

  // Cart bounce animation
  useEffect(() => {
    if (cart.length === 0) return;
    setCartBounce(true);
    const timer = setTimeout(() => setCartBounce(false), 300);
    return () => clearTimeout(timer);
  }, [cart]);

  // Clear search input and results
  const clearSearch = () => {
    setQuery("");
    setSearchResults([]);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 flex flex-col md:flex-row justify-between items-center px-6 md:px-10 py-4 bg-gray-900/80 backdrop-blur-lg shadow-md">
        {/* Logo */}
        <Link to="/" className="flex-shrink-0 mb-2 md:mb-0">
          <DigiKart />
        </Link>

        {/* Desktop Search */}
        <div className="hidden md:flex flex-1 justify-center">
          <SearchBar
            query={query}
            setQuery={setQuery}
            setSearchResults={setSearchResults}
          />
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-6 items-center">
          <Link to="/products" className="text-white opacity-70 hover:opacity-100">
            Products
          </Link>
          <Link to="/about" className="text-white opacity-70 hover:opacity-100">
            About
          </Link>
          <Link to="/faq" className="text-white opacity-70 hover:opacity-100">
            FAQ
          </Link>

          {/* Wishlist Icon */}
          <Link to="/wishlist" className="relative text-white text-lg">
            <FaHeart className="hover:text-red-500 transition" />
            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-xs px-1.5 rounded-full">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Cart Icon */}
          <button
            onClick={() => setDrawerOpen(true)}
            className={`relative text-white text-lg transition-transform ${
              cartBounce ? "scale-125" : "scale-100"
            }`}
          >
            <FaShoppingCart />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-blue-500 text-xs px-1.5 rounded-full">
                {cart.length}
              </span>
            )}
          </button>

          <Link
            to="/login"
            className="bg-gradient-to-r from-indigo-500 to-purple-500 px-4 py-2 rounded-lg text-white font-semibold"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-gradient-to-r from-purple-600 to-pink-500 px-5 py-2 rounded-lg text-white font-semibold"
          >
            Register
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white text-2xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed top-0 left-0 w-full h-full bg-gray-900 bg-opacity-95 flex flex-col items-center gap-6 pt-32 z-40 md:hidden">
          <SearchBar
            query={query}
            setQuery={setQuery}
            setSearchResults={setSearchResults}
          />

          <Link to="/products" className="text-white text-xl">
            Products
          </Link>
          <Link to="/about" className="text-white text-xl">
            About
          </Link>
          <Link to="/faq" className="text-white text-xl">
            FAQ
          </Link>

          <Link to="/wishlist" className="text-white text-xl flex gap-2 items-center">
            <FaHeart /> Wishlist ({wishlist.length})
          </Link>

          <button
            onClick={() => setDrawerOpen(true)}
            className="text-white text-xl flex gap-2 items-center"
          >
            <FaShoppingCart /> Cart ({cart.length})
          </button>

          <Link
            to="/login"
            className="bg-gradient-to-r from-indigo-500 to-purple-500 px-6 py-3 rounded-lg text-white"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-3 rounded-lg text-white"
          >
            Register
          </Link>
        </div>
      )}

      {/* Cart Drawer */}
      <CartDrawer open={drawerOpen} setOpen={setDrawerOpen} />

      {/* Space for fixed navbar */}
      <div className="pt-28 md:pt-20"></div>
    </>
  );
}

export default Navbar;