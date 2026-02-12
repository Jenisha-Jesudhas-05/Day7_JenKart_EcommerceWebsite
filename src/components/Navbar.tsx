import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../components/CartContext";
import { useWishlist } from "../components/WishlistContext";
import { useAuth } from "../components/AuthContext";

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchInput, setSearchInput] = useState("");

  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const { user, logout } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block py-2 px-4 rounded transition ${
      isActive
        ? "text-blue-600 font-semibold bg-blue-50"
        : "text-gray-700 hover:text-blue-600 hover:bg-blue-50"
    }`;

  const showSearch = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchInput)}`);
      setSearchInput("");
      setMenuOpen(false);
    }
  };

  return (
    <nav
      className={`sticky top-0 z-50 backdrop-blur-md transition-all duration-300 ${
        scrolled ? "bg-white/70 shadow-md" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-3 md:py-4">
          <Link
            to="/"
            className={`font-extrabold text-blue-600 tracking-wide transition-all duration-300 ${
              scrolled ? "text-xl" : "text-2xl"
            }`}
          >
            JenKart
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>

            <NavLink to="/products" className={navLinkClass}>
              Products
            </NavLink>

            {showSearch && (
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="w-64 border rounded-full px-4 pr-10 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition shadow-sm"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 text-white rounded-full px-2.5 py-1 text-sm hover:bg-blue-700 shadow-md transition"
                >
                  🔍
                </button>
              </form>
            )}

            <NavLink to="/wishlist" className="relative">
              ❤️
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full animate-pulse">
                  {wishlistCount}
                </span>
              )}
            </NavLink>

            <NavLink to="/cart" className="relative">
              🛒
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full animate-pulse">
                  {cartCount}
                </span>
              )}
            </NavLink>

            {/* ✅ Simple Login / Logout AFTER Cart */}
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-gray-700 font-medium">
                  👋 {user.name}
                </span>
                <button
                  onClick={logout}
                  className="text-red-500 hover:text-red-600 font-medium transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <NavLink to="/login" className={navLinkClass}>
                Login
              </NavLink>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-300 overflow-hidden ${
            menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col space-y-3 pb-4">
            <NavLink to="/" className={navLinkClass} onClick={() => setMenuOpen(false)}>
              Home
            </NavLink>

            <NavLink to="/products" className={navLinkClass} onClick={() => setMenuOpen(false)}>
              Products
            </NavLink>

            <NavLink to="/wishlist" className={navLinkClass} onClick={() => setMenuOpen(false)}>
              ❤️ ({wishlistCount})
            </NavLink>

            <NavLink to="/cart" className={navLinkClass} onClick={() => setMenuOpen(false)}>
              🛒 ({cartCount})
            </NavLink>

            {/* Mobile Login / Logout */}
            {user ? (
              <button
                onClick={() => {
                  logout();
                  setMenuOpen(false);
                }}
                className="block py-2 px-4 text-left text-red-500 font-medium"
              >
                Logout
              </button>
            ) : (
              <NavLink
                to="/login"
                className={navLinkClass}
                onClick={() => setMenuOpen(false)}
              >
                Login
              </NavLink>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
