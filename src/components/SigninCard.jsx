import { useState, useEffect } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa"; 
import { Link, useNavigate } from "react-router-dom";
import digikart from "../assets/digikart.webp";
import { useAuth } from "../context/AuthContext";

export default function SigninCard() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login, saveUser, user } = useAuth();
  const navigate = useNavigate();

  // 🔐 Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      return setError("Please fill all fields");
    }

    setLoading(true);

    try {
      const data = await login(email, password);

      // ✅ Save based on Remember Me
      saveUser(data, remember);

      // 🎉 Optional promo message
      if (data?.isPromoUser) {
        alert("🎉 Welcome back! Your 20% discount is active");
      }

      navigate("/");

    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#020617] via-[#0b1445] to-[#020617] px-6">
      <div className="max-w-5xl w-full backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl shadow-2xl grid grid-cols-2 overflow-hidden">

        {/* LEFT SIDE */}
        <div className="flex flex-col items-center justify-center p-12 text-center text-white bg-gradient-to-b from-[#0c1460]/60 to-[#030821]/60">
          <img
            src={digikart}
            className="w-40 rounded-xl mb-6 shadow-lg"
            alt="DigiKart Nepal"
          />
          <h2 className="text-3xl font-bold mb-3">
            Welcome back to <span className="text-blue-400">DigiKart</span>
          </h2>
          <p className="text-gray-300 max-w-sm">
            Log in to manage your subscriptions like Netflix, Spotify,
            YouTube Premium and more.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="p-12 text-white">
          <h2 className="text-2xl font-semibold mb-8">Sign In</h2>

          {error && (
            <div className="mb-4 text-red-400 font-medium animate-pulse">
              {error}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleLogin}>
            
            {/* EMAIL */}
            <div className="flex items-center bg-white/10 border border-white/10 px-4 py-3 rounded-lg transition
              focus-within:border-blue-400 
              focus-within:shadow-[0_0_12px_rgba(59,130,246,0.7)]">
              <FaEnvelope className="mr-3 text-gray-300"/>
              <input
                type="email"
                placeholder="Enter Email"
                className="bg-transparent outline-none w-full text-white placeholder-gray-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* PASSWORD */}
            <div className="flex items-center bg-white/10 border border-white/10 px-4 py-3 rounded-lg transition
              focus-within:border-blue-400 
              focus-within:shadow-[0_0_12px_rgba(59,130,246,0.7)]">
              <FaLock className="mr-3 text-gray-300"/>
              <input
                type="password"
                placeholder="Enter Password"
                className="bg-transparent outline-none w-full text-white placeholder-gray-400"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {/* REMEMBER */}
            <div className="flex items-center justify-between text-sm text-gray-400">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={() => setRemember(!remember)}
                />
                Remember me
              </label>

              <span className="hover:text-blue-400 cursor-pointer">
                Forgot password?
              </span>
            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 py-3 rounded-lg font-semibold hover:opacity-90 transition shadow-lg disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            <p className="text-center text-gray-400 text-sm">
              Don't have an account?
            </p>

            {/* SIGNUP BUTTON */}
            <Link
              to="/register"
              className="w-full border border-blue-500 py-3 rounded-lg hover:bg-blue-500 text-center block transition"
            >
              Sign Up
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}