import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import type { Product } from "../types/Product";
import { ProductCard } from "../components/ProductCard";

export const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [quantity, setQuantity] = useState(1);

  // Fetch product
  useEffect(() => {
    if (!id) return;
    axios.get<Product>(`https://fakestoreapi.com/products/${id}`)
      .then(res => {
        setProduct(res.data);

        // Fetch related products by category
        axios.get<Product[]>(`https://fakestoreapi.com/products/category/${encodeURIComponent(res.data.category)}?limit=4`)
          .then(r => setRelatedProducts(r.data.filter(p => p.id !== res.data.id)))
          .catch(err => console.error(err));
      })
      .catch(err => console.error(err));
  }, [id]);

  if (!product) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Product Image */}
        <img src={product.image} alt={product.title} className="h-96 w-full md:w-1/2 object-contain mx-auto" />

        {/* Product Info */}
        <div className="flex-1 flex flex-col space-y-4">
          <h1 className="text-3xl font-bold">{product.title}</h1>
          
          {/* Rating */}
          <div className="flex items-center space-x-2">
            <div className="flex text-yellow-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i}>
                  {i < Math.round(product.rating.rate) ? "★" : "☆"}
                </span>
              ))}
            </div>
            <span className="text-gray-500">({product.rating.count} reviews)</span>
          </div>

          <p className="text-gray-700">{product.description}</p>
          <p className="text-2xl font-semibold">${product.price}</p>

          {/* Quantity Selector */}
          <div className="flex items-center space-x-4">
            <span className="font-medium">Quantity:</span>
            <input
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-20 border rounded px-2 py-1 text-center"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <button className="bg-blue-600 text-white py-2 px-6 rounded hover:bg-blue-700 transition">
              Add to Cart
            </button>
            <button className="bg-gray-200 text-gray-800 py-2 px-6 rounded hover:bg-gray-300 transition">
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold mb-4">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      {/* Back to Products Link */}
      <div className="text-center mt-8">
        <Link to="/products" className="text-blue-600 hover:underline">
          ← Back to Products
        </Link>
      </div>
    </div>
  );
};
