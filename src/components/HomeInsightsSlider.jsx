import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import insights from "../pages/insights/insightsdata.json";

import branddigonalarw from "../assets/images/home/branddigonalarw.svg";
import brandleftarw from "../assets/images/home/brand-left-arw.svg";
import brandrightarw from "../assets/images/home/brand-right-arw.svg";

export default function HomeInsightsSlider({
  relatedData = null,
  hideTitle = false,
}) {
  // ✅ use related insights if passed, else default to home insights
  const data = Array.isArray(relatedData)
    ? relatedData
    : insights.articles.slice(0, 6);

  if (!data || data.length === 0) return null;

  return (
    <section className="insights-wrapper topgap100 bottomgap100">
      <div className="cust-container">
        {!hideTitle && (
          <h2 className="common-sec-title brandcolor">Key Insights</h2>
        )}

        <Swiper
          loop={data.length > 3}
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
              slidesPerView: 1.2,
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
            <SwiperSlide key={item.url || i}>
              <article className="insight-card">
                <div className="image-wrap">
                  <img
                    src={`/images/${item.featuredImage}.webp`}
                    alt={item.name}
                  />
                </div>

                <div className="card-content">
                  <span className="date">{item.date}</span>
                  <h4 className="title">{item.tag}</h4>
                  <p className="description">{item.name}</p>

                  <a href={item.url} className="learn-more">
                    Learn More <img src={branddigonalarw} alt="" />
                  </a>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Controls */}
        {data.length > 3 && (
          <div className="swiper-controls">
            <div className="swiper-fraction"></div>

            <div className="swiper-progress">
              <span />
            </div>

            <div className="nav-buttons">
              <button className="swiper-prev">
                <img src={brandleftarw} alt="Prev" />
              </button>
              <button className="swiper-next">
                <img src={brandrightarw} alt="Next" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
