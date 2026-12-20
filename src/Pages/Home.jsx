
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Pagination,
  Navigation,
  EffectFade,
} from "swiper/modules";




import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

import Banner from "../Components/BannerSection/Banner";
import { bannersData } from "../Data/Static";
import Services from "../Components/ServicesTrustBar/Services";
import CollectionBanner from "../Components/CollectionsBanner/CollectionBanner";
import Category from "../Components/CategorySection/Category";
import FeaturedProducts from "../Components/HomePageProduct/Products";
 


const Home = () => {
 
  return (
    <>
     <section className="relative w-full overflow-hidden">

      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        slidesPerView={1}
        loop={bannersData.length > 1}
        effect="fade"
        speed={800}
        autoplay={{
          delay: 4500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={{ clickable: true }}
        navigation={true}
        className="w-full"
      >
        {bannersData.map((banner) => (
          <SwiperSlide key={banner.id}>
            <Banner banner={banner} />
          </SwiperSlide>
        ))}
      </Swiper>

    </section>
    <section>
      <Services/>
    </section>
   <section>
      <Category/>
    </section>
    <section>
      <FeaturedProducts/>
    </section>
    <section>
      <CollectionBanner/>
    </section>
    
    </>
   
  );
};

export default Home;
