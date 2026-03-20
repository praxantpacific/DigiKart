import React, { useEffect, useState } from "react";
import productImages from "../data/productImages";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [recycleBin, setRecycleBin] = useState([]);
  const [loading, setLoading] = useState(true);
  const [previewImage, setPreviewImage] = useState(null);

  const fallbackLogo =
    "https://res.cloudinary.com/dixkag2ap/image/upload/v1773319580/digikart_y3ets8.webp";

  const glass =
    "backdrop-blur-md bg-white/10 border border-white/20 rounded-xl shadow-lg";

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/orders");
        const data = await res.json();

        const uniqueOrders = Array.from(
          new Map(data.map((order) => [order.reference, order])).values()
        );

        const validOrders = uniqueOrders.filter(
          (order) => order.products.length > 0 && order.total > 0
        );

        const emptyOrders = uniqueOrders.filter(
          (order) => order.products.length === 0 || order.total === 0
        );

        setOrders(validOrders);
        setRecycleBin(emptyOrders);
      } catch (error) {
        console.error("Error loading orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // UPDATE ORDER STATUS
  const updateStatus = async (id, status) => {
    try {
      await fetch(`http://localhost:5000/api/orders/${id}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      setOrders((prev) =>
        prev.map((order) =>
          order._id === id ? { ...order, status } : order
        )
      );
    } catch (err) {
      console.error("Status update failed:", err);
    }
  };

  // DELETE SINGLE ORDER
  const deleteOrder = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this order?"
    );

    if (!confirmDelete) return;

    try {
      await fetch(`http://localhost:5000/api/orders/${id}`, {
        method: "DELETE",
      });

      setOrders((prev) => prev.filter((order) => order._id !== id));
      setRecycleBin((prev) => prev.filter((order) => order._id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  // DELETE ALL ORDERS
  const deleteAllOrders = async () => {
    const confirmDelete = window.confirm(
      "⚠️ This will permanently delete ALL orders. Continue?"
    );

    if (!confirmDelete) return;

    try {
      await fetch("http://localhost:5000/api/orders", {
        method: "DELETE",
      });

      setOrders([]);
      setRecycleBin([]);
    } catch (err) {
      console.error("Delete all failed:", err);
    }
  };

  if (loading)
    return <p className="text-white text-center mt-10">Loading orders...</p>;

  // GROUP ORDERS
  const pendingOrders = orders.filter((o) => o.status === "Pending");
  const approvedOrders = orders.filter((o) => o.status === "Approved");
  const rejectedOrders = orders.filter((o) => o.status === "Rejected");

  // ORDER CARD
  const renderOrderCard = (order) => (
    <div
      key={order._id}
      className={`${glass} p-4 flex flex-col justify-between h-64`}
    >
      {/* HEADER */}
      <div className="flex justify-between items-center mb-2">
        <span className="font-semibold text-sm">{order.reference}</span>

        <span
          className={`px-2 py-0.5 rounded-full text-xs ${
            order.status === "Pending"
              ? "bg-yellow-500/30 text-yellow-400"
              : order.status === "Approved"
              ? "bg-green-500/30 text-green-400"
              : "bg-red-500/30 text-red-400"
          }`}
        >
          {order.status}
        </span>
      </div>

      {/* PRODUCTS */}
      <div className="flex flex-col gap-2 overflow-y-auto max-h-28">
        {order.products.map((product, idx) => (
          <div
            key={idx}
            className="flex justify-between items-center bg-white/5 p-2 rounded-lg text-sm"
          >
            <div className="flex items-center gap-2">
              <img
                src={productImages[product.name] || fallbackLogo}
                alt={product.name}
                className="w-9 h-9 object-contain rounded"
                onError={(e) => (e.currentTarget.src = fallbackLogo)}
              />

              <div>
                <p className="font-medium">{product.name}</p>
                <p className="text-xs text-gray-400">
                  Qty: {product.quantity}
                </p>
              </div>
            </div>

            <span className="text-blue-400">
              Rs. {Math.round(product.price * product.quantity)}
            </span>
          </div>
        ))}
      </div>

      {/* TOTAL + PROOF */}
      <div className="flex justify-between items-center mt-2 text-sm border-t border-white/10 pt-2">
        <span className="font-semibold">Total: Rs. {order.total}</span>

        {order.paymentProof && (
          <button
            onClick={() =>
              setPreviewImage(
                `http://localhost:5000/uploads/${order.paymentProof}`
              )
            }
            className="px-2 py-1 bg-blue-500/30 hover:bg-blue-500/50 rounded text-xs transition"
          >
            View Proof
          </button>
        )}
      </div>

      {/* ADMIN ACTIONS */}
      <div className="flex gap-2 mt-3">
        <button
          onClick={() => updateStatus(order._id, "Approved")}
          className="flex-1 bg-green-500/30 hover:bg-green-500/50 text-green-300 text-xs py-1 rounded transition"
        >
          Approve
        </button>

        <button
          onClick={() => updateStatus(order._id, "Rejected")}
          className="flex-1 bg-red-500/30 hover:bg-red-500/50 text-red-300 text-xs py-1 rounded transition"
        >
          Reject
        </button>

        <button
          onClick={() => deleteOrder(order._id)}
          className="flex-1 bg-gray-500/30 hover:bg-gray-500/50 text-gray-200 text-xs py-1 rounded transition"
        >
          Delete
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#020617] text-white p-6 flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-6">
        DigiKart Admin Orders Dashboard
      </h1>

      {/* PENDING */}
      {pendingOrders.length > 0 && (
        <section className="w-full max-w-6xl mb-8">
          <h2 className="text-xl font-bold mb-4 text-yellow-400">
            Pending Orders
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {pendingOrders.map(renderOrderCard)}
          </div>
        </section>
      )}

      {/* APPROVED */}
      {approvedOrders.length > 0 && (
        <section className="w-full max-w-6xl mb-8">
          <h2 className="text-xl font-bold mb-4 text-green-400">
            Approved Orders
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {approvedOrders.map(renderOrderCard)}
          </div>
        </section>
      )}

      {/* REJECTED */}
      {rejectedOrders.length > 0 && (
        <section className="w-full max-w-6xl mb-8">
          <h2 className="text-xl font-bold mb-4 text-red-400">
            Rejected Orders
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {rejectedOrders.map(renderOrderCard)}
          </div>
        </section>
      )}

      {/* RECYCLE BIN */}
      {recycleBin.length > 0 && (
        <section className="w-full max-w-6xl mb-8">
          <h2 className="text-xl font-bold mb-4 text-gray-400">
            Empty Orders
          </h2>

          <div className="flex flex-col gap-2">
            {recycleBin.map((order) => (
              <div
                key={order._id}
                className={`${glass} p-3 flex justify-between items-center text-sm`}
              >
                <span>Order: {order.reference}</span>

                <span className="text-gray-400">
                  {order.products.length === 0
                    ? "Zero Products"
                    : "Zero Pricing"}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* DELETE ALL BUTTON */}
      <div className="w-full max-w-6xl mt-10 flex justify-center">
        <button
          onClick={deleteAllOrders}
          className="px-6 py-2 bg-red-600/40 hover:bg-red-600/70 text-red-300 rounded-lg text-sm transition"
        >
          Delete All Order Items
        </button>
      </div>

      {/* PAYMENT PREVIEW MODAL */}
      {previewImage && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="relative bg-[#020617] p-4 rounded-xl max-w-lg w-full">
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-2 right-2 text-white text-xl"
            >
              ✕
            </button>

            <img
              src={previewImage}
              alt="Payment Proof"
              className="w-full rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminOrders;