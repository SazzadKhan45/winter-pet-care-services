import { use } from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../Providers/AuthContext";

const ServiceCard = ({ service }) => {
  const { serviceId, image, serviceName, description, price, rating } = service;
  const navigate = useNavigate();
  const { user } = use(AuthContext);

  const handleViewDetailsService = (serviceId) => {
    if (!user) {
      navigate("/auth/login");
      return;
    }
    navigate(`/service/${serviceId}`);
  };

  return (
    <div
      data-aos="fade-up"
      data-aos-delay="100"
      data-aos-duration="1000"
      className="card bg-base-100 shadow-sm hover:shadow-xl p-6 transition-transform hover:-translate-y-2"
    >
      <figure className="px-2 md:px-4 pt-2 md:pt-4">
        <img
          src={image}
          alt={serviceName}
          className="rounded-xl h-auto lg:h-[270px] w-full object-cover"
        />
      </figure>
      <div className="p-2 md:p-4">
        <h2 className="card-title">{serviceName}</h2>
        <p className="text-sm text-gray-500 py-2">{description}</p>
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-lg font-bold">Price: ${price}</h2>
          <p className="text-white font-bold px-3 py-1 rounded-xl cursor-pointer duration-500 bg-amber-400 hover:bg-gray-300 hover:text-black">
            {rating}
          </p>
        </div>
        <div className="card-actions">
          <button
            onClick={() => handleViewDetailsService(serviceId)}
            className="mt-6 px-5 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium shadow-md transition cursor-pointer"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
