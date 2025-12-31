import { Link } from "react-router";
import noServiceImg from "../assets/noservice.png";
import MyContainer from "../Components/MyContainer";
const ServicesPage = () => {
  return (
    <div className="bg-blue-200">
      <MyContainer>
        <div className="flex justify-center items-center flex-col min-h-screen">
          <img src={noServiceImg} alt="No Service" />
          <h2 className="text-4xl text-pink-600 font-bold mt-4">
            New Service Coming !!
          </h2>
          <Link to={"/"}>
            <button className="my-4 px-8 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-medium shadow-md transition cursor-pointer">
              Go Home
            </button>
          </Link>
        </div>
      </MyContainer>
    </div>
  );
};

export default ServicesPage;
