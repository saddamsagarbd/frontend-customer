import React, { useContext, useState } from "react";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingCart,
  Tag,
  Lock,
  ArrowLeft,
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/Header/Header";
import { CartContext } from "../context/CartContext";

export default function CartPage() {
  // 1. Consume Context
  const { cart, removeFromCart, decreaseQty, increaseQty, getCartTotal } =
    useContext(CartContext);

  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  // 2. Coupon Logic
  const applyCoupon = () => {
    if (couponCode.toUpperCase() === "SAVE10") {
      setAppliedCoupon({ code: "SAVE10", discount: 10 });
    } else if (couponCode) {
      alert("Invalid coupon code");
    }
  };

  // 3. Dynamic Calculations based on Context
  const subtotal = getCartTotal();
  const shipping = subtotal > 50 || cart.length === 0 ? 0 : 5.99;
  const discount = appliedCoupon
    ? (subtotal * appliedCoupon.discount) / 100
    : 0;
  const total = subtotal + shipping - discount;

  return (
    <div className="min-h-screen bg-gray-50 pb-12 text-black">
      <Header />

      <div className="text-center mb-8 mt-8">
        <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Check if Context Cart is empty */}
        {cart.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-8 md:p-16 text-center max-w-2xl mx-auto">
            <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="w-10 h-10 text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Your cart is empty
            </h2>
            <p className="text-gray-500 mb-8">
              Looks like you haven't added anything to your cart yet.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-black text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Cart Items */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                  <h2 className="text-lg font-bold text-gray-900">
                    Cart Items{" "}
                    <span className="text-gray-400 font-normal">
                      ({cart.length})
                    </span>
                  </h2>
                </div>

                <div className="divide-y divide-gray-100">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 md:p-6 flex flex-col sm:flex-row gap-4 md:gap-6"
                    >
                      {/* Product Image */}
                      <div className="w-full sm:w-32 h-32 flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-contain bg-gray-50 rounded-xl"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex-grow flex flex-col justify-between">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-xs font-medium text-green-600 uppercase tracking-wider mb-1">
                              {item.category}
                            </p>
                            <h3 className="text-base md:text-lg font-bold text-gray-900 line-clamp-1">
                              {item.name}
                            </h3>
                            {/* Display Rating if available */}
                            {item.rating && (
                              <p className="text-xs text-yellow-500">
                                ★ {item.rating}{" "}
                                <span className="text-gray-400">
                                  ({item.reviews} reviews)
                                </span>
                              </p>
                            )}
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="p-2 text-gray-400 cursor-pointer hover:text-red-500 hover:bg-red-50 rounded-full transition"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>

                        <div className="flex flex-wrap items-end justify-between gap-4 mt-4">
                          {/* Quantity Controls via Context */}
                          <div className="flex items-center bg-gray-50 rounded-lg p-1 border border-gray-200">
                            <button
                              onClick={() => decreaseQty(item.id)}
                              className="w-8 h-8 flex items-center cursor-pointer justify-center rounded-md hover:bg-white hover:shadow-sm transition text-gray-600"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-10 text-center font-bold text-gray-900">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => increaseQty(item.id)}
                              className="w-8 h-8 flex items-center cursor-pointer justify-center rounded-md hover:bg-white hover:shadow-sm transition text-gray-600"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="text-right">
                            <p className="text-xl font-black text-gray-900">
                              ${(item.price * item.qty).toFixed(2)}
                            </p>
                            <p className="text-sm text-gray-400">
                              ${item.price.toFixed(2)} / unit
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coupon Section */}
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Tag className="w-5 h-5 text-gray-900" />
                  <h3 className="font-bold text-gray-900">Promo Code</h3>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Enter code (Try SAVE10)"
                    className="flex-grow px-4 py-3 bg-gray-50 border text-black border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 transition"
                  />
                  <button
                    onClick={applyCoupon}
                    className="bg-(--color-primary) text-white px-8 py-3 rounded-xl font-bold hover:bg-gray-800 transition active:scale-95"
                  >
                    Apply
                  </button>
                </div>
                {appliedCoupon && (
                  <div className="mt-4 flex items-center text-green-600 bg-green-50 px-4 py-2 rounded-lg text-sm font-bold">
                    <span className="mr-2">✓</span>
                    Code {appliedCoupon.code} applied successfully!
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Order Summary */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-8">
                <h2 className="text-lg font-bold text-gray-900 mb-6">
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal</span>
                    <span className="font-bold text-gray-900">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Shipping</span>
                    <span className="font-bold text-gray-900">
                      {shipping === 0 ? (
                        <span className="text-green-600 uppercase text-xs">
                          Free
                        </span>
                      ) : (
                        `$${shipping.toFixed(2)}`
                      )}
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount (10%)</span>
                      <span className="font-bold">-${discount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="h-px bg-gray-100 my-4" />

                  <div className="flex justify-between items-center">
                    <span className="text-gray-900 font-bold">Total</span>
                    <div className="text-right">
                      <p className="text-2xl font-black text-gray-900">
                        ${total.toFixed(2)}
                      </p>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest">
                        Taxes included
                      </p>
                    </div>
                  </div>
                </div>

                {/* Free Shipping Progress Bar */}
                {subtotal < 50 && subtotal > 0 && (
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6">
                    <p className="text-sm text-blue-700 leading-relaxed">
                      Add{" "}
                      <span className="font-bold">
                        ${(50 - subtotal).toFixed(2)}
                      </span>{" "}
                      more to your cart for{" "}
                      <span className="font-bold">Free Shipping</span>!
                    </p>
                    <div className="w-full bg-blue-200 h-1.5 rounded-full mt-3 overflow-hidden">
                      <div
                        className="bg-blue-600 h-full transition-all duration-500"
                        style={{ width: `${(subtotal / 50) * 100}%` }}
                      />
                    </div>
                  </div>
                )}

                <Link
                  to="/checkout"
                  className="w-full bg-(--color-primary) text-white flex items-center justify-center py-4 rounded-xl font-bold text-lg hover:opacity-90 transition shadow-lg shadow-black/5 active:scale-[0.98] mb-4"
                >
                  Checkout Now
                </Link>

                <div className="flex items-center justify-center gap-2 text-xs text-gray-400 font-medium uppercase tracking-wider">
                  <Lock className="w-3 h-3" />
                  Secure SSL Checkout
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
