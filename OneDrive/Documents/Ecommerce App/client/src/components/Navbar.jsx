import { useState } from "react";
import {
  FiMenu,
  FiX,
  FiShoppingCart,
  FiUser,
  FiSearch,
  FiSun,
  FiMoon,
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [query, setQuery] = useState("");

  // Dummy API search handler
  const handleSearch = (e) => {
    setQuery(e.target.value);
    // You can trigger an API call here
    console.log("Searching for:", e.target.value);
  };

  // Toggle theme (for demo, add actual dark theme setup if needed)
  const toggleTheme = () => {
    setDark(!dark);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <nav
      className={`sticky top-0 z-50 shadow-md ${
        dark ? "bg-gray-900 text-white" : "bg-white text-gray-900"
      } transition-all`}
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold">ShopKart</div>

        {/* Searchbar */}
        <div className="hidden md:flex items-center w-1/3 relative">
          <FiSearch className="absolute left-2 top-2.5 text-gray-500" />
          <input
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={handleSearch}
            className="pl-8 pr-3 py-1 w-full border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-600"
          />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <a href="/" className="hover:text-blue-500">
            Home
          </a>
          <a href="/shop" className="hover:text-blue-500">
            Shop
          </a>
          <a href="/about" className="hover:text-blue-500">
            About
          </a>
          <a href="/contact" className="hover:text-blue-500">
            Contact
          </a>
          <FiShoppingCart className="text-xl hover:text-blue-600 cursor-pointer" />
          <FiUser className="text-xl hover:text-blue-600 cursor-pointer" />
          <button onClick={toggleTheme} className="ml-2 text-xl">
            {dark ? <FiSun /> : <FiMoon />}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-3">
          <button onClick={toggleTheme}>{dark ? <FiSun /> : <FiMoon />}</button>
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Search + Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden px-4 pb-4 space-y-3"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="relative">
              <FiSearch className="absolute left-2 top-2.5 text-gray-500" />
              <input
                type="text"
                placeholder="Search..."
                value={query}
                onChange={handleSearch}
                className="pl-8 pr-3 py-1 w-full border border-gray-300 rounded-md dark:bg-gray-800 dark:text-white dark:border-gray-600"
              />
            </div>
            <a href="/" className="block hover:text-blue-500">
              Home
            </a>
            <a href="/shop" className="block hover:text-blue-500">
              Shop
            </a>
            <a href="/about" className="block hover:text-blue-500">
              About
            </a>
            <a href="/contact" className="block hover:text-blue-500">
              Contact
            </a>
            <div className="flex space-x-4 pt-2">
              <FiShoppingCart className="text-xl cursor-pointer hover:text-blue-600" />
              <FiUser className="text-xl cursor-pointer hover:text-blue-600" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
