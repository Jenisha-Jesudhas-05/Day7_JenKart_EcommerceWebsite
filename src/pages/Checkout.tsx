import { useState, useEffect } from "react";
import { useCart } from "../components/CartContext";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { FaShoppingCart, FaCog, FaTruck, FaHome, FaCreditCard, FaMoneyBillWave } from "react-icons/fa";

export const Checkout = () => {
  const { cart, clearCart } = useCart();

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "CARD" | "UPI">("COD");
  const [upiApp, setUpiApp] = useState<"GPay" | "PhonePe" | "Paytm" | "AmazonPay" | "BHIM" | "Other">("GPay");
  const [upiId, setUpiId] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState<number | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const steps = [
    { label: "Order Placed", icon: <FaShoppingCart /> },
    { label: "Processing", icon: <FaCog /> },
    { label: "Shipped", icon: <FaTruck /> },
    { label: "Delivered", icon: <FaHome /> },
  ];

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const newOrderId = Math.floor(100000 + Math.random() * 900000);
      setOrderId(newOrderId);
      setOrderPlaced(true);
      setCurrentStep(0);
      clearCart();
      setLoading(false);
    }, 1500); // simulate API call
  };

  // Auto progress animation
  useEffect(() => {
    if (!orderPlaced) return;
    if (currentStep < steps.length - 1) {
      const timer = setTimeout(() => setCurrentStep((prev) => prev + 1), 2000);
      return () => clearTimeout(timer);
    }
  }, [currentStep, orderPlaced]);

  if (loading) return <LoadingSpinner />;

  if (cart.length === 0 && !orderPlaced)
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold">Your cart is empty 🛒</h2>
      </div>
    );

  // ================= ORDER CONFIRMATION =================
  if (orderPlaced) {
    const progressPercentage = (currentStep / (steps.length - 1)) * 100;
    const estimatedDate = new Date();
    estimatedDate.setDate(estimatedDate.getDate() + 5);

    return (
      <div className="max-w-5xl mx-auto py-12 px-4 space-y-10">
        {/* Success Card */}
        <div className="bg-white shadow-xl rounded-3xl p-10 text-center">
          <div className="text-green-600 text-6xl mb-4">✔</div>
          <h1 className="text-3xl font-bold mb-2">Order Confirmed!</h1>
          <p className="text-gray-600 mb-1">Thank you for shopping with JenKart.</p>
          <p className="mt-2 font-semibold text-lg">Order ID: #{orderId}</p>
          <p className="text-sm text-gray-500 mt-1">
            Estimated Delivery: {estimatedDate.toDateString()}
          </p>
        </div>

        {/* Progress Tracker */}
        <div className="bg-white shadow-xl rounded-3xl p-8">
          <h2 className="text-xl font-semibold mb-6 text-center">Track Your Order</h2>
          <div className="relative">
            <div className="absolute top-5 left-0 w-full h-1 rounded-full bg-gray-200 overflow-hidden">
              <div
                className="h-1 rounded-full bg-gradient-to-r from-green-400 to-blue-500 transition-all duration-1000"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>

            <div className="flex justify-between relative z-10">
              {steps.map((step, index) => {
                const isCompleted = index <= currentStep;
                const isActive = index === currentStep;
                return (
                  <div key={index} className="flex flex-col items-center w-1/4">
                    <div
                      className={`w-12 h-12 flex items-center justify-center rounded-full text-xl border-2 transition-all duration-500 ${
                        isCompleted
                          ? "bg-gradient-to-r from-green-400 to-blue-500 border-transparent text-white shadow-lg"
                          : "bg-white border-gray-300 text-gray-400"
                      }`}
                    >
                      {step.icon}
                    </div>
                    <span
                      className={`mt-2 text-sm font-medium text-center ${
                        isActive
                          ? "text-blue-600 font-semibold"
                          : isCompleted
                          ? "text-gray-700"
                          : "text-gray-400"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white shadow-xl rounded-3xl p-8">
          <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center justify-between border-b pb-4">
                <div className="flex items-center gap-4">
                  <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded-lg" />
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-between mt-6 text-lg font-bold">
            <span>Total Paid</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            Payment Method:{" "}
            {paymentMethod === "COD"
              ? "Cash on Delivery (COD)"
              : paymentMethod === "CARD"
              ? "Credit/Debit Card"
              : `UPI (${upiApp}${upiId ? ` - ${upiId}` : ""})`}
          </div>

          {currentStep === steps.length - 1 && (
            <div className="text-center mt-6">
              <button
                onClick={() => (window.location.href = "/")}
                className="bg-blue-600 text-white px-8 py-3 rounded-2xl hover:bg-blue-700 shadow-lg transition"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ================= CHECKOUT FORM =================
  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center md:text-left">Checkout</h1>
      <div className="flex flex-col md:flex-row gap-8">
        {/* Left: Form */}
        <div className="flex-1 space-y-6">
          {/* Items */}
          <div className="bg-white shadow-xl rounded-3xl p-6 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center border-b pb-4">
                <div className="flex items-center gap-4">
                  <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded-lg" />
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
            <div className="flex justify-between mt-4 text-lg font-bold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handlePlaceOrder} className="space-y-6">
            {/* Contact */}
            <div className="bg-white shadow-xl rounded-3xl p-6 space-y-4">
              <h2 className="text-xl font-semibold">Contact Details</h2>
              <div className="grid md:grid-cols-3 gap-4">
                <input type="text" placeholder="Full Name" required className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition" />
                <input type="email" placeholder="Email" required className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition" />
                <input type="tel" placeholder="Phone Number" required className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition" />
              </div>
            </div>

            {/* Shipping */}
            <div className="bg-white shadow-xl rounded-3xl p-6 space-y-4">
              <h2 className="text-xl font-semibold">Shipping Address</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <input type="text" placeholder="Address Line" required className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition md:col-span-2" />
                <input type="text" placeholder="City" required className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition" />
                <input type="text" placeholder="State" required className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition" />
                <input type="text" placeholder="Pincode" required className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition" />
              </div>
            </div>

            {/* Payment */}
            <div className="bg-white shadow-xl rounded-3xl p-6 space-y-4">
              <h2 className="text-xl font-semibold">Payment Method</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {/* COD */}
                <label className={`flex items-center gap-3 p-4 border rounded-2xl cursor-pointer transition ${
                  paymentMethod === "COD" ? "border-blue-600 bg-blue-50 shadow-lg" : "hover:border-gray-400"
                }`}>
                  <input type="radio" className="hidden" checked={paymentMethod === "COD"} onChange={() => setPaymentMethod("COD")} />
                  <FaMoneyBillWave className="text-xl text-green-500" />
                  <span>Cash on Delivery (COD)</span>
                </label>

                {/* Card */}
                <label className={`flex flex-col gap-3 p-4 border rounded-2xl cursor-pointer transition ${
                  paymentMethod === "CARD" ? "border-blue-600 bg-blue-50 shadow-lg" : "hover:border-gray-400"
                }`}>
                  <div className="flex items-center gap-3">
                    <input type="radio" className="hidden" checked={paymentMethod === "CARD"} onChange={() => setPaymentMethod("CARD")} />
                    <FaCreditCard className="text-xl text-blue-500" />
                    <span>Credit / Debit Card</span>
                  </div>
                  {paymentMethod === "CARD" && (
                    <div className="grid grid-cols-1 gap-3 mt-3">
                      <input type="text" placeholder="Card Number" maxLength={16} className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition" />
                      <div className="grid grid-cols-2 gap-3">
                        <input type="text" placeholder="MM/YY" maxLength={5} className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition" />
                        <input type="text" placeholder="CVV" maxLength={3} className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition" />
                      </div>
                      <input type="text" placeholder="Cardholder Name" className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition" />
                    </div>
                  )}
                </label>

                {/* UPI */}
                <label className={`flex flex-col gap-3 p-4 border rounded-2xl cursor-pointer transition ${
                  paymentMethod === "UPI" ? "border-blue-600 bg-blue-50 shadow-lg" : "hover:border-gray-400"
                }`}>
                  <div className="flex items-center gap-3">
                    <input type="radio" className="hidden" checked={paymentMethod === "UPI"} onChange={() => setPaymentMethod("UPI")} />
                    <span className="font-semibold">UPI</span>
                  </div>

                  {paymentMethod === "UPI" && (
                    <div className="space-y-3 mt-3">
                      <select
                        value={upiApp}
                        onChange={(e) => setUpiApp(e.target.value as any)}
                        className="border p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-500 transition"
                      >
                        <option value="GPay">Google Pay</option>
                        <option value="PhonePe">PhonePe</option>
                        <option value="Paytm">Paytm</option>
                        <option value="AmazonPay">Amazon Pay</option>
                        <option value="BHIM">BHIM</option>
                        <option value="Other">Other</option>
                      </select>

                      {(upiApp === "Other" || true) && (
                        <input
                          type="text"
                          placeholder="Enter UPI ID (e.g., yourname@upi)"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 transition w-full"
                        />
                      )}
                    </div>
                  )}
                </label>
              </div>
            </div>

            <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-3xl text-lg hover:bg-blue-700 shadow-lg transition">
              Place Order
            </button>
          </form>
        </div>

        {/* Right: Sticky Order Summary */}
        <div className="hidden md:block md:w-1/3 sticky top-20">
          <div className="bg-white shadow-xl rounded-3xl p-6 space-y-4">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center border-b pb-4">
                <p>{item.title} x {item.quantity}</p>
                <p>${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
            <div className="flex justify-between mt-4 text-lg font-bold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
