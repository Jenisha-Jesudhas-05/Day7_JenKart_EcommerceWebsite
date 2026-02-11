import { useEffect, useState } from "react";
import type { Product } from "../types/Product";
import axios from "axios";
import { ProductCard } from "../components/ProductCard";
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

  {error && <p className="text-center text-red-500 mb-6">{error}</p>}

  <div className="overflow-hidden relative">
    <div className="flex animate-slide space-x-4">
      {/* Duplicate products for smooth looping */}
      {[...featuredProducts, ...featuredProducts].map((product, index) => (
        <div
          key={index}
          className="flex-shrink-0 w-60 flex flex-col justify-between"
        >
          <ProductCard product={product} />
        </div>
      ))}
    </div>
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

      {/* Enhanced Trust Badges */}
<section className="bg-gradient-to-b from-gray-50 to-white py-16">
  <div className="max-w-6xl mx-auto px-6">
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold text-gray-800">
        Why Shop With Us?
      </h2>
      <p className="text-gray-500 mt-2">
        We ensure quality service and a seamless shopping experience
      </p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
      
      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-8 text-center transform hover:-translate-y-2">
        <div className="text-4xl mb-4">🚚</div>
        <h3 className="font-semibold text-lg">Fast Delivery</h3>
        <p className="text-gray-500 text-sm mt-2">
          Get your orders delivered quickly and safely.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-8 text-center transform hover:-translate-y-2">
        <div className="text-4xl mb-4">💳</div>
        <h3 className="font-semibold text-lg">Secure Payments</h3>
        <p className="text-gray-500 text-sm mt-2">
          100% secure transactions with trusted payment gateways.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-8 text-center transform hover:-translate-y-2">
        <div className="text-4xl mb-4">⭐</div>
        <h3 className="font-semibold text-lg">Top Rated</h3>
        <p className="text-gray-500 text-sm mt-2">
          Loved by thousands of satisfied customers.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-8 text-center transform hover:-translate-y-2">
        <div className="text-4xl mb-4">📞</div>
        <h3 className="font-semibold text-lg">24/7 Support</h3>
        <p className="text-gray-500 text-sm mt-2">
          Our team is always here to help you anytime.
        </p>
      </div>

    </div>
  </div>
</section>

    </div>
  );
};
