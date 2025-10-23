import React from "react";
import { FaArrowRight } from "react-icons/fa6";

const expertVets = [
  {
    id: 1,
    name: "Dr. Evelyn Reed",
    title: "Chief Veterinary Officer",
    specialty: "Winter Wellness & Dermatology",
    image:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=600&auto=format&fit=crop",
    bio: "With 15 years of experience, Dr. Reed ensures every pet receives personalized, compassionate care, specializing in cold weather health.",
  },
  {
    id: 2,
    name: "Dr. Marcus Chen",
    title: "Senior Canine Specialist",
    specialty: "Preventative Care & Nutrition",
    image: "https://mohibbullah.netlify.app/IMG_6993.JPG",
    bio: "Dr. Chen focuses on lifelong health strategies, developing custom diets and exercise plans to keep dogs thriving year-round.",
  },
  {
    id: 3,
    name: "Dr. Sarah Khan",
    title: "Feline & Exotics Vet",
    specialty: "Behavioral Health & Dentistry",
    image:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=600&auto=format&fit=crop",
    bio: "A certified cat whisperer, Dr. Khan brings specialized knowledge in feline medicine and care for exotic pets like birds and small mammals.",
  },
];

const OurExperts = () => {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-teal-800 mb-3">
            Meet Our Expert Vets
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Our team is passionate about your pet's health. Trust the hands of
            highly skilled and compassionate professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {expertVets.map((expert) => (
            <div
              key={expert.id}
              className="bg-white rounded-2xl shadow-xl overflow-hidden transition duration-300 hover:shadow-2xl hover:scale-[1.02]"
            >
              <div className="relative h-64">
                <img
                  src={expert.image}
                  alt={expert.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-teal-900/40 flex items-end p-4">
                  <span className="bg-teal-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    {expert.specialty}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-teal-700 mb-1">
                  {expert.name}
                </h3>
                <p className="text-md font-semibold text-gray-600 mb-3">
                  {expert.title}
                </p>

                <p className="text-gray-500 text-sm ">{expert.bio}</p>
              </div>

              <div className="p-6 pt-0">
                <a className="flex items-center cursor-pointer mt-4 text-teal-600 font-semibold hover:text-teal-700 transition duration-200">
                  <p>Connect with Dr. {expert.name.split(" ")[1]}</p>
                  <FaArrowRight />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurExperts;
