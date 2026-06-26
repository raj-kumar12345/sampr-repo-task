import { useEffect, useState } from "react";
import axios from "../api/axios";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const getCart = async () => {
    try {
      const res = await axios.get("/cart");

      setCartItems(res.data.cart || []);
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCart();
  }, []);

  const removeItem = async (id) => {
    try {
      await axios.delete(`/cart/${id}`);
      setCartItems((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      alert(error.response?.data?.message || "Remove failed");
    }
  };

  const updateQty = async (id, quantity) => {
    try {
      await axios.put(`/cart/${id}`, { quantity });

      setCartItems((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, quantity } : item
        )
      );
    } catch (error) {
      alert(error.response?.data?.message || "Update failed");
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20 text-xl">
        Loading Cart...
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-20 text-xl">
        Cart is Empty
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-10 px-5">
      <h1 className="text-3xl font-bold mb-6">My Cart</h1>

      <div className="space-y-4">
        {cartItems.map((item) => (
          <div
            key={item._id}
            className="flex items-center justify-between bg-white shadow p-4 rounded-lg"
          >
            <div>
              <h2 className="text-xl font-semibold">
                {item.service?.title}
              </h2>

              <p className="text-gray-500">
                ₹ {item.service?.price}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="number"
                min={1}
                value={item.quantity}
                onChange={(e) =>
                  updateQty(item._id, Number(e.target.value))
                }
                className="border w-16 p-1 text-center"
              />

              <button
                onClick={() => removeItem(item._id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cart;