import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import keyinsi1 from "../assets/images/home/keyinsi1.webp";
import keyinsi2 from "../assets/images/home/keyinsi2.webp";
import keyinsi3 from "../assets/images/home/keyinsi3.webp";

import branddigonalarw from "../assets/images/home/branddigonalarw.svg";
import brandleftarw from "../assets/images/home/brand-left-arw.svg";
import brandrightarw from "../assets/images/home/brand-right-arw.svg";

const data = [
  {
    image: keyinsi1,
    date: "20 May 2023",
    title: "Investment Banking",
    description:
      "Understanding the IPO Journey: A Complete Guide for Entrepreneurs",
  },
  {
    image: keyinsi2,
    date: "22 May 2023",
    title: "Investment Banking",
    description:
      "AI and Technology Transformation in Investment Banking",
  },
  {
    image: keyinsi3,
    date: "26 May 2023",
    title: "Investment Banking",
    description:
      "Valuation Methodologies in Investment Banking: From DCF to Comparable Analysis",
  },
  {
    image: keyinsi1,
    date: "20 May 2023",
    title: "Investment Banking",
    description:
      "Understanding the IPO Journey: A Complete Guide for Entrepreneurs",
  },
  {
    image: keyinsi2,
    date: "22 May 2023",
    title: "Investment Banking",
    description:
      "AI and Technology Transformation in Investment Banking",
  },
  {
    image: keyinsi3,
    date: "26 May 2023",
    title: "Investment Banking",
    description:
      "Valuation Methodologies in Investment Banking: From DCF to Comparable Analysis",
  },
];

export default function HomeInsightsSlider() {
  return (
    <section className="insights-wrapper topgap100 bottomgap100">
      <div className="cust-container">
        <h2 className="common-sec-title brandcolor">Key Insights</h2>

        <Swiper
          loop={true}
          loopAdditionalSlides={2}
          modules={[Navigation, Pagination, Autoplay]}
          slidesPerView={3}
          slidesPerGroup={1}
          spaceBetween={24}
          watchSlidesProgress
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
              slidesPerView: 1.7,
              spaceBetween: 16,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1025: {
              slidesPerView: 3,
              spaceBetween: 24,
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
          className="insights-swiper"
        >
          {data.map((item, i) => (
            <SwiperSlide key={i}>
              <article className="insight-card">
                <div className="image-wrap">
                  <img src={item.image} alt={item.title} />
                </div>

                <div className="card-content">
                  <span className="date">{item.date}</span>
                  <h4 className="title">{item.title}</h4>
                  <p className="description">{item.description}</p>

                  <a href="#" className="learn-more">
                    Learn More <img src={branddigonalarw} />
                  </a>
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
    </section>
  );
}
