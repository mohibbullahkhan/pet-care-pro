import React from "react";
import { Link } from "react-router";

const ServiceCard = ({ card }) => {
  const { serviceId, serviceName, image, rating, price } = card;
  return (
    <div className="my-10 bg-white rounded-xl shadow-2xl overflow-hidden max-w-sm mx-auto transform transition duration-500 hover:scale-[1.03] hover:shadow-3xl ">
      <div className="h-56 overflow-hidden">
        <img
          src={image}
          alt={serviceName}
          className="w-full h-full object-cover transition duration-500 hover:scale-110"
        />
      </div>

      <div className="p-6 sm:p-7">
        <h2 className="text-2xl font-extrabold text-gray-900 mb-2 ">
          {serviceName}
        </h2>

        <div className="flex justify-between items-center border-b pb-4 mb-4">
          <div className="text-xl font-bold text-teal-600">
            <span className="text-sm font-medium text-gray-500 mr-1">
              Price:
            </span>
            <span className="text-3xl">${price}</span>
          </div>

          <div className="flex items-center text-lg font-semibold bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">
            ⭐ {rating}
          </div>
        </div>

        <div className="w-full">
          <Link
            to={`/service-details/${serviceId}`}
            className="block w-full text-center py-3 px-4 bg-teal-600 text-white font-semibold rounded-lg shadow-md hover:bg-teal-700  transition duration-300"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
