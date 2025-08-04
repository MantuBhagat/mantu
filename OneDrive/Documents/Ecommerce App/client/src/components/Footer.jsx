import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaCcVisa,
  FaCcMastercard,
  FaRupeeSign,
} from "react-icons/fa";
import { SiRazorpay, SiPaytm } from "react-icons/si";

const Footer = () => {
  return (
    <motion.footer
      className="bg-gray-900 text-gray-300 pt-10 pb-6 px-4 md:px-16"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-white">
                FAQ
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
            <a href="#" className="hover:text-white">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-white">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-white">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-white">
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* Payments */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            Payment Methods
          </h3>
          <div className="flex flex-wrap gap-4 text-3xl mt-2 text-gray-400">
            <FaCcVisa />
            <FaCcMastercard />
            <FaRupeeSign title="UPI" />
            <SiPaytm />
            <SiRazorpay />
          </div>
        </div>

        {/* Trust Badges */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            Why Shop With Us?
          </h3>
          <p className="text-sm text-gray-400 mb-2">✅ 100% Secure Payment</p>
          <p className="text-sm text-gray-400">✅ Trusted by 1L+ Customers</p>
        </div>
      </div>

      <hr className="border-gray-700 mb-4" />

      <p className="text-center text-sm text-gray-500">
        © {new Date().getFullYear()} YourBrand. All rights reserved.
      </p>
    </motion.footer>
  );
};

export default Footer;
