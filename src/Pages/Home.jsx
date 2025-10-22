import React, { use } from "react";
import HeroSlider from "../Component/HeroSlider";
import ServiceCard from "../Component/ServiceCard";
const cardPromise = fetch("/CardData.json").then((res) => res.json());
const Home = () => {
  const cardData = use(cardPromise);
  // console.log(cardData);
  return (
    <div>
      <HeroSlider></HeroSlider>
      <div>
        <h2 className="text-4xl text-center my-5">Winter Care Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {cardData.map((card) => (
            <ServiceCard key={card.serviceId} card={card}></ServiceCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
