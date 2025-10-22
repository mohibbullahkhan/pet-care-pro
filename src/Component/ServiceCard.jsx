import React from "react";
import { Link } from "react-router";

const ServiceCard = ({ card }) => {
  const { serviceId, serviceName, image, rating, price } = card;
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
      <figure>
        <img src={image} />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{serviceName}</h2>
        <div>
          <p>Price: {price}</p>
          <p>Rating: {rating}</p>
        </div>
        <div className="card-actions  ">
          <Link
            to={`/service-details/${serviceId}`}
            className="btn btn-primary bg-secondary"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
