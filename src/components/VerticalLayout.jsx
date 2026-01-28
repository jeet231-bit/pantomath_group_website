import React, { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import { BiPlus, BiX } from "react-icons/bi";

import "swiper/css";
import "../assets/css/mystyle.css";

const VerticalLayout = ({ data }) => {
  const [expandedIndex, setExpandedIndex] = useState(0);
  const swiperRef = useRef(null);

  return (
    <>
      {/* Banner */}
      <section className="innerbannercontactus businessvertical-page-sec first-section">
        <div className="cust-container">
          <div className="banniner-title">
            <h1>{data.pageTitle}</h1>
            <ul className="breadcrumb">
              <li><a href="/">Home</a></li>
              <li>{data.pageTitle}</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="finance-section">
        <div className="cust-container">
          <div className="finance-sec-inner">
            <div className="finance-sec-img">
              <img src={data.mainImage} alt={data.pageTitle} />
            </div>

            <div className="finance-content">
              <span className="io-tag">{data.tagline}</span>
              <h2 className="common-sec-title mtb20">{data.heading}</h2>

              {data.description.map((para, i) => (
                <p key={i} className="comon-desc">{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Accordion */}
      <section className="explore-our-sec topgap100">
        <div className="explore-our-sec-inner">
          <div className="side-space">
            <h2 className="common-sec-title brandcolor">Explore {data.pageTitle}</h2>

            <div className="explore-accordion">
              {data.accordion.map((item, index) => (
                <Accordion
                  key={index}
                  expanded={expandedIndex === index}
                  onChange={() => setExpandedIndex(index)}
                >
                  <AccordionSummary>
                    <span>{item.title}</span>
                    {expandedIndex === index ? <BiX /> : <BiPlus />}
                  </AccordionSummary>
                  <AccordionDetails>
                    <p>{item.content}</p>
                  </AccordionDetails>
                </Accordion>
              ))}
            </div>
          </div>

          <div className="explore-img">
            <img src={data.sideImage} alt="" />
          </div>
        </div>
      </section>

      {/* Services Slider */}
      <section className="service-slider-sec topgap100 bottomgap100">
        <Swiper
          modules={[Navigation, Autoplay]}
          slidesPerView={2.5}
          loop
          autoplay={{ delay: 4000 }}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
        >
          {data.services.map((service, i) => (
            <SwiperSlide key={i}>
              <div className="card">
                <img src={service.image} alt="" />
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </>
  );
};

export default VerticalLayout;
