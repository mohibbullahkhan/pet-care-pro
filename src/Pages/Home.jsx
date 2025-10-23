import React, { use } from "react";
import HeroSlider from "../Component/HeroSlider";
import ServiceCard from "../Component/ServiceCard";
import WinterCareTips from "../Component/TipCard";
import OurExperts from "../Component/OurExperts";
import HappyPawsGallery from "../Component/Gallery";
const cardPromise = fetch("/CardData.json").then((res) => res.json());
const Home = () => {
  const cardData = use(cardPromise);
  // console.log(cardData);
  return (
    <div>
      <HeroSlider></HeroSlider>
      <div>
        <h2 className="text-4xl font-semibold text-center text-teal-600 mb-2 mt-10">
          Unwrap the Warmth
        </h2>
        <p className="text-lg text-center text-gray-500 mb-8">
          Discover Our Comprehensive Winter Care Packages
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
          {cardData.map((card) => (
            <ServiceCard key={card.serviceId} card={card}></ServiceCard>
          ))}
        </div>
      </div>
      <div>
        <WinterCareTips></WinterCareTips>
      </div>
      <div>
        <OurExperts></OurExperts>
      </div>
      <div>
        <HappyPawsGallery></HappyPawsGallery>
      </div>
    </div>
  );
};

export default Home;
