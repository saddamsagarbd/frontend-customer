import React, { useState } from "react";
import { ShoppingCart, Heart, Star, Filter, Search, X } from "lucide-react";
import Header from "../components/Header/Header";
import { useNavigate } from "react-router-dom";
import CategorySlider from "../components/CategorySlider";
import { products } from "../data";
import ProductCard from "../components/ProductCard";
// export const products = [
//   {
//     id: 1,
//     name: "Wireless Headphones",
//     category: "electronics",
//     price: 149.99,
//     rating: 4.5,
//     reviews: 234,
//     image:
//       "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
//     tag: "Best Seller",
//   },
//   {
//     id: 2,
//     name: "Smart Watch Pro",
//     category: "electronics",
//     price: 299.99,
//     rating: 4.8,
//     reviews: 567,
//     image:
//       "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
//     tag: "New",
//   },
//   {
//     id: 3,
//     name: "Leather Backpack",
//     category: "accessories",
//     price: 89.99,
//     rating: 4.3,
//     reviews: 189,
//     image:
//       "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
//   },
//   {
//     id: 4,
//     name: "Running Shoes",
//     category: "footwear",
//     price: 129.99,
//     rating: 4.6,
//     reviews: 432,
//     image:
//       "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
//     tag: "Sale",
//   },
//   {
//     id: 5,
//     name: "Sunglasses Classic",
//     category: "accessories",
//     price: 79.99,
//     rating: 4.4,
//     reviews: 156,
//     image:
//       "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
//   },
//   {
//     id: 6,
//     name: "Portable Speaker",
//     category: "electronics",
//     price: 59.99,
//     rating: 4.2,
//     reviews: 298,
//     image:
//       "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
//     tag: "Best Seller",
//   },
//   {
//     id: 7,
//     name: "Denim Jacket",
//     category: "clothing",
//     price: 119.99,
//     rating: 4.7,
//     reviews: 203,
//     image:
//       "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
//   },
//   {
//     id: 8,
//     name: "Canvas Sneakers",
//     category: "footwear",
//     price: 69.99,
//     rating: 4.5,
//     reviews: 345,
//     image:
//       "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=400&fit=crop",
//     tag: "New",
//   },
// ];

const ProductListPage = () => {
  const route = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [favorites, setFavorites] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const resetFilters = () => {
    setSelectedCategory("all");
    setPriceRange("all");
    setSortBy("featured");
    setSearchQuery("");
  };
  // const products = [
  //   {
  //     id: 1,
  //     name: "Wireless Headphones",
  //     category: "electronics",
  //     price: 149.99,
  //     rating: 4.5,
  //     reviews: 234,
  //     image:
  //       "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
  //     tag: "Best Seller",
  //   },
  //   {
  //     id: 2,
  //     name: "Smart Watch Pro",
  //     category: "electronics",
  //     price: 299.99,
  //     rating: 4.8,
  //     reviews: 567,
  //     image:
  //       "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
  //     tag: "New",
  //   },
  //   {
  //     id: 3,
  //     name: "Leather Backpack",
  //     category: "accessories",
  //     price: 89.99,
  //     rating: 4.3,
  //     reviews: 189,
  //     image:
  //       "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
  //   },
  //   {
  //     id: 4,
  //     name: "Running Shoes",
  //     category: "footwear",
  //     price: 129.99,
  //     rating: 4.6,
  //     reviews: 432,
  //     image:
  //       "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
  //     tag: "Sale",
  //   },
  //   {
  //     id: 5,
  //     name: "Sunglasses Classic",
  //     category: "accessories",
  //     price: 79.99,
  //     rating: 4.4,
  //     reviews: 156,
  //     image:
  //       "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
  //   },
  //   {
  //     id: 6,
  //     name: "Portable Speaker",
  //     category: "electronics",
  //     price: 59.99,
  //     rating: 4.2,
  //     reviews: 298,
  //     image:
  //       "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
  //     tag: "Best Seller",
  //   },
  //   {
  //     id: 7,
  //     name: "Denim Jacket",
  //     category: "clothing",
  //     price: 119.99,
  //     rating: 4.7,
  //     reviews: 203,
  //     image:
  //       "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
  //   },
  //   {
  //     id: 8,
  //     name: "Canvas Sneakers",
  //     category: "footwear",
  //     price: 69.99,
  //     rating: 4.5,
  //     reviews: 345,
  //     image:
  //       "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=400&fit=crop",
  //     tag: "New",
  //   },
  // ];

  const categories = [
    { id: "all", label: "All Products", count: products.length },
    {
      id: "Vegetables",
      label: "Vegetables",
      count: products.filter((p) => p.category === "Vegetables").length,
    },
    {
      id: "Fruits",
      label: "Fruits",
      count: products.filter((p) => p.category === "Fruits").length,
    },
    {
      id: "Fish & Meat",
      label: "Fish & Meat",
      count: products.filter((p) => p.category === "Fish & Meat").length,
    },
    {
      id: "Baby Care",
      label: "Baby Care",
      count: products.filter((p) => p.category === "Baby Care").length,
    },
  ];

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id],
    );
  };

  const addToCart = (id) => {
    setCartItems((prev) => [...prev, id]);
    route("/cart");
    setTimeout(() => {
      setCartItems((prev) => prev.filter((item) => item !== id));
    }, 2000);
  };

  const filterProducts = () => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;
      const matchesPrice =
        priceRange === "all" ||
        (priceRange === "under50" && product.price < 50) ||
        (priceRange === "50to100" &&
          product.price >= 50 &&
          product.price <= 100) ||
        (priceRange === "over100" && product.price > 100);
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesCategory && matchesPrice && matchesSearch;
    });
  };

  const sortProducts = (products) => {
    const sorted = [...products];
    if (sortBy === "price-low") return sorted.sort((a, b) => a.price - b.price);
    if (sortBy === "price-high")
      return sorted.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") return sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  };

  const filteredProducts = sortProducts(filterProducts());

  const handleQuickView = (product) => {
    console.log("Quick view:", product);
    // Add your quick view modal logic here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <Header />
      <CategorySlider />
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filter Bar */}
        <div className="bg-white rounded-2xl shadow-md p-4 sm:p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-stretch">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute cursor-pointer left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-primary)]" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border text-black border-slate-200
                   focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]
                   focus:border-transparent transition"
              />
            </div>

            {/* Mobile Filter Button */}
            <button
              onClick={() => setShowFilters((prev) => !prev)}
              className="lg:hidden cursor-pointer flex items-center justify-center gap-2
                 px-5 py-3 rounded-xl font-medium
                 bg-[var(--color-primary)] text-white
                 hover:opacity-90 transition"
            >
              <Filter className="w-5 h-5" />
              Filters
            </button>

            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full lg:w-56 px-4 py-3 rounded-xl
               border border-slate-200 bg-white text-black
               focus:outline-none focus:ring-2
               focus:ring-[var(--color-primary)]
               focus:border-[var(--color-primary)]
               cursor-pointer transition"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside
            className={`${
              showFilters ? "block" : "hidden"
            } md:block w-full md:w-64 flex-shrink-0`}
          >
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-lg text-slate-800">
                  Filters
                </h3>
                <X
                  className="w-5 h-5 text-red-500 cursor-pointer "
                  onClick={() => resetFilters()}
                />
              </div>

              <div className="mb-6">
                <h4 className="font-medium text-sm text-slate-600 mb-3">
                  Categories
                </h4>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full cursor-pointer text-left px-4 py-2 rounded-lg transition-all ${
                        selectedCategory === cat.id
                          ? "bg-(--color-primary) text-white shadow-md"
                          : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span>{cat.label}</span>
                        <span
                          className={`text-xs ${
                            selectedCategory === cat.id
                              ? "text-indigo-200"
                              : "text-slate-400"
                          }`}
                        >
                          {cat.count}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium text-sm text-slate-600 mb-3">
                  Price Range
                </h4>
                <div className="space-y-2">
                  {[
                    { id: "all", label: "All Prices" },
                    { id: "under50", label: "Under $50" },
                    { id: "50to100", label: "$50 - $100" },
                    { id: "over100", label: "Over $100" },
                  ].map((range) => (
                    <button
                      key={range.id}
                      onClick={() => setPriceRange(range.id)}
                      className={`w-full cursor-pointer text-left px-4 py-2 rounded-lg transition-all ${
                        priceRange === range.id
                          ? "bg-(--color-primary) text-white shadow-md"
                          : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-800">
                {filteredProducts.length} Products
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-slate-500 text-lg">
                  No products found matching your criteria.
                </p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default ProductListPage;
