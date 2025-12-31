import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaSnowflake, FaPaw, FaBath, FaUtensils, FaHome } from "react-icons/fa";
import MyContainer from "./MyContainer";

const WinterCareTips = () => {
  // Initialize AOS once on component mount
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const tips = [
    {
      id: 1,
      icon: <FaHome className="text-3xl text-blue-400" />,
      title: "Keep Them Warm",
      desc: "Provide cozy bedding and shelter away from cold drafts to keep your pet warm.",
    },
    {
      id: 2,
      icon: <FaUtensils className="text-3xl text-orange-400" />,
      title: "Feed Nutritious Meals",
      desc: "Ensure balanced, nutrient-rich meals to maintain your pet’s energy in winter.",
    },
    {
      id: 3,
      icon: <FaBath className="text-3xl text-pink-400" />,
      title: "Limit Baths",
      desc: "Avoid frequent baths—cold weather can dry out your pet’s skin and coat.",
    },
    {
      id: 4,
      icon: <FaPaw className="text-3xl text-amber-400" />,
      title: "Protect Their Paws",
      desc: "Clean and moisturize paws regularly to prevent cracking from cold surfaces.",
    },
    {
      id: 5,
      icon: <FaSnowflake className="text-3xl text-cyan-400" />,
      title: "Avoid Extreme Cold",
      desc: "Limit outdoor walks and use pet clothing for extra protection during chilly days.",
    },
  ];

  return (
    <section className="py-12 bg-blue-50 px-2 md:px-0">
      <MyContainer>
        <div className="mx-auto text-center">
          <h2
            className="text-3xl font-bold text-gray-800 mb-6"
            data-aos="fade-down"
          >
            ❄️ Winter Care Tips for Pets
          </h2>
          <p className="text-gray-600 mb-10" data-aos="fade-up">
            Keep your furry friends happy and healthy this winter with these
            essential care tips.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {tips.map((tip, index) => (
              <div
                key={tip.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl p-6 transition-transform hover:-translate-y-2"
                data-aos="zoom-in"
                data-aos-delay={index * 100}
              >
                <div className="flex justify-center mb-4">{tip.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{tip.title}</h3>
                <p className="text-gray-600 text-sm">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </MyContainer>
    </section>
  );
};

export default WinterCareTips;
