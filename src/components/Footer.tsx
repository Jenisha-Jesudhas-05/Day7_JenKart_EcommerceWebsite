import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="w-full bg-gray-900 text-gray-200 py-8 mt-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* About / Logo */}
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">JenKart</h2>
          <p className="text-gray-400">
            Your one-stop shop for the best products at unbeatable prices.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-2">
          <h3 className="font-semibold text-white">Quick Links</h3>
          <ul className="space-y-1">
            <li>
              <Link to="/" className="hover:text-blue-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-blue-400 transition">
                Products
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-blue-400 transition">
                Cart
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact / Social */}
        <div className="space-y-2">
          <h3 className="font-semibold text-white">Contact Us</h3>
          <p>Email: jenkart@gmail.com</p>
          <p>Phone: +91 90800 90800</p>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="hover:text-blue-400 transition">
              Facebook
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              Twitter
            </a>
            <a href="#" className="hover:text-blue-400 transition">
              Instagram
            </a>
          </div>
        </div>

      </div>

      <div className="mt-8 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} JenKart. All rights reserved.
      </div>
    </footer>
  );
};
