import React from "react";
import { FaTimes, FaPlus, FaMinus, FaTrash } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function CartDrawer({ open, setOpen }) {
  const { cart, addToCart, removeFromCart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
        ></div>
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-[#020617] border-l border-white/10 shadow-xl z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-5 border-b border-white/10">
          <h2 className="text-white font-semibold text-lg">Your Cart</h2>
          <button onClick={() => setOpen(false)} className="text-white opacity-70 hover:opacity-100">
            <FaTimes />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-4 overflow-y-auto h-[70%]">
          {cart.length === 0 && (
            <p className="text-gray-400 text-sm">Your cart is empty</p>
          )}

          {cart.map((item) => (
            <div
              key={item._id}
              className="flex items-center gap-3 bg-white/5 border border-white/10 p-3 rounded-lg"
            >
              <img src={item.image} alt={item.name} className="w-12 h-12 object-contain" />
              <div className="flex-1">
                <p className="text-white text-sm">{item.name}</p>
                <p className="text-blue-400 text-xs">Rs. {Math.round(item.price)}</p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-1">
                <button onClick={() => addToCart({ ...item, quantity: -1 })} className="text-white/70 hover:text-white p-1 rounded border border-white/20">
                  <FaMinus />
                </button>
                <span className="text-white px-1">{item.quantity}</span>
                <button onClick={() => addToCart(item)} className="text-white/70 hover:text-white p-1 rounded border border-white/20">
                  <FaPlus />
                </button>
              </div>

              <button onClick={() => removeFromCart(item._id)} className="text-red-400 hover:text-red-500 ml-1">
                <FaTrash />
              </button>
            </div>
          ))}
        </div>

        <div className="absolute bottom-0 left-0 w-full p-5 border-t border-white/10">
          <div className="flex justify-between text-white mb-4">
            <span>Total</span>
            <span>Rs. {Math.round(total)}</span>
          </div>

          <Link
            to="/cart"
            className="block text-center bg-gradient-to-r from-indigo-500 to-purple-500 py-3 rounded-lg text-white font-semibold"
          >
            View Cart
          </Link>
        </div>
      </div>
    </>
  );
}

export default CartDrawer;