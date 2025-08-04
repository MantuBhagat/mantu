import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const NotFound = () => {
  return (
    <motion.section
      className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 text-center px-4"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.h1
        className="text-7xl font-extrabold text-yellow-500 mb-2"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        404
      </motion.h1>

      <motion.h2
        className="text-2xl md:text-3xl font-semibold text-gray-800 dark:text-white mb-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Oh No! Page Not Found
      </motion.h2>

      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Even the monkey is crying because the page doesn’t exist.
      </p>

      <Link
        to="/"
        className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2.5 rounded-full font-medium shadow-md transition"
      >
        Go to Homepage
      </Link>
    </motion.section>
  );
};

export default NotFound;
