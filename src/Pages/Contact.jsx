import React, { useState } from "react";

// Main component that serves as the contact page
const Contact = () => {
  // Assuming a color theme based on common 'Pet Care' sites:
  // Primary (Accent): Tailwind teal-500 (calming, nature-based)
  // Secondary (Background): Tailwind gray-50

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [statusMessage, setStatusMessage] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setStatusMessage(
      "Thank you for your message! We will get back to you soon."
    );
    // In a real application, you would send this data to an API endpoint here.
    console.log("Form Submitted:", formData);
    setFormData({ name: "", email: "", message: "" }); // Clear form
    setTimeout(() => setStatusMessage(""), 5000);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8 font-sans">
      <div className="max-w-6xl mx-auto py-8">
        {/* Header Section */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-teal-800 mb-4">
            Get in Touch
          </h1>
          <p className="text-xl text-gray-600">
            We'd love to hear from you! Send us a message or find our details
            below.
          </p>
        </header>

        {/* Content Grid (Form and Info) */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form Section */}
          <div className="bg-white p-8 rounded-xl shadow-2xl border border-gray-100">
            <h2 className="text-3xl font-bold text-teal-700 mb-6 border-b pb-3">
              Send Us a Message
            </h2>

            {/* Status Message Display */}
            {statusMessage && (
              <div
                className="p-4 mb-4 text-sm text-green-700 bg-green-100 rounded-lg"
                role="alert"
              >
                {statusMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Input */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-teal-500 focus:border-teal-500 transition duration-150 ease-in-out"
                  placeholder="Your Name"
                />
              </div>

              {/* Email Input */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-teal-500 focus:border-teal-500 transition duration-150 ease-in-out"
                  placeholder="you@example.com"
                />
              </div>

              {/* Message Textarea */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-teal-500 focus:border-teal-500 transition duration-150 ease-in-out resize-none"
                  placeholder="Tell us about your pet's needs..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-lg font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition duration-150 ease-in-out transform hover:scale-[1.01]"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info & Location Section */}
          <div className="space-y-8">
            {/* Info Cards */}
            <div className="bg-white p-8 rounded-xl shadow-2xl space-y-6 border border-gray-100">
              <h2 className="text-3xl font-bold text-teal-700 mb-6 border-b pb-3">
                Our Details
              </h2>

              {/* Phone */}
              <div className="flex items-start space-x-4">
                <svg
                  className="w-8 h-8 text-teal-500 flex-shrink-0 mt-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  ></path>
                </svg>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Call Us
                  </h3>
                  <p className="text-gray-600">(555) 123-4567</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <svg
                  className="w-8 h-8 text-teal-500 flex-shrink-0 mt-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-2 6v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"
                  ></path>
                </svg>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Email Us
                  </h3>
                  <p className="text-gray-600">info@petcarepro.com</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start space-x-4">
                <svg
                  className="w-8 h-8 text-teal-500 flex-shrink-0 mt-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
                  ></path>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  ></path>
                </svg>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Visit Us
                  </h3>
                  <p className="text-gray-600">
                    123 Animal Avenue, Suite 404, Pet City, PC 10001
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white p-4 rounded-xl shadow-2xl border border-gray-100 overflow-hidden">
              <h2 className="text-2xl font-bold text-teal-700 mb-4">
                Our Location
              </h2>
              {/* Placeholder for an embedded map (e.g., Google Maps iframe) */}
              <div className="w-full h-64 bg-gray-200 flex items-center justify-center rounded-lg border-2 border-dashed border-gray-400">
                <p className="text-gray-500 font-medium">
                  Map View Placeholder
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
