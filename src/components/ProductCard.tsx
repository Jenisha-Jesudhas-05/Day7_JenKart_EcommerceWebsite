import type { Product } from "../types/Product";
import { Link } from "react-router-dom";

interface Props {
  product: Product;
}

export const ProductCard = ({ product }: Props) => {
  return (
    <div className="border rounded-lg shadow hover:shadow-lg transition transform hover:-translate-y-1 flex flex-col p-4 bg-white">
      {/* Product Image */}
      <img
        src={product.image}
        alt={product.title}
        className="h-48 object-contain mb-4 mx-auto"
      />

      {/* Category Badge */}
      <span className="text-xs uppercase bg-gray-200 px-2 py-1 rounded-full mb-2 self-start">
        {product.category}
      </span>

      {/* Title */}
      <h2 className="font-semibold text-lg line-clamp-2">{product.title}</h2>

      {/* Rating */}
      <div className="flex items-center mt-1 mb-2 space-x-1 text-yellow-400">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i}>{i < Math.round(product.rating.rate) ? "★" : "☆"}</span>
        ))}
        <span className="text-gray-500 text-sm">({product.rating.count})</span>
      </div>

      {/* Price */}
      <p className="text-xl font-bold mb-4">${product.price}</p>

      {/* Action Buttons */}
      <div className="mt-auto flex flex-col gap-2">
        <Link
          to={`/products/${product.id}`}
          className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 text-center transition"
        >
          View
        </Link>
        <button
          className="bg-gray-200 text-gray-800 py-2 px-4 rounded hover:bg-gray-300 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};
