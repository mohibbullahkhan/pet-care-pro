import React, { useState, useEffect } from "react";
import { ChevronDown, MessageCircle, Clock, Heart } from "lucide-react";

// Sample FAQ data
const faqData = [
  {
    question: "What types of pets do you care for?",
    answer:
      "We primarily care for dogs and cats, but our experienced team is also trained to handle rabbits, guinea pigs, and various avian species. Please contact us directly if you have an exotic pet to discuss tailored care options.",
  },
  {
    question: "Are your staff certified and insured?",
    answer:
      "Absolutely. All our pet care professionals are certified in Pet First Aid and CPR, undergo extensive background checks, and are fully insured and bonded for your peace of mind.",
  },
  {
    question: "How do I book a service?",
    answer:
      "You can easily book any service—from grooming to veterinary visits—through our online portal, mobile app, or by calling our customer service line during business hours (9 AM to 6 PM).",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "We require at least 24 hours notice for cancellations to avoid a cancellation fee. This allows us time to offer the appointment slot to another client in need of care.",
  },
  {
    question: "Do you offer emergency services?",
    answer:
      "While we do not operate a 24/7 emergency clinic, we have established partnerships with local emergency vets and can provide rapid transport and consultation services during non-business hours for established clients.",
  },
];

// Individual FAQ Item Component
const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Class strings for transition and height control
  const collapseClasses = isOpen
    ? "max-h-[500px] py-4" // Open state: full height with padding
    : "max-h-0 pb-0"; // Closed state: fully hidden

  return (
    <div className="border-b border-gray-200 transition-all duration-300 hover:bg-teal-50/50">
      <div
        className="flex justify-between items-center p-4 sm:p-6 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className="text-lg font-semibold text-gray-800 flex items-center">
          <MessageCircle className="w-5 h-5 text-teal-600 mr-3 hidden sm:inline-block" />
          {question}
        </h3>
        {/* The ChevronDown icon acts as the visual indicator for hiding/showing */}
        <ChevronDown
          className={`w-6 h-6 text-teal-500 transform transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </div>

      {/* Answer Content Container - Uses max-h for the smooth transition */}
      <div
        // Changed from 'relative' to remove the need for the overlay
        className={`overflow-hidden transition-all duration-500 ease-in-out px-4 sm:px-6 ${collapseClasses}`}
      >
        <p className="text-gray-600 leading-relaxed">{answer}</p>

        {/* Removed the Fade-out Overlay logic */}
      </div>
    </div>
  );
};

// Main App Component
const Faq = () => {
  const [activeTab, setActiveTab] = useState("general"); // State for future tab filtering

  // This would be the logic to filter FAQs by category if more were added
  const filteredFaqs = faqData;

  // Function to determine responsiveness
  const getLayoutClass = () => {
    return "w-full min-h-screen bg-gray-50 p-4 sm:p-8 lg:p-12 font-['Inter'] flex justify-center items-start";
  };

  return (
    <div className={getLayoutClass()}>
      <div className="w-full max-w-4xl bg-white shadow-2xl rounded-xl overflow-hidden">
        {/* Header Section */}
        <div className="bg-teal-600 p-6 sm:p-8 text-white">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-2 flex items-center">
            <Heart className="w-8 h-8 mr-3 text-teal-200" fill="white" />
            Frequently Asked Questions
          </h1>
          <p className="text-teal-200 text-lg">
            Answers to common questions about our pet care services and
            policies.
          </p>
        </div>

        {/* Tab Navigation (Placeholder for future complexity) */}
        <div className="p-4 border-b border-gray-200 flex space-x-4 overflow-x-auto bg-gray-50">
          <button
            onClick={() => setActiveTab("general")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition duration-300 ease-in-out ${
              activeTab === "general"
                ? "bg-teal-500 text-white shadow-md"
                : "bg-white text-gray-700 hover:bg-teal-50"
            }`}
          >
            <Clock className="w-4 h-4 inline-block mr-2" />
            General Info
          </button>
          {/* Add more categories here if needed */}
        </div>

        {/* FAQ List */}
        <div className="divide-y divide-gray-100">
          {filteredFaqs.map((item, index) => (
            <FAQItem
              key={index}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>

        {/* Footer/CTA Section */}
        <div className="p-6 sm:p-8 bg-teal-50 border-t border-teal-100 text-center">
          <h2 className="text-2xl font-bold text-teal-800 mb-3">
            Still Have Questions?
          </h2>
          <p className="text-gray-700 mb-4">
            Our dedicated support team is here to help you.
          </p>
          <button
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-orange-300"
            onClick={() => console.log("Contact Us Clicked")}
          >
            Contact Customer Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default Faq;
