import { FaLongArrowAltRight } from "react-icons/fa";
import MyContainer from "./MyContainer";
import { use } from "react";
import ServiceCard from "./ServiceCard";
const servicesPromise = fetch("/pet-blog.json").then((res) => res.json());

const Services = () => {
  const services = use(servicesPromise);
  return (
    <div className="bg-blue-50 pt-12">
      <MyContainer>
        <h2 className="flex gap-4 items-center justify-center text-2xl md:text-3xl lg:text-4xl font-bold">
          Popular Winter Care Services
          <FaLongArrowAltRight className="text-black rounded-full p-2 -rotate-45 cursor-pointer bg-amber-400 hover:bg-gray-300 duration-700" />
        </h2>
        <p className="text-center text-gray-600 mb-4 mt-4 md:mb-8">
          Popular winter pet care services include grooming, warm shelter,
          nutrition, and health checkups.
        </p>

        {/* dynamic data load */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-2 md:px-0">
          {services.map((service) => (
            <ServiceCard
              key={service.serviceId}
              service={service}
            ></ServiceCard>
          ))}
        </div>
      </MyContainer>
    </div>
  );
};

export default Services;
