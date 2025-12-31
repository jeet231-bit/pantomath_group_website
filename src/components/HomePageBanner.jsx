import React from "react";
import "../assets/css/Homepage.css";
import rightArrow from "../assets/images/home/rightHome-arrow.svg";
import bannerImage from "../assets/images/home/homeBanner.png";

const HomePageBanner = () => {
  return (
    <section
      className="homepage-banner"
      style={{ backgroundImage: `url(${bannerImage})` }}
    >
      {/* Left Content */}
      <div className="banner-content">
        <p className="banner-small-title">
          Pantomath at the Forefront
        </p>

        <h1 className="banner-main-title">
          A Trusted Financial Services Conglomerate
        </h1>

        <a href="/about" className="banner-cta">
          <span>Explore Pantomath Group</span>
          <img src={rightArrow} alt="Arrow" />
        </a>
      </div>

      {/* Bottom Overlay Titles */}
      <div className="banner-bottom-strip">
        <span className="banner-slider-title">
          Pantomath at the Forefront
        </span>
        <span className="banner-slider-separator">|</span>
        <span className="banner-slider-subtitle">
          Inside India’s Financial Landscape
        </span>
      </div>
    </section>
  );
};

export default HomePageBanner;
