import React, { useState, useEffect, useRef } from "react";
import api from "../api/axios"; // path to your api/axios.js
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { flyToCart } from "../utils/flyToCart";
import { premiumToast } from "../utils/premiumToast";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { addToCart, toggleWishlist, isWishlisted } = useCart();

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("/products");
        setProducts(res.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Refs map for images
  const imgRefs = useRef({});

  const handleAddToCart = (product) => {
    const imgRef = imgRefs.current[product._id];
    const cartIcon = document.getElementById("cart-icon");

    // Fly to cart animation
    flyToCart(imgRef, cartIcon);

    // Delay actual cart addition slightly for animation effect
    setTimeout(() => {
      addToCart(product);
      premiumToast.success(
      `${product.name} added to cart!`,
      product._id
    );
    }, 300);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-[#020617] via-[#0b1445] to-[#020617]">

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 mx-6 sm:mx-16">

        {/* Skeleton Loader */}
        {loading &&
          Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="animate-pulse bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex flex-col items-center gap-4"
            >
              <div className="w-24 h-24 rounded-lg bg-white/10"></div>
              <div className="w-24 h-3 bg-white/10 rounded"></div>
              <div className="w-16 h-3 bg-white/10 rounded"></div>
            </div>
          ))}

        {/* Products */}
        {products.map((product) => (
          <div
            key={product._id}
            className="group relative p-[1px] rounded-2xl bg-gradient-to-r from-blue-500/40 to-cyan-400/40 animate-[fadeIn_0.6s_ease]"
          >

            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex flex-col items-center gap-4 shadow-lg transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_15px_40px_rgba(59,130,246,0.4)]">

              {/* Hover Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-blue-500/20 to-cyan-400/20 blur-xl rounded-2xl"></div>

              {/* Wishlist Button */}
              <button
                onClick={() => toggleWishlist(product)}
                className={`absolute top-3 right-3 z-20 w-9 h-9 flex items-center justify-center
                  rounded-full backdrop-blur-md border transition-all duration-300
                  shadow-md hover:scale-110 active:scale-95
                  ${isWishlisted(product._id)
                    ? "bg-red-500/20 border-red-400 text-red-500"
                    : "bg-white/10 border-white/20 text-white hover:border-red-400"
                  }`}
              >
                <FaHeart
                  className={`transition-all duration-300 ${isWishlisted(product._id) ? "fill-red-500 text-red-500" : ""}`}
                />
              </button>

              {/* Product Image */}
              <div className="relative z-10 w-24 h-24 flex items-center justify-center rounded-lg bg-gradient-to-r from-white/10 to-white/5 group-hover:scale-110 transition">
                <img
                  ref={(el) => (imgRefs.current[product._id] = el)}
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain drop-shadow-lg"
                />
              </div>

              {/* Product Name */}
              <h3 className="relative z-10 text-white text-sm font-semibold text-center">
                {product.name}
              </h3>

              {/* Product Price */}
              <p className="relative z-10 text-blue-400 font-bold text-sm">
                Rs. {Math.round(product.price).toLocaleString()}
              </p>

              {/* Add To Cart */}
              <button
                onClick={() => handleAddToCart(product)}
                className="relative z-10 flex items-center gap-2 px-3 py-2 bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-semibold rounded-lg shadow-lg hover:bg-white/20 transition mt-2"
              >
                <FaShoppingCart />
                Add
              </button>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Products;