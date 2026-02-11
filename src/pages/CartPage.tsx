import { useCart } from "../components/CartContext";
import { useNavigate } from "react-router-dom";

export const CartPage = () => {
  const { cart, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold">Your Cart is Empty 🛒</h2>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      {cart.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center border p-4 rounded-lg mb-4 gap-4"
        >
          {/* Product Image */}
          <div className="w-24 h-24 flex-shrink-0">
            <img
              src={item.image} // Assuming your cart items have an 'image' property
              alt={item.title}
              className="w-full h-full object-cover rounded"
            />
          </div>

          {/* Product Info */}
          <div className="flex-1">
            <h2 className="font-semibold text-lg">{item.title}</h2>
            <p>Quantity: {item.quantity}</p>
          </div>

          {/* Price + Remove */}
          <div className="text-right flex flex-col items-end gap-2">
            <p className="font-bold">
              ${(item.price * item.quantity).toFixed(2)}
            </p>
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 text-sm hover:underline"
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <div className="text-right mt-6">
        <h2 className="text-2xl font-bold">Total: ${total.toFixed(2)}</h2>

        <div className="flex justify-end gap-4 mt-4">
          <button
            onClick={clearCart}
            className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600 transition"
          >
            Clear Cart
          </button>

          <button
            onClick={() => navigate("/checkout")}
            disabled={cart.length === 0} // Disabled if cart is empty
            className={`px-6 py-2 rounded transition ${
              cart.length === 0
                ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                : "bg-green-600 text-white hover:bg-green-700"
            }`}
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};
