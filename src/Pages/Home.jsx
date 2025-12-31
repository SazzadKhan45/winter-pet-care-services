import Services from "../Components/Services";
import WinterCareTips from "../Components/WinterCareTips";
import MeetOurVets from "../Components/MeetOurVets";
import HappyClients from "../Components/HappyClients";
import SwiperSlider from "../Components/SwiperSlider/SwiperSlider";

const Home = () => {
  return (
    <div>
      <header>
        <SwiperSlider />
      </header>
      <main>
        <Services />
        <WinterCareTips />
        <MeetOurVets />
        <HappyClients />
      </main>
    </div>
  );
};

export default Home;
