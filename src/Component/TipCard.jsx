import React from "react";

const winterTips = [
  {
    title: "🐾 Paw Protection",
    tip: "Cold pavement, ice, and salt can injure your pet's paws. Apply pet-safe balm before walks and clean their paws thoroughly when you get back inside.",
    icon: "🌨️",
  },
  {
    title: "🧣 Keep Them Warm",
    tip: "Short-haired pets and older animals need extra help regulating body temperature. Consider a warm sweater or coat for outdoor time.",
    icon: "🧥",
  },
  {
    title: "💧 Hydration & Nutrition",
    tip: "Even in winter, pets need plenty of water. They may need more calories to maintain body heat, so consult your vet about diet changes.",
    icon: "🥣",
  },
];

const WinterCareTips = () => {
  return (
    <section className="py-12 px-4 bg-gray-50 font-sans">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-teal-700 text-center mb-3 sm:text-5xl">
          ❄️ Winter Care Tips for Pets 🐶
        </h2>

        <p className="text-lg text-gray-500 text-center mb-10 max-w-3xl mx-auto">
          Ensure your furry friends stay safe, warm, and healthy during the
          colder months with these essential tips.
        </p>

        <div
          className="grid gap-8 
                      sm:grid-cols-1 
                      md:grid-cols-2 
                      lg:grid-cols-3"
        >
          {winterTips.map((tipData, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center transition duration-300 ease-in-out hover:shadow-xl hover:scale-[1.02] min-h-[300px]"
            >
              <div className="text-5xl mb-4 leading-none">{tipData.icon}</div>

              <h3 className="text-xl font-semibold text-teal-800 mb-3">
                {tipData.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">{tipData.tip}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WinterCareTips;
