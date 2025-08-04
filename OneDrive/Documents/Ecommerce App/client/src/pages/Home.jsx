import React from "react";
import FeaturesSection from "../components/WhyChooseUs";
import ShopByCategories from "../components/ShopByCategories";
import TrendingProducts from "../components/TrendingProducts";
import FlashSale from "../components/FlashSale";
import CustomerTestimonials from "../components/CustomerTestomonial";
import NewsletterSignup from "../components/NewsletterSignup";

const Home = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8 bg-gray-100 p-6 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-6">
          Welcome to Our Ecommerce App
        </h1>
        <p className="text-gray-700 mb-6">
          Discover a wide range of products at unbeatable prices. Shop now and
          enjoy fast delivery, easy returns, and secure payments.
        </p>
      </div>
      <FeaturesSection />
      <ShopByCategories />
      <TrendingProducts />
      <FlashSale />
      <CustomerTestimonials />
      <NewsletterSignup />
    </div>
  );
};

export default Home;
