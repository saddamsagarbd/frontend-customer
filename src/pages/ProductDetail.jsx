import React, { useState, useContext } from "react";
import {
  Star,
  Heart,
  ShoppingCart,
  Truck,
  Shield,
  RefreshCw,
  ChevronRight,
  CheckCircle2,
  Minus,
  Plus,
  ArrowLeft,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Header from "../components/Header/Header";
import { CartContext } from "../context/CartContext";
import { products } from "../data";

export default function ProductDetailsPage() {
  const { slug } = useParams();
  const { addToCart } = useContext(CartContext);

  // 1. Find the dynamic product based on the URL slug
  const product = products.find((p) => p.slug === slug);

  // State for UI interactions
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  // Handle case where product is not found
  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
        <Link to="/" className="text-blue-600 flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Shop
        </Link>
      </div>
    );
  }

  // 2. Calculate Discount if originalPrice is higher
  const hasDiscount = product.originalPrice > product.price;
  const discountPercentage = hasDiscount
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;

  // 3. Add to Cart Handler
  const handleAddToCart = () => {
    // If your context only adds 1 at a time, we call it in a loop or
    // simply add the product (you might need to update context to handle quantity)
    addToCart({ ...product, qty: quantity });
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <Header />

      {/* Breadcrumbs */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center gap-2 text-sm text-gray-500">
        <Link to="/" className="hover:text-black">
          Home
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-400">{product.category}</span>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900 font-medium">{product.name}</span>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* LEFT: Product Image */}
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 flex items-center justify-center p-8">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
            />

            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="absolute top-6 right-6 p-3 bg-white rounded-full shadow-md hover:bg-gray-50 transition-all"
            >
              <Heart
                className={`w-6 h-6 ${isFavorite ? "fill-red-500 text-red-500" : "text-gray-300"}`}
              />
            </button>

            {hasDiscount && discountPercentage > 0 && (
              <span className="absolute top-6 left-6 bg-red-500 text-white px-3 py-1 rounded-lg text-sm font-bold">
                {discountPercentage}% OFF
              </span>
            )}
          </div>

          {/* RIGHT: Product Info */}
          <div className="flex flex-col">
            <div className="mb-8">
              <span className="text-sm font-bold text-green-600 uppercase tracking-widest px-3 py-1 bg-green-50 rounded-full w-fit mb-4 block">
                {product.category}
              </span>
              <h1 className="text-4xl font-black text-gray-900 mb-4">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-200"
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-sm font-bold">
                    {product.rating}
                  </span>
                </div>
                <span className="text-gray-400 text-sm">
                  ({product.reviews} Reviews)
                </span>
                <span className="text-green-600 flex items-center gap-1 text-sm font-bold">
                  <CheckCircle2 className="w-4 h-4" /> In Stock
                </span>
              </div>

              <div className="flex items-baseline gap-4">
                <span className="text-4xl font-black text-gray-900">
                  ${product.price.toFixed(2)}
                </span>
                {hasDiscount && (
                  <span className="text-xl text-gray-400 line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed mb-8">
              Fresh and high-quality {product.name} from our {product.category}{" "}
              section. Perfect for your daily needs, ensuring the best taste and
              nutrition.
            </p>

            {/* Quantity Selector */}
            <div className="mb-10">
              <h3 className="text-xs font-black uppercase text-gray-400 tracking-widest mb-4">
                Select Quantity
              </h3>
              <div className="flex items-center w-fit bg-gray-50 rounded-2xl border border-gray-200 p-1">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-12 h-12 flex items-center cursor-pointer justify-center rounded-xl hover:bg-white transition-all active:scale-90"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="w-12 text-center font-bold text-xl">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-12 h-12 flex cursor-pointer items-center justify-center rounded-xl hover:bg-white transition-all active:scale-90"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button
                onClick={handleAddToCart}
                className="flex-2 bg-(--color-primary) cursor-pointer hover:opacity-90 text-white font-bold py-5 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-3 active:scale-95"
              >
                <ShoppingCart className="w-6 h-6" />
                Add to Cart — ${(product.price * quantity).toFixed(2)}
              </button>
              <Link
                to="/checkout"
                className="flex-1 bg-(--color-primary) text-white font-bold py-5 rounded-2xl flex items-center justify-center transition-all hover:bg-(--color-primary-hover) active:scale-95"
              >
                Buy Now
              </Link>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                  <Truck className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-black uppercase">
                  Fast Delivery
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                  <Shield className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-black uppercase">
                  100% Organic
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-50 rounded-full flex items-center justify-center text-purple-600">
                  <RefreshCw className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-black uppercase">
                  Easy Returns
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
