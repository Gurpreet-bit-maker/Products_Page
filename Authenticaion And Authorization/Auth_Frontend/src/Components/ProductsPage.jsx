import React from "react";
import products from "../productData.js";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function ProductsPage() {
  let navigate = useNavigate();
  let [loader, setLoader] = useState(false);

  setTimeout(() => {
    setLoader(true);
  }, 1500);
  console.log(products);

  const handleFilter = () => {
    console.log("Filter clicked");
  };

  return loader ? (
    <div className="min-h-screen bg-gradient-to-br from-gray-500 to-black p-6">
      <div className="flex justify-between">
        {/* logout btn */}
        <button
          onClick={() => navigate("/")}
          className="bg-gradient-to-r from-red-600 to-red-800 
             hover:from-red-700 hover:to-red-900
             text-white px-6 py-2 rounded-xl 
             shadow-lg hover:shadow-red-500/40 
             transition duration-300 transform hover:scale-105"
        >
          Logout
        </button>
        {/* filter btn */}
        <button
          onClick={handleFilter}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
        >
          Filter
        </button>
      </div>

      <h2 className="text-3xl font-bold text-center mb-8 text-white">
        Our Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white min-h-60 rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-52 object-cover"
            />

            <div className="p-4">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-gray-500 capitalize">
                {item.category}
              </p>

              <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                {item.description}
              </p>

              <div className="flex justify-between items-center mt-3">
                <span className="text-green-600 font-bold">₹{item.price}</span>
                <span className="text-yellow-500">⭐ {item.rating}</span>
              </div>

              <button
                className={`w-full mt-4 py-2 rounded-lg text-white font-medium ${
                  item.stock > 0
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
                disabled={item.stock === 0}
              >
                {item.stock > 0 ? "Add to Cart" : "Out of Stock"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  ) : (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}

export default ProductsPage;
