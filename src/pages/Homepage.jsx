import React from "react";
import { useEffect } from "react";
import { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade, Navigation } from "swiper/modules";
import "../assets/css/mystyle.css";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import ban1 from "../assets/images/home/ban1.webp";
import whitearw from "../assets/images/home/whitearw.svg";
import branclrarow from "../assets/images/home/branclrarow.svg";
import swiiperleftarw from "../assets/images/home/swiiper-leftarw.svg";
import swiperrightarw from "../assets/images/home/swiperrightarw.svg";
import invimg1 from "../assets/images/home/invimg1.webp";
import invimg2 from "../assets/images/home/invimg2.webp";
import invimg3 from "../assets/images/home/invimg3.webp";
import arowIcn from "../assets/images/home/brandclrdiagonalarw.svg";
import servsl1 from "../assets/images/home/ibfic1.svg";
import servsl2 from "../assets/images/home/ibfic2.svg";
import servceleft from "../assets/images/home/servceleft.webp";
import leftarow from "../assets/images/home/leftarow.png";
import rightarow from "../assets/images/home/rightarow.png";
import pantocapright from "../assets/images/home/pantocap-right.webp";
import daigonalarw from "../assets/images/home/daigonalarw.png";
import background from "../assets/images/home/background.png";
import Frame1 from "../assets/images/home/Frame 1.png";
import Frame2 from "../assets/images/home/Frame 2.png";
import Frame3 from "../assets/images/home/Frame 3.png";
import Frame4 from "../assets/images/home/Frame 4.png";
import leftimage from "../assets/images/home/leftimage.png";
import cap1 from "../assets/images/home/cap1.png";
import cap2 from "../assets/images/home/cap2.png";
import cap3 from "../assets/images/home/cap3.png";
import insight1 from "../assets/images/home/insight1.png";
import insight2 from "../assets/images/home/insight2.png";
import insight3 from "../assets/images/home/insight3.png";
import HomePageBanner from "../components/HomePageBanner";
import branddigonalarw from "../assets/images/home/branddigonalarw.svg";
import PoweringGrowthSection from "../components/InvestmentSection";
import HomePageHOverVideoSec from "../components/HomePageHOverVideoSec";
import HomeInsightsSlider from "../components/HomeInsightsSlider";

import logo1 from "../assets/images/home/sicn1.svg";
import logo2 from "../assets/images/home/sicn2.svg";
import logo3 from "../assets/images/home/sicn3.svg";
import logo4 from "../assets/images/home/sicn4.svg";
import logo5 from "../assets/images/home/sicn5.svg";
import logo6 from "../assets/images/home/sicn6.svg";

import "../assets/css/Homepage.css";



const Homepage = () => {
  const hasAnimatedRef = useRef(false);

  const stats = [
    { value: 114, suffix: "", label: "City Presence", icon: logo1 },
    { value: 5, suffix: "K+", label: "Corporate Connects", icon: logo2 },
    { value: 150, suffix: "+", label: "ECM Transactions Executed", icon: logo3 },
    { value: 225, suffix: "", label: "Franchise Offices", icon: logo4 },
    { value: 400, suffix: "+", label: "Team Members", icon: logo5 },
    { value: 10, suffix: "K Cr+", label: "Client Assets", icon: logo6 },
  ];

  const Counter = ({ value, suffix, hasAnimatedRefC }) => {
    const [count, setCount] = useState(hasAnimatedRef.current ? value : 0);
    

    useEffect(() => {
      if (hasAnimatedRef.current) return;

      let start = 0;
      const duration = 1200;
      const increment = value / (duration / 16);

      const timer = setInterval(() => {
        start += increment;

        if (start >= value) {
          setCount(value);
          hasAnimatedRef.current = true; // persist across remounts
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }, [value, hasAnimatedRef]);

    return (
      <span className="impact-value">
        {count}
        {suffix}
      </span>
    );
  };

  const insights = [
    {
      date: "20th May 2025",
      category: "Investment Banking",
      title:
        "Understanding the IPO Journey: A Complete Guide for Entrepreneurs",
      image: insight1,
    },
    {
      date: "20th May 2025",
      category: "Investment Banking",
      title: "AI and Technology Transformation in Investment Banking",
      image: insight2,
    },
    {
      date: "20th May 2025",
      category: "Investment Banking",
      title:
        "Valuation Methodologies in Investment Banking: From DCF to Comparable Analysis",
      image: insight3,
    },
    {
      date: "20th May 2025",
      category: "Investment Banking",
      title:
        "Understanding the IPO Journey: A Complete Guide for Entrepreneurs",
      image: insight1,
    },
    {
      date: "20th May 2025",
      category: "Investment Banking",
      title: "AI and Technology Transformation in Investment Banking",
      image: insight2,
    },
    {
      date: "20th May 2025",
      category: "Investment Banking",
      title:
        "Valuation Methodologies in Investment Banking: From DCF to Comparable Analysis",
      image: insight3,
    },
  ];

  const visible = window.innerWidth <= 780 ? 1 : 3;

  const [current, setCurrent] = useState(0);

  const maxVisualIndex = insights.length - visible;
  const maxCounterIndex = insights.length - 1;

  const next = () => {
    if (current < maxCounterIndex) {
      setCurrent(current + 1);
    }
  };

  const prev = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  const services = [
    {
      title: "Investment Banking & Advisory",
      desc: "Managing SEBI-registered AIFs and MF Schemes that identify high-potential businesses and provide capital for long-term value creation.",
      image: cap1,
    },
    {
      title: "Alternate Investments & Mutual Funds",
      desc: "Managing SEBI-registered AIFs and MF Schemes that identify high-potential businesses and provide capital for long-term value creation.",
      image: cap2,
    },
    {
      title: "Stock Broking Services",
      desc: "Managing SEBI-registered AIFs and MF Schemes that identify high-potential businesses and provide capital for long-term value creation.",
      image: cap3,
    },
  ];

  const companies = [
    {
      logo: Frame1,
      title: "Pantomath Capital",
      desc: [
        "India’s largest independent investment bank for emerging enterprises.",
        "Executed IPO, ECM transactions across sectors.",
        "Strong deal pipeline with global and domestic investors.",
        "Specialises in IPOs, M&A, QIP, Private Equity transactions.",
        "Strong research and compliance-driven process infrastructure.",
      ],
      link: "Read More Our Investment Banking Vertical →",
    },
    {
      logo: Frame2,
      title: "The Wealth Company AIF",
      desc: [
        "SEBI-registered Category I AIF.",
        "Curates sector-specific and thematic private investments.",
        "Successfully managing 10,000 Cr+ AUM through 4 seperate funds",
        "Focus on mid-market growth capital by hand-picking value-creation opportunities.",
        "Driven by fundamental research, governance and exit visibility.",
      ],
      link: "Read More about Wealth Company →",
    },
    {
      logo: Frame3,
      title: "The Wealth Company MF",
      desc: [
        "Incorporated to drive retail & HNI participation in public markets.",
        "SEBI application for mutual fund AMC Approved",
        "Launching Multiple MF schemes in 2025 for retail MF Investors",
        "AI-enabled portfolio construction & risk management.",
        "Plans to introduce India’s first thematic, rules-based MF schemes with active management",
      ],
      link: "Read More about TWC AMC →",
    },
    {
      logo: Frame4,
      title: "ACMIL",
      desc: [
        "SEBI-registered stockbroker & DP with 40+ years of legacy.",
        "Retail and institutional brokerage services.",
        "Led by Asit C. Mehta and Deena Mehta, visionary industry stalwarts",
        "Digital-first experience across equities, derivatives, commodities.",
        "Subsidiary of Pantomath Group.",
      ],
      link: "Read More about our Broking Vertical →",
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
      {/* banner  section new */}
      <HomePageBanner />

      <section className="impact-section topgap100">
        <div className="cust-container">
          <div className="impact-container">
            {stats.map((item, index) => (
              <div className="impact-card" key={index}>
                <img className="impact-icon" src={item.icon} />
                <Counter key={item.id} value={item.value} suffix={item.suffix} 
                hasAnimatedRefC={hasAnimatedRef}/>
                <p className="impact-label">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PoweringGrowthSection />



      {/* Services We Provide section new */}
      <section className="service-slider-sec topgap100">
        <div className="ibf-wrapper">
          <div className="ibf-grid">
            <div className="ibf-left">
              {/* <img src={servceleft} alt="Finance" /> */}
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
      {/* Investment Banking section new */}
      <section className="investment-outlook">
        <div className="io-container">
          {/* LEFT IMAGE */}
          <div className="io-image">
            <img src={leftimage} alt="Investment Banking Outlook" />
          </div>

          {/* RIGHT CONTENT */}
          <div className="io-content">
            <span className="io-tag">Investment Banking</span>

            <h2 className="common-sec-title">
              Investment Banking Outlook <br />
              2025-2026: Trends Shaping <br />
              India's Capital Markets
            </h2>

            <p className="comon-desc">
              A comprehensive outlook on India's investment banking and capital
              markets landscape for 2025-2026, covering M&A trends, IPO
              pipelines, regulatory developments, sector opportunities, and
              strategic imperatives for enterprises.
            </p>

            <a href="" className="hero-link comon-cta brandcolor">
              <span>Learn More</span>
              <span className="arowbtnicn"><img src={branclrarow} /></span>
            </a>
          </div>
        </div>
      </section>


      {/* Capital. Advisory. section new */}
      <section className="financial-section topgap100">
        <div className="cust-container">
          <h2 className="common-sec-title">
            Capital. Advisory. Asset Management. Integrated Financial Services
          </h2>
          <p className="comon-desc">
            From merchant banking to fund management, We deliver value across
            the full spectrum of financial services.
          </p>

          <div className="financial-cards">
            {services.map((item, index) => (
              <div className="financial-card" key={index}>
                <img src={item.image} alt={item.title} />
                <div className="card-overlay">
                  <a href="#" className="card-arrow"><img src={branddigonalarw} /></a>
                  <h3>{item.title}</h3>
                  {item.desc && <p>{item.desc}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HomePageHOverVideoSec />
      <HomeInsightsSlider />
    </>
  );
};

export default Homepage;
