import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  // Persist cart and wishlist
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // Add to cart / adjust quantity
  const addToCart = (product, qty = 1) => {
    const exists = cart.find((item) => item._id === product._id);
    if (exists) {

         // adjust quantity
    const adjustment = product.quantity !== undefined ? product.quantity : qty;
    const newQty = exists.quantity + adjustment;
      
      if (newQty <= 0) {
        // remove if quantity goes to zero or negative
        setCart(cart.filter((item) => item._id !== product._id));
      } else {
        setCart(
          cart.map((item) =>
            item._id === product._id ? { ...item, quantity: newQty } : item
          )
        );
      }
    } else if (qty > 0) {
      setCart([...cart, { ...product, quantity: qty }]);
    }
  };

  const removeFromCart = (_id) => {
    setCart(cart.filter((item) => item._id !== _id));
  };

  // Wishlist toggle
  const toggleWishlist = (product) => {
    const exists = wishlist.find((item) => item._id === product._id);
    if (exists) {
      setWishlist(wishlist.filter((item) => item._id !== product._id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const isWishlisted = (_id) => wishlist.some((item) => item._id === _id);

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        toggleWishlist,
        isWishlisted,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);