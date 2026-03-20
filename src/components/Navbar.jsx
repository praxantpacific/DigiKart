import React, { useState, useEffect } from "react";
import DigiKart from "../components/DigiKart";
import SearchBar from "../components/SearchBar";
import CartDrawer from "./CartDrawer";
import { Link, useNavigate } from "react-router-dom";
import { FaBars, FaTimes, FaShoppingCart, FaHeart } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Navbar({ query, setQuery, setSearchResults }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);
  const [wishlistPulse, setWishlistPulse] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [prevCartCount, setPrevCartCount] = useState(0);
  const [prevWishlistCount, setPrevWishlistCount] = useState(0);

  const { cart, wishlist } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Cart animation
  useEffect(() => {
    if (cart.length !== prevCartCount) {
      setCartBounce(true);
      const timer = setTimeout(() => setCartBounce(false), 300);
      setPrevCartCount(cart.length);
      return () => clearTimeout(timer);
    }
  }, [cart, prevCartCount]);

  // Wishlist animation
  useEffect(() => {
    if (wishlist.length !== prevWishlistCount) {
      setWishlistPulse(true);
      const timer = setTimeout(() => setWishlistPulse(false), 300);
      setPrevWishlistCount(wishlist.length);
      return () => clearTimeout(timer);
    }
  }, [wishlist, prevWishlistCount]);

  // Clear search
  const clearSearch = () => {
    setQuery("");
    setSearchResults([]);
  };

  // Logout handler
  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/login");
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 flex flex-col md:flex-row justify-between items-center px-6 md:px-10 py-4 bg-gray-900/80 backdrop-blur-lg shadow-md">
        
        {/* Logo */}
        <Link to="/" className="flex-shrink-0 mb-2 md:mb-0" onClick={clearSearch}>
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
          <Link to="/products" className="text-white opacity-70 hover:opacity-100">Products</Link>
          <Link to="/about" className="text-white opacity-70 hover:opacity-100">About</Link>
          <Link to="/faq" className="text-white opacity-70 hover:opacity-100">FAQ</Link>

          {/* Wishlist (only if logged in) */}
          {user && (
            <Link
              to="/wishlist"
              className={`relative text-white text-lg transition-transform ${wishlistPulse ? "animate-ping-slow" : ""}`}
            >
              <FaHeart className="hover:text-red-500 transition" />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-xs px-1.5 rounded-full">
                  {wishlist.length}
                </span>
              )}
            </Link>
          )}

          {/* Cart (only if logged in) */}
          {user && (
            <button
              onClick={() => setDrawerOpen(true)}
              className={`
                relative flex items-center justify-center
                w-16 h-16
                transition-transform duration-500
                hover:scale-125 hover:rotate-12
                animate-levitate
                ${cartBounce ? "animate-cartShake" : ""}
              `}
            >
              <img
                src="https://res.cloudinary.com/dixkag2ap/image/upload/v1773483319/cart.png_dhsnao.png"
                alt="Cart"
                className="w-12 h-12 object-contain drop-shadow-[0_0_15px_cyan] hover:drop-shadow-[0_0_25px_cyan] transition-shadow duration-500"
              />

              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-500 text-xs font-bold px-2 py-0.5 rounded-full shadow-lg animate-pulse">
                  {cart.length}
                </span>
              )}
            </button>
          )}

          {/* Auth Section */}
          {user ? (
            <>
              <span className="text-white font-semibold">
                👋 {user.name}
              </span>

              <button
                onClick={handleLogout}
                className="bg-gradient-to-r from-red-500 to-pink-500 px-4 py-2 rounded-lg text-white font-semibold"
              >
                Logout
              </button>
            </>
          ) : (
            <>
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
            </>
          )}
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

          <Link to="/products" className="text-white text-xl">Products</Link>
          <Link to="/about" className="text-white text-xl">About</Link>
          <Link to="/faq" className="text-white text-xl">FAQ</Link>

          {user && (
            <>
              <Link to="/wishlist" className="text-white text-xl flex gap-2 items-center">
                <FaHeart /> Wishlist ({wishlist.length})
              </Link>

              <button
                onClick={() => setDrawerOpen(true)}
                className="text-white text-xl flex gap-2 items-center"
              >
                <FaShoppingCart /> Cart ({cart.length})
              </button>
            </>
          )}

          {/* Auth Mobile */}
          {user ? (
            <>
              <span className="text-white text-xl">👋 {user.name}</span>

              <button
                onClick={handleLogout}
                className="bg-gradient-to-r from-red-500 to-pink-500 px-6 py-3 rounded-lg text-white"
              >
                Logout
              </button>
            </>
          ) : (
            <>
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
            </>
          )}
        </div>
      )}

      {/* Cart Drawer */}
      <CartDrawer open={drawerOpen} setOpen={setDrawerOpen} />

      {/* Spacer */}
      <div className="pt-28 md:pt-20"></div>
    </>
  );
}

export default Navbar;