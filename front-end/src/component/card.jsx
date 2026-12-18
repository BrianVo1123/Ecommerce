
import React from "react";

const Card = () => {
  const infos = [
    {
      id: 1,
      title: "Classic Milk Tea",
      description: "Rich black tea blended with creamy milk.",
      price: 4.99,
      category: "Best Seller",
      image: "https://images.unsplash.com/photo-1558857563-b371033873b8?w=600"
    },
    {
      id: 2,
      title: "Brown Sugar Boba",
      description: "Fresh milk with rich brown sugar and chewy pearls.",
      price: 5.99,
      category: "Popular",
      image: "https://images.unsplash.com/photo-1558857563-b371033873b8?w=600"
    },
    {
      id: 3,
      title: "Matcha Milk Tea",
      description: "Smooth Japanese matcha mixed with fresh milk.",
      price: 5.49,
      category: "New",
      image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600"
    },
    {
      id: 4,
      title: "Taro Milk Tea",
      description: "Sweet and creamy taro flavor with tapioca pearls.",
      price: 5.49,
      category: "Popular",
      image: "https://images.unsplash.com/photo-1558857563-b371033873b8?w=600"
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen px-6 py-12">

      {/* Menu Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900">
          Our Menu
        </h1>
        <p className="text-gray-500 mt-3">
          Discover your favorite drinks, freshly made just for you.
        </p>
      </div>

      {/* Menu Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {infos.map((info) => (
          <div
            key={info.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden 
            hover:shadow-xl hover:-translate-y-2 transition duration-300"
          >

            {/* Product Image */}
            <div className="relative">
              <img
                src={info.image}
                alt={info.title}
                className="w-full h-56 object-cover"
              />

              <span className="absolute top-4 left-4 bg-pink-500 
              text-white text-xs font-semibold px-3 py-1 rounded-full">
                {info.category}
              </span>
            </div>

            {/* Product Information */}
            <div className="p-5">

              <h2 className="text-xl font-bold text-gray-900">
                {info.title}
              </h2>

              <p className="text-gray-500 text-sm mt-2 min-h-10">
                {info.description}
              </p>

              {/* Price and Button */}
              <div className="flex items-center justify-between mt-5">

                <span className="text-xl font-bold text-pink-600">
                  ${info.price.toFixed(2)}
                </span>

                <button
                  className="bg-pink-600 hover:bg-pink-700 
                  text-white px-4 py-2 rounded-lg 
                  text-sm font-semibold transition"
                  onClick={() => console.log("Added:", info.title)}
                >
                  + Add
                </button>

              </div>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Card;
