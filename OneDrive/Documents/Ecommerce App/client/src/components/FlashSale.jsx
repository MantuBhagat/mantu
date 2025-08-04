import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaCartPlus, FaInfoCircle, FaClock } from "react-icons/fa";

// Sample products (replace with API)
const flashProducts = [
  {
    id: 101,
    name: "Noise Cancelling Earbuds",
    image: "/images/earbuds.jpg",
    price: "₹3,999",
    originalPrice: "₹7,999",
  },
  {
    id: 102,
    name: "Fitness Smart Band",
    image: "/images/fitnessband.jpg",
    price: "₹1,499",
    originalPrice: "₹4,499",
  },
  {
    id: 103,
    name: "4K LED Monitor",
    image: "/images/monitor.jpg",
    price: "₹9,999",
    originalPrice: "₹18,999",
  },
  {
    id: 104,
    name: "USB-C Charging Hub",
    image: "/images/hub.jpg",
    price: "₹599",
    originalPrice: "₹1,999",
  },
];

// Countdown timer hook
const useCountdown = (targetDate) => {
  const [timeLeft, setTimeLeft] = useState(targetDate - new Date().getTime());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(targetDate - new Date().getTime());
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const getTimeComponents = () => {
    const total = Math.max(timeLeft, 0);
    const hours = String(Math.floor((total / (1000 * 60 * 60)) % 24)).padStart(
      2,
      "0"
    );
    const minutes = String(Math.floor((total / (1000 * 60)) % 60)).padStart(
      2,
      "0"
    );
    const seconds = String(Math.floor((total / 1000) % 60)).padStart(2, "0");
    return { hours, minutes, seconds };
  };

  return getTimeComponents();
};

const FlashSale = () => {
  const futureTime = new Date().getTime() + 1000 * 60 * 60 * 2; // 2 hours from now
  const { hours, minutes, seconds } = useCountdown(futureTime);

  return (
    <section className="bg-yellow-50 py-12 px-4 md:px-16">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-yellow-800 mb-2">
          Flash Sale ⚡
        </h2>
        <p className="text-gray-700 mb-4">
          Up to 70% OFF on top categories — hurry, deals end soon!
        </p>
        <div className="flex justify-center items-center gap-2 text-xl text-red-600 font-semibold">
          <FaClock />
          <span>
            {hours}:{minutes}:{seconds} left
          </span>
        </div>
      </div>

      <motion.div
        className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.2 }}
      >
        {flashProducts.map((product) => (
          <motion.div
            key={product.id}
            className="bg-white border rounded-xl shadow-md hover:shadow-xl overflow-hidden transition"
            whileHover={{ scale: 1.04 }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800">
                {product.name}
              </h3>
              <div className="flex items-center gap-2 mt-1 mb-3">
                <span className="text-red-600 font-bold">{product.price}</span>
                <span className="text-gray-500 line-through text-sm">
                  {product.originalPrice}
                </span>
              </div>
              <div className="flex gap-2">
                <button className="flex items-center gap-1 bg-red-600 text-white px-3 py-1.5 rounded text-sm hover:bg-red-700 transition">
                  <FaCartPlus />
                  Add to Cart
                </button>
                <Link
                  to={`/product/${product.id}`}
                  className="flex items-center gap-1 border border-gray-300 px-3 py-1.5 rounded text-sm text-gray-700 hover:bg-gray-100"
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

export default FlashSale;
