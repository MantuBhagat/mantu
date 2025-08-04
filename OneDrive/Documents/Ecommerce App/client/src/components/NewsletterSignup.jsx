import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope } from "react-icons/fa";

const NewsletterSignup = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim() === "") return;
    setSubmitted(true);
    // TODO: Send email to backend or Mailchimp API
    setTimeout(() => {
      setSubmitted(false);
      setEmail("");
    }, 3000);
  };

  return (
    <section className="bg-gradient-to-r from-yellow-100 to-yellow-50 py-12 px-4 md:px-16">
      <motion.div
        className="max-w-3xl mx-auto text-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
          Get ₹100 OFF your first order
        </h2>
        <p className="text-gray-600 mb-6">
          Subscribe to our newsletter for exclusive offers and updates.
        </p>

        <form
          onSubmit={handleSubscribe}
          className="flex flex-col sm:flex-row justify-center items-center gap-3"
        >
          <div className="relative w-full sm:w-2/3">
            <FaEnvelope className="absolute left-3 top-3.5 text-gray-400" />
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 text-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition"
          >
            {submitted ? "Subscribed 🎉" : "Subscribe"}
          </button>
        </form>
      </motion.div>
    </section>
  );
};

export default NewsletterSignup;
