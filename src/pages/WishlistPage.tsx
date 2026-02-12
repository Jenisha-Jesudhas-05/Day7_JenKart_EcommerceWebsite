import { useWishlist } from "../components/WishlistContext";
import { useCart } from "../components/CartContext";
import type { Product } from "../types/Product";

export const WishlistPage = () => {
  const { wishlist, removeFromWishlist } = useWishlist(); 
  const { addToCart } = useCart(); 

  const handleMoveToCart = (product: Product) => {
    addToCart(product); 
    removeFromWishlist(product.id); 
  };

  const handleRemove = (productId: number) => {
    removeFromWishlist(productId); 
  };

  if (wishlist.length === 0) {
    return (
      <p className="text-center mt-10 text-gray-500 text-lg">
        Your wishlist is empty 😢
      </p>
    );
  }

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {wishlist.map((product) => (
        <div
          key={product.id}
          className="border rounded-lg p-4 flex flex-col justify-between bg-white shadow hover:shadow-lg transition"
        >
          <img
            src={product.image}
            alt={product.title}
            className="h-48 object-contain mb-4 mx-auto"
          />
          <h2 className="font-semibold text-lg line-clamp-2 mb-2">{product.title}</h2>
          <p className="text-xl font-bold mb-4">${product.price}</p>
          <div className="flex flex-col gap-2 mt-auto">
            <button
              onClick={() => handleMoveToCart(product)}
              className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition"
            >
              Move to Cart
            </button>
            <button
              onClick={() => handleRemove(product.id)}
              className="bg-gray-200 text-gray-800 py-2 px-4 rounded hover:bg-gray-300 transition"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
