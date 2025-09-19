import React from "react";
import Slider from "../Homepages/Slider";
import Specialties from "../Homepages/Specialties";
import HotelRating from "../Homepages/HotelRating";
import MorningBreakfast from "../Homepages/MorningBreakfast";

function Home() {
  return (
    <div>
      <Slider />
      <Specialties />
      <HotelRating />
      <MorningBreakfast />
    </div>
  );
}

export default Home;
