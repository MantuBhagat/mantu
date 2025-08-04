import React from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

// Sample testimonials (can be fetched from backend later)
const testimonials = [
  {
    id: 1,
    name: "Pooja",
    city: "Delhi",
    review: "The quality is amazing and the delivery was super quick!",
    rating: 5,
  },
  {
    id: 2,
    name: "Rahul",
    city: "Mumbai",
    review: "Great value for money. I’ll definitely shop again!",
    rating: 4,
  },
  {
    id: 3,
    name: "Sneha",
    city: "Bangalore",
    review: "Customer support was so helpful and friendly.",
    rating: 5,
  },
  {
    id: 4,
    name: "Amit",
    city: "Chennai",
    review: "Loved the packaging. Feels premium!",
    rating: 4,
  },
];

const CustomerTestimonials = () => {
  return (
    <section className="bg-gray-50 py-12 px-4 md:px-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800">
          What Our Happy Customers Say
        </h2>
      </div>

      <motion.div
        className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.2 }}
      >
        {testimonials.map(({ id, name, city, review, rating }) => (
          <motion.div
            key={id}
            className="bg-white border rounded-xl p-5 shadow-sm hover:shadow-md transition"
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex mb-2 text-yellow-500">
              {Array.from({ length: rating }, (_, index) => (
                <FaStar key={index} />
              ))}
            </div>
            <p className="text-gray-700 mb-4">“{review}”</p>
            <div className="text-sm text-gray-600 font-medium">
              – {name}, {city}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default CustomerTestimonials;
