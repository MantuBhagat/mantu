import React, { useState, useEffect } from "react";

// Dummy product data
const products = [
  {
    id: 1,
    name: "Wireless Earbuds",
    category: "Electronics",
    price: 999,
    rating: 4.2,
  },
  {
    id: 2,
    name: "Men's T-shirt",
    category: "Clothing",
    price: 499,
    rating: 4.0,
  },
  {
    id: 3,
    name: "Smartphone",
    category: "Electronics",
    price: 19999,
    rating: 4.8,
  },
  { id: 4, name: "Shoes", category: "Footwear", price: 1499, rating: 4.3 },
  {
    id: 5,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 1299,
    rating: 4.6,
  },
];

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);

  useEffect(() => {
    // Load search history from localStorage
    const stored = JSON.parse(localStorage.getItem("search-history")) || [];
    setSearchHistory(stored);
  }, []);

  useEffect(() => {
    let result = products;

    // Apply query filter
    if (query.trim()) {
      result = result.filter((item) =>
        item.name.toLowerCase().includes(query.toLowerCase())
      );
    }

    // Apply filter dropdown
    if (filter !== "All") {
      result = result.filter(
        (item) => item.category.toLowerCase() === filter.toLowerCase()
      );
    }

    setFilteredProducts(result);
  }, [query, filter]);

  const handleSearch = (term) => {
    setQuery(term);
    if (term && !searchHistory.includes(term)) {
      const updatedHistory = [term, ...searchHistory.slice(0, 4)];
      setSearchHistory(updatedHistory);
      localStorage.setItem("search-history", JSON.stringify(updatedHistory));
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto mt-24">
      <div className="flex gap-2 items-center mb-4">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch(query)}
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border border-gray-300 px-3 py-2 rounded-lg text-gray-600"
        >
          <option value="All">All</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Footwear">Footwear</option>
        </select>
      </div>

      {/* Search History */}
      {query.length === 0 && searchHistory.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm text-gray-500 mb-2">Recent Searches:</h4>
          <div className="flex flex-wrap gap-2">
            {searchHistory.map((item, index) => (
              <button
                key={index}
                className="bg-gray-200 text-sm px-3 py-1 rounded-full hover:bg-gray-300"
                onClick={() => handleSearch(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Filtered Results */}
      <div className="space-y-4 mt-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div
              key={product.id}
              className="border p-4 rounded-lg shadow-sm hover:shadow-md transition"
            >
              <h3 className="font-bold text-lg">{product.name}</h3>
              <p className="text-sm text-gray-500">
                Category: {product.category}
              </p>
              <p className="text-sm text-gray-500">Price: ₹{product.price}</p>
              <p className="text-sm text-yellow-500">⭐ {product.rating}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No products found.</p>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
