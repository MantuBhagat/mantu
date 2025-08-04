import React from "react";

const WhyChooseUs = () => {
  const features = [
    {
      title: "Fast & Free Delivery",
      description: "Get your products delivered quickly and at no extra cost.",
    },
    {
      title: "Easy Returns",
      description: "Hassle-free 7-day return policy.",
    },
    {
      title: "Secure Payments",
      description: "Multiple payment options with encryption.",
    },
    {
      title: "24/7 Customer Support",
      description: "We're here to help you anytime, anywhere.",
    },
  ];
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">Why Shop With Us?</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white dark:bg-slate-600 p-6 rounded-lg shadow-lg"
          >
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-700 dark:text-gray-300">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
