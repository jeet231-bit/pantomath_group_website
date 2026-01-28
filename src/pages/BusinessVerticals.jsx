import React from "react";
import { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade, Navigation } from "swiper/modules";
import "../assets/css/mystyle.css";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import {
  Accordion,
  AccordionSummary,
  AccordionDetails,

} from "@mui/material";
import { BiPlus, BiX } from "react-icons/bi";
import exploreOur from "../assets/images/businessv/expvertical.webp";
import mainImg from "../assets/images/businessv/fsp.webp";
import imgCenter from "../assets/images/businessv/mlfounder.webp";
import arowIcn from "../assets/images/home/brandclrdiagonalarw.svg";
import branclrarow from "../assets/images/home/branclrarow.svg";
import swiiperleftarw from "../assets/images/home/swiiper-leftarw.svg";
import swiperrightarw from "../assets/images/home/swiperrightarw.svg";
import invimg1 from "../assets/images/home/invimg1.webp";
import invimg2 from "../assets/images/home/invimg2.webp";
import invimg3 from "../assets/images/home/invimg3.webp";
import servsl1 from "../assets/images/home/ibfic1.svg";
import servsl2 from "../assets/images/home/ibfic2.svg";


const Businessverticals = () => {
  const [expandedIndex, setExpandedIndex] = useState(0);

  const toggle = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const verticalsData = [
    {
      title: "Investment Banking",
      content:
        "Our flagship vertical offers IPO advisory, M&A structuring, PE fundraising, and end-to-end transaction execution. We bring regulatory credibility and deep sectoral insight to India’s mid-market ecosystem.",
    },
    {
      title: "Asset Management",
      content:
        "We provide portfolio construction, risk-adjusted returns, and long-term wealth creation strategies for institutional and high-net-worth clients.",
    },
    {
      title: "Stock Broking",
      content:
        "Advanced trading infrastructure, seamless execution, and data-driven insights across equity and derivative markets.",
    },
    {
      title: "Institutional Equities",
      content:
        "High-quality research, corporate access, and institutional-grade execution for large investors.",
    },
    {
      title: "Fintech & AI",
      content:
        "Technology-driven platforms powered by automation, analytics, and next-gen digital finance tools.",
    },
  ];


  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const ServiceData = [
    {
      icon: servsl1,
      cardimg: invimg1,
      category: "AI Powered Investment Tech",
      title: "Fintech & AI",
      desc: "Data-driven platforms like Leadzen, Analystt & Equigini blending intelligence, automation, and capital.",
    },
    {
      icon: servsl2,
      cardimg: invimg2,
      category: "Capital Markets Advisory",
      title: "Investment Banking",
      desc: "Structuring capital and scaling growth through IPOs, M&A, and private market expertise for mid-market leaders.",
    },
    {
      icon: servsl1,
      cardimg: invimg3,
      category: "Alternative Asset Strategies",
      title: "Asset Management",
      desc: "Value-driven AIFs and thematic investment vehicles aligned with India’s long-term growth opportunities.",
    },
    {
      icon: servsl2,
      cardimg: invimg1,
      category: "Retail & Fintech",
      title: "Stock Broking",
      desc: "Technology-driven broking with seamless infrastructure.",
    },
    {
      icon: servsl2,
      cardimg: invimg2,
      category: "Alternative Asset Strategies",
      title: "Asset Management",
      desc: "Value-driven AIF & thematic investment vehicles aligned with long-term goals.",
    },
  ];

  return (
    <>

      <section className="innerbannercontactus businessvertical-page-sec first-section">
        <div className="cust-container">
          <div className="banniner-title">
            <h1>Business Verticals</h1>
            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item">Business Verticals</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="finance-section">
        <div className="cust-container">
          <div className="finance-sec-inner">
            <div className="finance-sec-img">
              <img src={mainImg} alt="Financial analysis" />
            </div>

            <div className="finance-content">
              <span className="io-tag">Multi-Vertical Architecture Backed by Domain Expertise</span>

              <h2 className="common-sec-title mtb20">Our Financial Services Platform</h2>

              <p className="comon-desc">Pantomath offers an integrated suite of specialized verticals that deliver end-to-end financial solutions—from capital markets to investment management and fintech innovation.</p>

              <p className="comon-desc">Pantomath operates through a diversified set of business verticals, each designed to deliver focused and high-impact solutions across the financial spectrum. Our core verticals include investment banking, asset management, institutional and retail broking, financial research, and technology-driven platforms. These verticals are strategically structured to provide end-to-end capabilities that cater to businesses, investors, and stakeholders across various stages of the financial lifecycle.</p>

              <p className="comon-desc">Our multi-vertical structure enables us to create synergies across service lines, facilitating seamless collaboration and cross-functional insight. Whether it is capital raising, portfolio advisory, market intelligence, or digital investment solutions, each vertical is aligned with our broader objective of delivering sustainable value to clients. This integrated model allows Pantomath to function as a comprehensive financial partner, capable of addressing complex needs with precision, innovation, and efficiency—ultimately contributing to a more robust and inclusive financial ecosystem.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="explore-our-sec topgap100">
        <div className="explore-our-sec-inner">
            <div className="side-space">
              <h2 className="common-sec-title brandcolor mb-3">Explore Our Verticals</h2>
              <p className="comon-desc">
                Our verticals work in synergy—offering clients a 360°
                perspective across fundraising, investment management, trading
                infrastructure, and AI-led analytics. We take pride in
                bridging gaps between capital and opportunity using both
                traditional expertise and next-gen tech.
              </p>
              <div className="explore-accordion accordion">
                {verticalsData.map((item, index) => (
                  <Accordion
                    key={index}
                    expanded={expandedIndex === index}
                    onChange={() => toggle(index)}
                    className="acc-item"
                  >
                    <AccordionSummary className="acc-summary">
                      <span className="acc-title">{item.title}</span>

                      <span className="acc-icon">
                        {expandedIndex === index ? <BiX /> : <BiPlus />}
                      </span>
                    </AccordionSummary>

                    <AccordionDetails className="acc-details">
                      <p className="acc-content">{item.content}</p>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </div>
            </div>
            <div className="explore-img">
              <img
                src={exploreOur}
                alt="Explore Our Verticals"
                width="100%"
                height={800}
              />
            </div>
        </div>
      </section>

      <section className="multileadfounder-sec topgap100">
        <div className="cust-container">
          <div className="csr-layout">
            <div className="csr-card">
              <h2 className="common-sec-title text-white mb-3">Market-Leading Founders</h2>

              <p className="comon-desc text-white">Leadership rooted in capital markets expertise and disciplined, long-term thinking.</p>
              <p className="comon-desc text-white">Pantomath is led by a leadership team that blends regulatory foresight, institutional rigor, and entrepreneurial depth. Co-founder & CMD Mahavir Lunawat is a widely respected capital markets leader, serving as Chairman of the Association of Investment Bankers of India (AIBI) and contributing to national policy committees under SEBI, IFSCA, and leading stock exchanges. Co-founder Madhu Lunawat, Founder of The Wealth Company, brings strong financial and strategic leadership from her experience at Infosys, ASREC, and as CFO of Edelweiss ARC.</p>
            </div>

            <div className="csr-images">
              <img src={imgCenter} alt="Plant" className="plant-img" />
            </div>
          </div>
        </div>
      </section>

      {/* Services We Provide section new */}
      <section className="service-slider-sec topgap100 bottomgap100">
        <div className="ibf-wrapper">
          <div className="ibf-grid">
            <div className="ibf-left">
              <div className="ibf-head">
                <p className="pinktitle">Services We Provide</p>
                <div className="commcon-head">
                  <h3 className="common-sec-title">Investment Banking & Financial Services</h3>
                </div>
                <a href="" className="hero-link comon-cta brandcolor">
                  <span>Learn More</span>
                  <span className="arowbtnicn"><img src={branclrarow} /></span>
                </a>

                <div className="custom-pagination desktop-visible">
                  <button
                    className="nav-btn prev"
                    onClick={() => swiperRef.current.slidePrev()}
                  >
                    <img src={swiiperleftarw} />
                  </button>

                  {/* <div className="dots">
                    {ServiceData.map((_, idx) => (
                      <span
                        key={idx}
                        className={`dot ${activeIndex === idx ? "active" : ""}`}
                        onClick={() => swiperRef.current.slideToLoop(idx)}
                      />
                    ))}
                  </div> */}

                  <button
                    className="nav-btn next"
                    onClick={() => swiperRef.current.slideNext()}
                  >
                    {" "}
                    <img src={swiperrightarw} />{" "}
                  </button>
                </div>
              </div>

            </div>

            <div className="ibf-right">

              {/* SLIDER */}
              <div className="slider-wrapper">
                <Swiper
                  modules={[Navigation, Autoplay]}
                  autoplay={{
                    delay: 4000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }}
                  loop={true}
                  spaceBetween={24}
                  slidesPerView={2.5}
                  onSwiper={(swiper) => (swiperRef.current = swiper)}
                  onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                  breakpoints={{
                    1024: { slidesPerView: 2.5 },
                    768: { slidesPerView: 2.5 },
                    0: { slidesPerView: 1.6 },
                  }}
                  className="ibf-swiper"
                >
                  {ServiceData.map((item, i) => (
                    <SwiperSlide key={i}>
                      <div className="card">
                        <div className="ibf-card-image">
                          <img src={item.cardimg} />
                          <div className="ibfcard-icn">
                            <img src={item.icon} className="card-icon" alt="" />
                          </div>
                        </div>
                        <div className="ibf-card-desc">
                          {/* <span className="card-category">{item.category}</span> */}
                          <h3 className="card-title">{item.title}</h3>
                          <p className="card-desc">{item.desc}</p>
                          <a className="learn-more mt-0" href="#">
                            Learn More <img src={arowIcn} />
                          </a>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
          <div className="custom-pagination mobile-visible">
            <button
              className="nav-btn prev"
              onClick={() => swiperRef.current.slidePrev()}
            >
              <img src={swiiperleftarw} />
            </button>

            <button
              className="nav-btn next"
              onClick={() => swiperRef.current.slideNext()}
            >
              {" "}
              <img src={swiperrightarw} />{" "}
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
export default Businessverticals;
