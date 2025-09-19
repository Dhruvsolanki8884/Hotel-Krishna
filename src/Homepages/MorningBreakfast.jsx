import React, { useState, useEffect } from "react";

const items = [
  { name: "Bataka Pava", image: "/Images/BatakaPova.jpg" },
  { name: "Aalu Parotha", image: "/Images/Alluparotha.jpg" },
  { name: "Methi Na Thepla", image: "/Images/methithepla.jpeg" },
  { name: "Vanela Gathiya", image: "/Images/VanelaGathiya.jpg" },
  { name: "Bhajiya", image: "/Images/methinabhajiya.jpg" },
  { name: "Chips", image: "/Images/chips.jpg" },
];

const MorningBreakfast = () => {
  const [startIndex, setStartIndex] = useState(0);

  // every 3s shift startIndex by 1
  useEffect(() => {
    const interval = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % items.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // always show 3 cards but shift window by 1 each time
  const visibleItems = [
    items[startIndex],
    items[(startIndex + 1) % items.length],
    items[(startIndex + 2) % items.length],
  ];

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
          Morning Breakfast
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 transition-all duration-700 ease-in-out">
          {visibleItems.map((item, idx) => (
            <div
              key={idx}
              className="
                bg-white rounded-2xl shadow-xl hover:shadow-2xl 
                overflow-hidden transition-all duration-500 ease-in-out
              "
            >
              <div className="relative w-full h-72 md:h-80 overflow-hidden group">
                <img
                  src={item.image}
                  alt={item.name}
                  className="
                    w-full h-full object-cover
                    transform transition-transform duration-700 ease-in-out 
                    group-hover:scale-110 animate-zoom
                  "
                />
              </div>
              <div className="p-5 text-center">
                <p className="text-xl font-semibold text-gray-800">
                  {item.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MorningBreakfast;
