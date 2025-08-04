import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaCartPlus, FaInfoCircle } from "react-icons/fa";

// Sample product data (replace with API or props)
const trendingProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    image: "/images/headphones.jpg",
    price: "₹2,999",
  },
  {
    id: 2,
    name: "Smart Watch",
    image: "/images/smartwatch.jpg",
    price: "₹1,999",
  },
  {
    id: 3,
    name: "Gaming Mouse",
    image: "/images/mouse.jpg",
    price: "₹999",
  },
  {
    id: 4,
    name: "Portable Speaker",
    image: "/images/speaker.jpg",
    price: "₹1,499",
  },
  {
    id: 5,
    name: "Laptop Stand",
    image: "/images/laptopstand.jpg",
    price: "₹799",
  },
  {
    id: 6,
    name: "Bluetooth Keyboard",
    image: "/images/keyboard.jpg",
    price: "₹1,299",
  },
];

const TrendingProducts = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Hot Right Now 🔥
        </h2>
        <p className="text-gray-600">Most loved by our shoppers this week</p>
      </div>

      <motion.div
        className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.2 }}
      >
        {trendingProducts.map((product) => (
          <motion.div
            key={product.id}
            className="bg-white shadow-lg rounded-xl overflow-hidden border hover:shadow-xl transition-shadow"
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg text-gray-800">
                {product.name}
              </h3>
              <p className="text-gray-600 mb-3">{product.price}</p>
              <div className="flex gap-2">
                <button className="flex items-center gap-1 bg-black text-white px-3 py-1.5 rounded hover:bg-gray-800 transition text-sm">
                  <FaCartPlus />
                  Add to Cart
                </button>
                <Link
                  to={`/product/${product.id}`}
                  className="flex items-center gap-1 border border-gray-300 text-gray-800 px-3 py-1.5 rounded hover:bg-gray-100 transition text-sm"
                >
                  <FaInfoCircle />
                  View Details
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default TrendingProducts;
