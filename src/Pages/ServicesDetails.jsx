import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";

const ServicesDetails = () => {
  const data = useLoaderData();
  const { id } = useParams();
  const [service, setService] = useState({});
  console.log(data, id);
  useEffect(() => {
    const serviceDetails = data.find(
      (singleData) => singleData.serviceId == id
    );
    setService(serviceDetails);
  }, [data, id]);
  return <div>{service.serviceName}</div>;
};

export default ServicesDetails;
