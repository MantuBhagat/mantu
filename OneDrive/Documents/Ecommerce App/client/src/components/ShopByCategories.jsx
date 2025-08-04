import React from "react";

const ShopByCategories = () => {
  const categories = [
    { id: 1, name: "Electronics", image: "/images/electronics.jpg" },
    { id: 2, name: "Clothing", image: "/images/clothing.jpg" },
    { id: 3, name: "Footwear", image: "/images/footwear.jpg" },
    { id: 4, name: "Home Appliances", image: "/images/home-appliances.jpg" },
    { id: 5, name: "Books", image: "/images/books.jpg" },
    { id: 6, name: "Beauty Products", image: "/images/beauty-products.jpg" },
  ];
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">Shop By Categories</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <div
            key={category.id}
            className="bg-white dark:bg-slate-600 p-6 rounded-lg shadow-lg"
          >
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-40 object-cover rounded-md mb-4"
            />
            <h3 className="text-xl font-semibold">{category.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ShopByCategories;
