import React, { useState, useEffect } from "react";

const slides = [
  {
    image: "/Images/krishna1.jpg",
    alt: "Welcome to Hotel Krishna",
  },
  {
    image: "/Images/krishnaphoto2.jpg",
    alt: "A Perfect Blend of Tradition and Modernity",
  },
  {
    image: "/Images/krishnaphoto3.jpg",
    alt: "",
  },
];

const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
    }, 3000); // 3 seconds

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div
      className="
        relative 
        h-[60vh] md:h-[80vh] /* responsive height */
        w-full
        bg-gray-200 text-white 
        overflow-hidden
      "
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slide Content */}
      <div className="w-full h-full flex justify-center items-center">
        <img
          src={slides[currentSlide].image}
          alt={slides[currentSlide].alt}
          className="
            w-full 
            h-full 
            object-cover   /* ensures full cover mobile+desktop */
            rounded-none md:rounded-xl
            transition-transform duration-700 ease-in-out
            hover:scale-105
          "
        />
      </div>

      {/* Navigation dots */}
      <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 md:w-4 md:h-4 rounded-full transition-colors duration-300 ${
              currentSlide === index ? "bg-white" : "bg-gray-500"
            }`}
            onClick={() => setCurrentSlide(index)}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default Slider;
