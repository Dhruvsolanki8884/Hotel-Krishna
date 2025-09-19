// import React from "react";
// import photo from "./../../public/Images/gujaratithali.jpg";
// import photo2 from "./../../public/Images/panir.jpg";
// import photo3 from "./../../public/Images/chinese.jpg";

// const specialties = [
//   {
//     title: "Gujarati",
//     description:
//       "Our Gujarati Thali is a wholesome, traditional feast designed to offer you the real taste of Gujarat. It features four varieties of seasonal shaak (vegetable curries) prepared with authentic spices, accompanied by soft rotli and rustic rotla served in unlimited portions so you can enjoy to your heart’s content. The platter also includes a rich assortment of eight kinds of fresh salads, each bringing its own texture and flavour, along with cool, refreshing chaas (buttermilk) available without limit.",
//     image: photo,
//     //   "https://i.pinimg.com/736x/90/a8/2b/90a82bf9647964b8fe40a6ef4114d73b.jpg",
//   },
//   {
//     title: "Punjabi",
//     description:
//       "Our Punjabi selection celebrates the bold and hearty flavours of northern India. Each thali showcases a generous spread of rich and creamy gravies like paneer butter masala, dal makhani, and chole, along with seasonal sabji (vegetable preparations) cooked in authentic Punjabi style. Freshly made parathas and rotis come in unlimited servings, ensuring every bite is warm and satisfying. We use only farm-fresh vegetables,",
//     image: photo2,
//     //   "https://i.pinimg.com/1200x/77/32/2f/77322f963a2876b7580127c8fa16082f.jpg",
//   },
//   {
//     title: "Chinese",
//     description:
//       "Our Chinese menu brings you a vibrant mix of flavours and textures inspired by authentic Asian street food and home-style cooking. It features freshly tossed noodles, crisp stir-fried vegetables, and classic favourites like veg Manchurian and Schezwan fried rice, all cooked to order for maximum freshness. Every dish is prepared with a careful balance of sauces and spices, ensuring the perfect blend of sweet, sour, spicy, and savoury tastes",
//     image:
//       "https://i.pinimg.com/1200x/9d/36/94/9d36941d70e37816fcef5d249487d1a0.jpg",
//   },
// ];

// const Specialties = () => {
//   return (
//     <section className="py-12 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-6">
//         {/* Heading */}
//         <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
//           Our Specialties
//         </h2>

//         {/* Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {specialties.map((item, index) => (
//             <div
//               key={index}
//               className="
//                 bg-white
//                 rounded-2xl
//                 shadow-md
//                 hover:shadow-xl
//                 transition
//                 duration-300
//                 ease-in-out
//                 overflow-hidden
//                 cursor-pointer
//               "
//             >
//               <img
//                 src={item.image}
//                 alt={item.title}
//                 className="w-full h-56 object-cover"
//               />
//               <div className="p-5">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-2">
//                   {item.title}
//                 </h3>
//                 <p className="text-gray-600 text-sm">{item.description}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Specialties;

import React from "react";
import photo from "./../../public/Images/gujaratithali.jpg";
import photo2 from "./../../public/Images/panir.jpg";
import photo3 from "./../../public/Images/chinese.jpg";

const specialties = [
  {
    title: "Gujarati",
    description:
      "Our Gujarati Thali is a wholesome, traditional feast designed to offer you the real taste of Gujarat. It features four varieties of seasonal shaak (vegetable curries) prepared with authentic spices, accompanied by soft rotli and rustic rotla served in unlimited portions so you can enjoy to your heart’s content. The platter also includes a rich assortment of eight kinds of fresh salads, each bringing its own texture and flavour, along with cool, refreshing chaas (buttermilk) available without limit.",
    image: photo,
  },
  {
    title: "Punjabi",
    description:
      "Our Punjabi selection celebrates the bold and hearty flavours of northern India. Each thali showcases a generous spread of rich and creamy gravies like paneer butter masala, dal makhani, and chole, along with seasonal sabji (vegetable preparations) cooked in authentic Punjabi style. Freshly made parathas and rotis come in unlimited servings, ensuring every bite is warm and satisfying. We use only farm-fresh vegetables.",
    image: photo2,
  },
  {
    title: "Chinese",
    description:
      "Our Chinese menu brings you a vibrant mix of flavours and textures inspired by authentic Asian street food and home-style cooking. It features freshly tossed noodles, crisp stir-fried vegetables, and classic favourites like veg Manchurian and Schezwan fried rice, all cooked to order for maximum freshness. Every dish is prepared with a careful balance of sauces and spices, ensuring the perfect blend of sweet, sour, spicy, and savoury tastes.",
    // image: photo3,
    image:
      "https://i.pinimg.com/1200x/9d/36/94/9d36941d70e37816fcef5d249487d1a0.jpg",
  },
];

const Specialties = () => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-10">
          Our Specialties
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {specialties.map((item, index) => (
            <div
              key={index}
              className="
                bg-white 
                rounded-2xl 
                shadow-md 
                hover:shadow-xl 
                transition 
                duration-300 
                ease-in-out 
                overflow-hidden
                cursor-pointer
              "
            >
              {/* Image wrapper with zoom animation */}
              <div className="relative w-full h-64 overflow-hidden group">
                <img
                  src={item.image}
                  alt={item.title}
                  className="
                    w-full h-full object-cover 
                    transform scale-100 
                    animate-zoom
                  "
                />
              </div>

              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Custom CSS for auto zoom animation */}
      <style jsx>{`
        @keyframes zoomInOut {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
          100% {
            transform: scale(1);
          }
        }
        .animate-zoom {
          animation: zoomInOut 8s ease-in-out infinite; /* slow auto zoom */
        }
      `}</style>
    </section>
  );
};

export default Specialties;
