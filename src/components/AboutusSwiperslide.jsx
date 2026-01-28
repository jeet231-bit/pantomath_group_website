import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "swiper/css/pagination";

import keyinsi1 from "../assets/images/about/slid1.webp";
import keyinsi2 from "../assets/images/about/slid2.webp";
import keyinsi3 from "../assets/images/about/slid3.webp";
import keyinsi4 from "../assets/images/about/slid4.webp";
import keyinsi5 from "../assets/images/about/slid5.webp";
import keyinsi6 from "../assets/images/about/slid6.webp";


import branddigonalarw from "../assets/images/investbank/rightdarkarw.svg";
import brandleftarw from "../assets/images/home/brand-left-arw.svg";
import brandrightarw from "../assets/images/home/brand-right-arw.svg";

const data = [
  {
    image: keyinsi1,
    title: "5,000+ Corporate Connect",
    description: "One of the largest private networks—we provide curated strategic fits to investors and business owners. Within a short span, we have cultivated direct relationships with CXOs of 5000+ Indian businesses, owing to our unparalleled on-ground efforts.",
  },
  {
    image: keyinsi2,
    title: "Fastest Growing Fund House",
    description: "Our global presence enables us to bring best-in-class international experience with innovative solutions. We provide strategic advice and serve corporate finance and M&A needs holistically.",
  },
  {
    image: keyinsi3,
    title: "Leading Financial Services House",
    description: "We advise growth-oriented enterprises and investors through bespoke, insight-led strategies and disciplined execution, delivering superior outcomes across capital markets and strategic transactions.",
  },
  {
    image: keyinsi4,
    title: "Pan-India Geographic Reach",
    description: "A 114‑city, 20‑state physical and franchised network, supported by a 400+‑member HQ, ensures unmatched mid‑market access and seamless capital‑market execution.",
  },
  {
    image: keyinsi5,
    title: "AI-Powered Technology & Deal Intelligence",
    description: "Five proprietary AI platforms—including LeadZen.ai, Analystt, and EquiGini—automate prospecting, analytics, and deal discovery, delivering decision‑ready intelligence and lowering transaction costs.",
  },
  {
    image: keyinsi6,
    title: "Proven Execution & Market Leadership",
    description: "Proven capital‑markets leadership backed by eminent independent directors, world‑class governance, and strong financials—48.8% PAT profitability and 93% revenue CAGR reflecting sustainable, disciplined growth.",
  },

];

export default function AboutusSwiperslide() {
  return (
    <section className="aboutus-stack-swiperslid topgap100">
      <div className="cust-container">
        <Swiper
          loop={true}
          loopAdditionalSlides={2}
          // modules={[Navigation, Pagination, Autoplay]}
          modules={[EffectCoverflow, Navigation, Pagination, Autoplay]}
          // effect="coverflow"
          // centeredSlides
          grabCursor
          slidesPerView={1.1}
          slidesPerGroup={1}
          initialSlide={0}

          // spaceBetween={-80}
          watchSlidesProgress
          // coverflowEffect={{
          //   rotate: 0,
          //   stretch: 0,
          //   depth: 200,
          //   modifier: 1,
          //   slideShadows: false,
          // }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          navigation={{
            nextEl: ".swiper-next",
            prevEl: ".swiper-prev",
          }}
          pagination={{
            type: "fraction",
            el: ".swiper-fraction",
          }}
          breakpoints={{
            0: {
              loop:true,
              initialSlide: 1,
              slidesPerView: 1.2,
              spaceBetween: 0,
              spaceBetween: -60,
              centeredSlides: true,
              effect: "coverflow",
              coverflowEffect: {
                rotate: 0,
                stretch: 0,
                depth: 150,
                modifier: 1,
                slideShadows: false,
              }
            },
            768: {
              slidesPerView: 1.1,
              spaceBetween: 20,
            },
            1025: {
              slidesPerView: 1.1,
              spaceBetween: 20,
            },
          }}
          onSlideChange={(swiper) => {
            const total = swiper.slides.length;
            const current = swiper.realIndex + 1;
            const progress = (current / total) * 100;

            const bar = document.querySelector(".swiper-progress span");
            if (bar) bar.style.width = `${progress}%`;
          }}
          onSwiper={(swiper) => {
            const bar = document.querySelector(".swiper-progress span");
            if (bar) {
              bar.style.width = `${(1 / swiper.slides.length) * 100}%`;
            }
          }}
          className="about-stack-swiper"
        >
          {data.map((item, i) => (
            <SwiperSlide key={i}>
              <article className="about-swiper-stack-slide" style={{ background: `url(${item.image})` }}>
                <div className="card-content">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
                <div className="image-wrap">
                  <img src={item.image} alt={item.title} />
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Controls */}
        <div className="swiper-controls">
          <div className="swiper-fraction"></div>

          <div className="swiper-progress">
            <span />
          </div>

          <div className="nav-buttons">
            <button className="swiper-prev"><img src={brandleftarw} /></button>
            <button className="swiper-next"><img src={brandrightarw} /></button>
          </div>
        </div>
      </div>
    </section >
  );
}
