import type { Product } from "../types/Product";
import { useCart } from "../components/CartContext";
import { useWishlist } from "../components/WishlistContext"; // new
import { Link } from "react-router-dom";

interface Props {
  product: Product;
}

export const ProductCard = ({ product }: Props) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const wishlisted = isInWishlist(product.id); // check if product is in wishlist

  const handleAddToCart = () => {
    addToCart(product);
  };

  const handleWishlistToggle = () => {
    if (wishlisted) removeFromWishlist(product.id);
    else addToWishlist(product);
  };

  return (
    <div className="relative h-[500px] border rounded-lg shadow hover:shadow-lg transition transform hover:-translate-y-1 flex flex-col p-4 bg-white group">

      {/* Wishlist Heart */}
      <button
        onClick={handleWishlistToggle}
        className={`
          absolute top-2 right-2 text-2xl z-30 transition-transform duration-200 
          ${wishlisted ? "text-red-500 scale-125" : "text-gray-400 hover:text-red-500 hover:scale-110"}
        `}
        aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
      >
        {wishlisted ? "❤️" : "🤍"}
      </button>

      {/* Best Seller Badge */}
      {product.rating.rate >= 4.5 && (
        <span className="
          absolute -top-1 left-2 bg-red-400 text-white text-sm font-bold px-3 py-1 rounded-lg shadow-lg z-20 
          transform -rotate-10 transition-all duration-300 
          group-hover:scale-110 group-hover:-rotate-4
        ">
          Best Seller
        </span>
      )}

      {/* Product Image */}
      <img
        src={product.image}
        alt={product.title}
        className="h-48 object-contain mb-4 mx-auto relative z-10"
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
          onClick={handleAddToCart}
          className="bg-gray-200 text-gray-800 py-2 px-6 rounded hover:bg-gray-300 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};
