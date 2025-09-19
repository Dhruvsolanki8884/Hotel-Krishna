import React, { useState } from "react";

const HotelRating = () => {
  // Custom Star component using SVG
  const StarIcon = ({
    filled,
    className,
    onClick,
    onMouseEnter,
    onMouseLeave,
  }) => (
    <svg
      className={className}
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{ cursor: "pointer" }}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
      />
    </svg>
  );

  // State for ratings
  const [ratings, setRatings] = useState({
    foodTaste: 4.6,
    service: 4.4,
    ambience: 4.5,
  });

  // State for hover effects
  const [hoverRatings, setHoverRatings] = useState({
    foodTaste: 0,
    service: 0,
    ambience: 0,
  });

  // State for user ratings (what user has actually rated)
  const [userRatings, setUserRatings] = useState({
    foodTaste: 0,
    service: 0,
    ambience: 0,
  });

  // Calculate overall rating
  const calculateOverallRating = () => {
    const total = ratings.foodTaste + ratings.service + ratings.ambience;
    return (total / 3).toFixed(1);
  };

  // Handle star click
  const handleStarClick = (category, starIndex) => {
    const newRating = starIndex + 1;

    // Update user rating
    setUserRatings((prev) => ({
      ...prev,
      [category]: newRating,
    }));

    // Update actual rating (simulate real-time update)
    setRatings((prev) => ({
      ...prev,
      [category]: newRating,
    }));
  };

  // Handle star hover
  const handleStarHover = (category, starIndex) => {
    setHoverRatings((prev) => ({
      ...prev,
      [category]: starIndex + 1,
    }));
  };

  // Handle mouse leave
  const handleMouseLeave = (category) => {
    setHoverRatings((prev) => ({
      ...prev,
      [category]: 0,
    }));
  };

  // Reset rating
  const resetRating = (category) => {
    setUserRatings((prev) => ({
      ...prev,
      [category]: 0,
    }));
    // Reset to original rating or 0
    const originalRatings = { foodTaste: 4.6, service: 4.4, ambience: 4.5 };
    setRatings((prev) => ({
      ...prev,
      [category]: originalRatings[category],
    }));
  };

  const renderInteractiveStars = (category, rating, maxStars = 5) => {
    const displayRating = hoverRatings[category] || rating;

    return (
      <div className="flex items-center gap-1">
        {[...Array(maxStars)].map((_, index) => (
          <StarIcon
            key={index}
            filled={index < displayRating}
            className={`w-6 h-6 transition-colors duration-200 ${
              index < displayRating
                ? "text-yellow-400 hover:text-yellow-500"
                : "text-gray-200 hover:text-yellow-300"
            }`}
            onClick={() => handleStarClick(category, index)}
            onMouseEnter={() => handleStarHover(category, index)}
            onMouseLeave={() => handleMouseLeave(category)}
          />
        ))}
      </div>
    );
  };

  const renderReadOnlyStars = (rating, maxStars = 5) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    return (
      <div className="flex items-center gap-1">
        {[...Array(maxStars)].map((_, index) => (
          <StarIcon
            key={index}
            filled={index < fullStars || (index === fullStars && hasHalfStar)}
            className={`w-6 h-6 ${
              index < fullStars || (index === fullStars && hasHalfStar)
                ? "text-yellow-400"
                : "text-gray-200"
            }`}
          />
        ))}
      </div>
    );
  };

  const ratingsData = [
    { category: "Food Taste", key: "foodTaste", rating: ratings.foodTaste },
    { category: "Service", key: "service", rating: ratings.service },
    { category: "Ambience", key: "ambience", rating: ratings.ambience },
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
      {/* Hotel Name */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Hotel Krishna</h1>
        <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Overall Rating Section */}
        <div className="bg-gray-50 rounded-xl p-6 text-center">
          <div className="flex justify-center mb-4">
            {renderReadOnlyStars(parseFloat(calculateOverallRating()))}
          </div>
          <div className="text-4xl font-bold text-gray-800 mb-2">
            {calculateOverallRating()}/5
          </div>
          <p className="text-gray-600 font-medium">
            Rated for Cleanliness, Food & Service
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Updates automatically based on your ratings
          </p>
        </div>

        {/* Individual Ratings Section */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            Rate Your Experience:
          </h3>
          {ratingsData.map((item, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-medium text-gray-700">
                  {item.category}
                </h4>
                <span className="text-lg font-bold text-gray-800">
                  {item.rating.toFixed(1)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                {renderInteractiveStars(item.key, item.rating)}

                {userRatings[item.key] > 0 && (
                  <button
                    onClick={() => resetRating(item.key)}
                    className="text-xs text-red-500 hover:text-red-700 ml-2 px-2 py-1 border border-red-200 rounded hover:bg-red-50 transition-colors"
                  >
                    Reset
                  </button>
                )}
              </div>

              {userRatings[item.key] > 0 && (
                <p className="text-sm text-green-600">
                  You rated: {userRatings[item.key]} star
                  {userRatings[item.key] !== 1 ? "s" : ""}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="text-sm font-semibold text-blue-800 mb-2">
          How to Rate:
        </h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Click on stars to rate each category</li>
          <li>• Hover over stars to preview your rating</li>
          <li>• Click "Reset" to remove your rating</li>
          <li>• Overall rating updates automatically</li>
        </ul>
      </div>

      {/* Additional Info */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex flex-wrap gap-4 justify-center text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span>Excellent Hygiene Standards</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span>Quick Service</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
            <span>Great Atmosphere</span>
          </div>
        </div>
      </div>

      {/* Customer Reviews Summary */}
      <div className="mt-6 text-center">
        <p className="text-gray-500 text-sm">
          Based on 1,247 customer reviews + Your ratings
        </p>
        <div className="mt-2 flex justify-center gap-2">
          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
            Interactive Rating
          </span>
          <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
            Family Friendly
          </span>
        </div>
      </div>
    </div>
  );
};

export default HotelRating;
