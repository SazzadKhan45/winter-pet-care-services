import { useLoaderData, useParams } from "react-router";
import MyContainer from "./MyContainer";
import { MdNotInterested } from "react-icons/md";
import toast, { Toaster } from "react-hot-toast";

const SingleService = () => {
  const serviceData = useLoaderData();

  const { id } = useParams();

  const service = serviceData.find((s) => s.serviceId === parseInt(id));

  const { image, serviceName, providerName, price, category, description } =
    service;

  //Service Booked function
  const handleBookService = (e) => {
    e.preventDefault();

    toast.success("Successfully Booked Your Service");

    // get the form manually
    const form = e.target.closest("form");
    form.reset();
  };

  if (!service)
    return (
      <p className="bg-amber-50 flex justify-center items-center text-amber-700 text-3xl font-bold min-h-[80vh]">
        <MdNotInterested size={100} className="mr-3" /> Service not found !!...
      </p>
    );
  return (
    <div className="bg-blue-50 py-12">
      <MyContainer>
        <div className="card bg-base-100 shadow-sm w-full md:w-[80%] lg:w-[50%] mx-auto">
          <div>
            <div className="card-body">
              <figure className="mdpx-10 pt-10">
                <img src={image} alt="Shoes" className="rounded-xl" />
              </figure>
              <div className="card-body md:px-12">
                <h2 className="card-title text-xl">{serviceName}</h2>
                <p className="text-gray-500">{description}</p>
                <h3 className="font-medium underline text-lg">
                  Service-Zone : {providerName}
                </h3>
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold mt-4">Price: $-{price}</h2>
                  <h2 className="bg-blue-200 px-2 py-1 rounded-lg font-medium cursor-pointer hover:text-white hover:bg-gray-400 duration-300">
                    {category}
                  </h2>
                </div>
                <div className="divider divider-primary ">
                  <span className="font-medium">Book Details</span>
                </div>
                <form>
                  <fieldset className="fieldset">
                    <label className="label text-lg">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      className="input w-full text-lg"
                      placeholder="Enter Name"
                      required
                    />
                    <label className="label text-lg">Email</label>
                    <input
                      type="text"
                      name="email"
                      className="input w-full text-lg"
                      placeholder="Enter Email"
                      required
                    />
                    <p>
                      <button
                        onClick={handleBookService}
                        type="submit"
                        className="btn btn-neutral text-lg mt-4"
                      >
                        Book Now
                      </button>
                      <Toaster
                        position="top-center"
                        toastOptions={{
                          // Define default options
                          className: "text-",
                          duration: 3000,
                          removeDelay: 1000,
                        }}
                      />
                    </p>
                  </fieldset>
                </form>
              </div>
            </div>
          </div>
        </div>
      </MyContainer>
    </div>
  );
};

export default SingleService;
