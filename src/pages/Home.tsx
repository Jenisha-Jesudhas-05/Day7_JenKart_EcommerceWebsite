import { useEffect, useState } from "react";
import type { Product } from "../types/Product";
import axios from "axios";
import { ProductCard } from "../components/ProductCard";
import { Carousel } from "../components/Carousel";
import { Link } from "react-router-dom";

export const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get<Product[]>(
          "https://fakestoreapi.com/products?limit=4",
          { signal: controller.signal }
        );
        setFeaturedProducts(res.data);
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError("Failed to load featured products");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, []);

  const categories = [
    { name: "electronics", icon: "💻" },
    { name: "jewelery", icon: "💍" },
    { name: "men's clothing", icon: "👔" },
    { name: "women's clothing", icon: "👗" },
  ];

  return (
    <div className="space-y-20">
      {/* Hero */}
      {/* <Carousel /> */}

      {/* Welcome / CTA */}
      <section className="text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          Shop Smarter. Live Better.
        </h1>
        <p className="mt-4 text-gray-600 text-lg md:text-xl">
          Premium products, curated collections, and exclusive discounts — all in one place.
        </p>
        <Link
          to="/products"
          className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-xl shadow-lg transition-transform hover:scale-105"
        >
          Explore Products
        </Link>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center">
          Featured Products
        </h2>

        {error && (
          <p className="text-center text-red-500 mb-6">{error}</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse bg-gray-200 h-72 rounded-lg"
                />
              ))
            : featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center">
          Shop by Category
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              className="group bg-white border rounded-xl p-6 text-center transition hover:shadow-xl hover:-translate-y-1"
            >
              <div className="text-4xl mb-3">{cat.icon}</div>
              <p className="font-semibold capitalize group-hover:text-blue-600">
                {cat.name}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-3xl font-bold">🚚</p>
            <p className="font-medium mt-2">Fast Delivery</p>
          </div>
          <div>
            <p className="text-3xl font-bold">💳</p>
            <p className="font-medium mt-2">Secure Payments</p>
          </div>
          <div>
            <p className="text-3xl font-bold">⭐</p>
            <p className="font-medium mt-2">Top Rated</p>
          </div>
          <div>
            <p className="text-3xl font-bold">📞</p>
            <p className="font-medium mt-2">24/7 Support</p>
          </div>
        </div>
      </section>
    </div>
  );
};
