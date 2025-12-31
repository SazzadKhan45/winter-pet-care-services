import React from "react";
import Marquee from "react-fast-marquee";
import MyContainer from "./MyContainer";

const vets = [
  {
    id: 1,
    name: "Dr. Emily Carter",
    role: "Veterinary Surgeon",
    img: "https://i.ibb.co.com/99x5Kdpz/dr-1.jpg",
    desc: "Specialist in small animal surgery with over 10 years of experience in pet wellness.",
  },
  {
    id: 2,
    name: "Dr. Liam Anderson",
    role: "Animal Nutritionist",
    img: "https://i.ibb.co.com/Kzmc381C/dr-2.jpg",
    desc: "Passionate about balanced diets that keep pets healthy and energetic all year round.",
  },
  {
    id: 3,
    name: "Dr. Sophia Martinez",
    role: "Pet Behavior Expert",
    img: "https://i.ibb.co.com/zTttqLzj/dr-3.jpg",
    desc: "Helps pets overcome anxiety and behavioral issues through love and positive training.",
  },
  {
    id: 4,
    name: "Dr. Alex Pio",
    role: "Pet Behavior Expert",
    img: "https://i.ibb.co.com/WNFMww9S/dr-4.jpg",
    desc: "Helps pets overcome anxiety and behavioral issues through love and positive training.",
  },
  {
    id: 5,
    name: "Dr. Alex Pio",
    role: "Pet Behavior Expert",
    img: "https://i.ibb.co.com/WNFMww9S/dr-4.jpg",
    desc: "Helps pets overcome anxiety and behavioral issues through love and positive training.",
  },
];

const MeetOurVets = () => {
  return (
    <section className="py-12 bg-fuchsia-50">
      <div className="mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          🩺 Meet Our Expert Vets
        </h2>
        <p className="text-gray-600 mb-8">
          Dedicated professionals ensuring your pets receive the best care,
          comfort, and compassion.
        </p>

        <MyContainer>
          <Marquee pauseOnHover speed={80} gradient={false}>
            <div className="flex justify-between items-center gap-8 px-4">
              {vets.map((vet) => (
                <div
                  key={vet.id}
                  className="bg-blue-200 shadow-lg rounded-2xl overflow-hidden w-80 hover:shadow-2xl transition-shadow pt-4"
                >
                  <img
                    src={vet.img}
                    alt={vet.name}
                    className="w-[100px] h-[100px] md:w-[120px] md:h-[120px] mx-auto rounded-full border-4 border-b-amber-700 border-t-amber-700 border-l-fuchsia-600 border-r-fuchsia-600 p-1 object-cover shadow-xl"
                  />
                  <div className="p-5">
                    <h3 className="text-xl font-semibold ">{vet.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">{vet.role}</p>
                    <p className="text-gray-600 text-sm">{vet.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Marquee>
        </MyContainer>
      </div>
    </section>
  );
};

export default MeetOurVets;
