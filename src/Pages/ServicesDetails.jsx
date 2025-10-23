import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";

const ServicesDetails = () => {
  const data = useLoaderData();
  const { id } = useParams();
  const [service, setService] = useState({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bookingMessage, setBookingMessage] = useState(null);
  console.log(data, id);
  useEffect(() => {
    const serviceDetails = data.find(
      (singleData) => singleData.serviceId == id
    );
    setService(serviceDetails);
  }, [data, id]);
  const handleBooking = (e) => {
    e.preventDefault();

    setBookingMessage(
      `🎉 Success! ${service.serviceName} booked by ${name}. A confirmation email has been sent to ${email}.`
    );

    setName("");
    setEmail("");

    setTimeout(() => setBookingMessage(null), 5000);
  };
  const {
    serviceName,
    providerName,
    providerEmail,
    price,
    rating,
    slotsAvailable,
    description,
    image,
    category,
  } = service;
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="relative h-96">
          <img
            src={image}
            alt={serviceName}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-teal-900/60 flex items-end p-8">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white drop-shadow-md leading-tight">
              {serviceName}
            </h1>
          </div>
        </div>

        <div className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-teal-700 mb-4">
                Service Overview
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                {description}
              </p>
            </div>

            {bookingMessage && (
              <div className="p-4 bg-green-100 border-l-4 border-green-500 text-green-700 rounded-lg shadow-md transition duration-500 ease-in-out">
                <p className="font-semibold">{bookingMessage}</p>
              </div>
            )}

            <div className="bg-gray-100 p-8 rounded-2xl shadow-xl border border-gray-200">
              <h3 className="text-2xl font-bold text-teal-700 mb-6 border-b pb-3">
                Secure Your Booking
              </h3>
              <form onSubmit={handleBooking} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 shadow-sm transition duration-150"
                    placeholder="Full Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-1">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 shadow-sm transition duration-150"
                    placeholder="email@example.com"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 text-lg font-extrabold bg-teal-600 text-white rounded-xl shadow-lg hover:bg-teal-700 transition duration-300 cursor-pointer"
                >
                  Book Now
                </button>
              </form>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-md">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Quick Details
              </h3>

              <div className="flex items-start py-2 border-b border-gray-100 last:border-b-0">
                <div className="text-xl mr-3 text-gray-700">🏷️</div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500">Category</p>
                  <p className="text-base font-semibold text-gray-700">
                    {category}
                  </p>
                </div>
              </div>

              <div className="flex items-start py-2 border-b border-gray-100 last:border-b-0">
                <div className="text-xl mr-3 text-yellow-600">✨</div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500">Rating</p>
                  <p className="text-base font-semibold text-yellow-600">
                    {rating} ⭐
                  </p>
                </div>
              </div>

              <div className="flex items-start py-2 border-b border-gray-100 last:border-b-0">
                <div className="text-xl mr-3 text-gray-700">📅</div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500">
                    Slots Available
                  </p>
                  <p className="text-base font-semibold text-gray-700">
                    {slotsAvailable}
                  </p>
                </div>
              </div>
              <div className="flex items-start py-2 border-b border-gray-100 last:border-b-0">
                <div className="text-xl mr-3 text-gray-700">📅</div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500">Price</p>
                  <p className="text-base font-semibold text-gray-700">
                    ${price}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-md">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Provided By
              </h3>

              <div className="flex items-start py-2 border-b border-gray-100 last:border-b-0">
                <div className="text-xl mr-3 text-gray-700">🏥</div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500">
                    Provider Name
                  </p>
                  <p className="text-base font-semibold text-gray-700">
                    {providerName}
                  </p>
                </div>
              </div>

              <div className="flex items-start py-2 border-b border-gray-100 last:border-b-0">
                <div className="text-xl mr-3 text-gray-700">📧</div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500">
                    Contact Email
                  </p>
                  <a className="text-base font-semibold text-teal-600 hover:underline">
                    {providerEmail}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesDetails;
