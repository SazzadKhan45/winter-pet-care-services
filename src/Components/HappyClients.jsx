import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaStar, FaStarHalfAlt, FaRegStar, FaSmile } from "react-icons/fa";
import MyContainer from "./MyContainer";
import toast, { Toaster } from "react-hot-toast";

const clients = [
  {
    id: 1,
    name: "John Doe",
    message: "Amazing service! Highly recommend.",
    photo: "https://i.ibb.co.com/7dk8Mch8/cus-4.webp",
    rating: 5,
  },
  {
    id: 2,
    name: "Jane Smith",
    message: "Very professional and friendly.",
    photo: "https://i.ibb.co.com/P0R7Vgw/cus-5.png",
    rating: 4.5,
  },
  {
    id: 3,
    name: "Alice Johnson",
    message: "Great experience from start to finish.",
    photo: "https://i.ibb.co.com/rKpV4zxT/cus-2.jpg",
    rating: 5,
  },
  {
    id: 4,
    name: "Bob Brown",
    message: "Good quality and fast response.",
    photo: "https://i.ibb.co.com/0j7kHkvD/cus-3.webp",
    rating: 4,
  },
];

const notify = () => toast.success("Happy customer reviews loading....");

const HappyClients = () => {
  // Initialize AOS animation
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(<FaStar key={i} className="text-yellow-400" />);
      } else if (i - 0.5 === rating) {
        stars.push(<FaStarHalfAlt key={i} className="text-yellow-400" />);
      } else {
        stars.push(<FaRegStar key={i} className="text-yellow-400" />);
      }
    }
    return stars;
  };

  return (
    <div className="bg-blue-50">
      <MyContainer>
        <div className="py-10">
          {/* Section title */}
          <div className="text-center mb-8" data-aos="fade-down">
            <h2 className="text-3xl font-bold flex items-center justify-center gap-2 mb-2">
              <FaSmile className="text-yellow-400" />
              Happy Clients
            </h2>
            <p className="text-gray-600 max-w-md mx-auto">
              Providing excellent service and satisfaction every single time.
            </p>
          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
            {clients.map((client, index) => (
              <div
                key={client.id}
                className="bg-white p-4 rounded-2xl shadow-md flex flex-col items-center text-center hover:shadow-lg transition-transform hover:-translate-y-2"
                data-aos="zoom-in"
                data-aos-delay={index * 100}
              >
                <div className="flex items-center gap-4">
                  <div>
                    <img
                      src={client.photo}
                      alt={client.name}
                      className="w-18 h-18 rounded-full mb-4 object-cover border-2 border-blue-400"
                    />
                  </div>
                  <div className="text-left border-l-2 border-t-2 rounded border-blue-600 pl-2">
                    <h3 className="font-semibold text-lg mb-2">
                      {client.name}
                    </h3>
                    <p className="text-gray-600 mb-2">{client.message}</p>
                    <div className="flex justify-start">
                      {renderStars(client.rating)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Button + Toast */}
          <div className="text-center pt-4" data-aos="fade-up">
            <button
              onClick={notify}
              className="mt-6 px-5 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium shadow-md transition cursor-pointer"
            >
              More Reviews..
            </button>
            <Toaster
              position="top-center"
              toastOptions={{
                duration: 3000,
                removeDelay: 1000,
              }}
            />
          </div>
        </div>
      </MyContainer>
    </div>
  );
};

export default HappyClients;
