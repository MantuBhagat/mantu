import React, { useState } from "react";
import { motion } from "framer-motion";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="flex flex-col md:flex-row h-screen w-full">
      {/* Left Side - Company Info */}
      <div className="md:w-1/2 bg-yellow-400 text-white flex flex-col justify-center items-center p-8">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >
          <h1 className="text-4xl font-bold">MockUp</h1>
          <p className="text-lg">
            Design. Build. Sell. Everything you need in one platform.
          </p>
          <ul className="list-disc list-inside mt-4 text-left max-w-xs mx-auto">
            <li>💡 Sell digital products</li>
            <li>🧠 Manage projects</li>
            <li>🔐 Secure dashboard</li>
          </ul>
        </motion.div>
      </div>

      {/* Right Side - Auth Form */}
      <div className="md:w-1/2 flex justify-center items-center bg-white dark:bg-gray-900 p-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <h2 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-white">
            {isLogin ? "Login to your account" : "Create a new account"}
          </h2>

          <form className="space-y-4">
            {!isLogin && (
              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-2 border rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white"
              />
            )}

            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-2 border rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 border rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white"
            />

            <button
              type="submit"
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 px-4 rounded-lg transition"
            >
              {isLogin ? "Login" : "Sign Up"}
            </button>
          </form>

          <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 text-center">
            {isLogin ? (
              <>
                Don’t have an account?{" "}
                <button
                  onClick={() => setIsLogin(false)}
                  className="text-yellow-600 hover:underline"
                >
                  Sign Up
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  onClick={() => setIsLogin(true)}
                  className="text-yellow-600 hover:underline"
                >
                  Login
                </button>
              </>
            )}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Auth;
