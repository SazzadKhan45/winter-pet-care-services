import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";

// Swiper core styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import MyContainer from "../MyContainer";

function SwiperSlider() {
  return (
    <div className="px-2 md:px-0 my-6">
      <MyContainer>
        <div className="mx-auto h-auto">
          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            pagination={{ clickable: true }}
            navigation
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop={true}
            spaceBetween={20}
            slidesPerView={1}
            className="rounded-xl overflow-hidden"
          >
            {/* Slide 1 */}
            <SwiperSlide className="flex items-center justify-center h-auto md:h-[500px] lg:h-[720px]">
              <div className="h-auto md:h-[500px] lg:h-[720px]">
                <img
                  src="https://i.ibb.co.com/MDpySYsm/slider-1.jpg"
                  alt="Keep your pets safe from the weather"
                  className="w-full h-full object-cover rounded"
                />
              </div>
            </SwiperSlide>

            {/* Slide 2 */}
            <SwiperSlide className="flex items-center justify-center h-auto md:h-[500px] lg:h-[720px]">
              <div className="h-auto md:h-[500px] lg:h-[720px]">
                <img
                  src="https://i.ibb.co.com/nN778YbR/slider-2.jpg"
                  alt="Keep your pets safe"
                  className="w-full h-full object-cover rounded"
                />
              </div>
            </SwiperSlide>

            {/* Slide 3 */}
            <SwiperSlide className="flex items-center justify-center h-auto md:h-[500px] lg:h-[720px]">
              <div className="h-auto md:h-[500px] lg:h-[720px]">
                <img
                  src="https://i.ibb.co.com/fGzpfbjN/slider-3.jpg"
                  alt="Keep your pets inside"
                  className="w-full h-full object-cover rounded"
                />
              </div>
            </SwiperSlide>

            {/* Slide 4 */}
            <SwiperSlide className="flex items-center justify-center h-auto md:h-[500px] lg:h-[720px]">
              <div className="h-auto md:h-[500px] lg:h-[720px]">
                <img
                  src="https://i.ibb.co.com/GvZRWqQj/slider-4.jpg"
                  alt="Keep your pets groomed"
                  className="w-full h-full object-cover rounded"
                />
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </MyContainer>
    </div>
  );
}

export default SwiperSlider;
