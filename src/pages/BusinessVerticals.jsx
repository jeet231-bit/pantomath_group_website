import React from "react";
import { useState } from "react";
import exploreOur from "../assets/images/BusinessV/ExploreOurVerticals.png";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,

} from "@mui/material";
import { BiPlus, BiX } from "react-icons/bi";
import servicesIcon from "../assets/images/BusinessV/services-icon.png";
import mainImg from "../assets/images/BusinessV/mainImg.png";
import imgCenter from "../assets/images/BusinessV/imgCenter.png";
import imgTop from "../assets/images/BusinessV/imgTop.png";
import imgBottom from "../assets/images/BusinessV/imgBottom.png";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Pagination, Navigation } from "swiper/modules";

const BusinessVerticals = () => {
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

  const servicesData = [
    {
      icon: servicesIcon,
      badge: "AI-Powered Investment Tech",
      title: "Fintech & AI",
      desc: "Data-driven platforms like Leadzen, Analyst & Equigini blending intelligence, automation, and capital.",
    },
    {
      icon: servicesIcon,
      badge: "Capital Markets Advisory",
      title: "Investment Banking",
      desc: "Structuring capital and scaling growth through IPOs, M&A, and private market expertise for mid-market leaders.",
    },
    {
      icon: servicesIcon,
      badge: "Alternative Asset Strategies",
      title: "Asset Management",
      desc: "Value-driven AIFs and thematic investment vehicles aligned with India’s long-term growth opportunities.",
    },
    {
      icon: servicesIcon,
      badge: "Retail & Franchise Broking",
      title: "Stock Broking",
      desc: "Seamless trading, franchise networks, and trusted full-stack infrastructure.",
    },
  ];

  return (
    <>
      <section className="innerbannerbusiness">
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

      {/* Our Financial Services Platform Section*/}
      <section className="finance-section">
        <div className="finance-container">
          {/* LEFT IMAGE AREA */}
          <div className="finance-images">
            <div className="image-main">
              <img src={mainImg} alt="Financial analysis" />
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="finance-content">
            <span className="finance-subtitle">
              Multi-Vertical Architecture Backed by Domain Expertise
            </span>

            <h2 className="finance-title">Our Financial Services Platform</h2>

            <p>
              Pantomath offers an integrated suite of specialized verticals that
              deliver end-<br/>to-end financial solutions—from capital markets to
              investment management <br/>and fintech innovation.
            </p>

            <p>
              Pantomath operates through a diversified set of business
              verticals, each <br/>designed to deliver focused and high-impact
              solutions across the financial<br/> spectrum. Our core verticals
              include investment banking, asset management, <br/>institutional and
              retail broking, financial research, and technology-driven<br/>
              platforms. These verticals are strategically structured to provide end-to-end <br/>capabilities that cater to businesses, investors, and stakeholders across<br/> various stages of the financial lifecycle.

            </p>

            <p>
              Our multi-vertical structure enables us to create synergies across
              service lines,<br/> facilitating seamless collaboration and
              cross-functional insight. Whether it is <br/>capital raising, portfolio
              advisory, market intelligence, or digital investment <br/>solutions,
              each vertical is aligned with our broader objective of delivering<br/>
              sustainable value to clients. This integrated model allows Pantomath to<br/> function as a comprehensive financial partner, capable of addressing complex <br/>needs with precision, innovation, and efficiency—ultimately contributing to a<br/> more robust and inclusive financial ecosystem.
            </p>
          </div>
        </div>
      </section>


      {/* Explore Our Verticals Section*/}
      <section className="explore-our-sec">
        <div className="row">
          <div className="col-md-6">
            <div className="side-space">
              <div className="commcon-head">
                <h3 className="pinktitle">Explore Our Verticals</h3>
                <p>
                  Our verticals work in synergy—offering clients a 360°
                  perspective across fundraising, investment management, trading
                  infrastructure, and AI-led analytics. We take pride in
                  bridging gaps between capital and opportunity using both
                  traditional expertise and next-gen tech.
                </p>
              </div>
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
          </div>
          <div className="col-md-6">
            <div className="explore-img">
              <img
                src={exploreOur}
                alt="Explore Our Verticals"
                width="100%"
                height={800}
              />
            </div>
          </div>
        </div>
      </section>


       {/* Market-Leading Founders Section*/}
        <section className="csr-wrapper cust-container .cust-containering">
                <div className="csr-container mx-auto">

                    <div className="csr-layout">

                        {/* Left Text Card */}
                        <div className="csr-card">
                            <div className="csr-card-inner">
                                <h2 className="text-white mt-3">
                                    Market-Leading Founders
                                </h2>

                                <p className="mt-4 small text-white">
                                    Leadership rooted in capital markets expertise and disciplined, long-term thinking.
                                    <br /><br />
                                    Pantomath is led by a leadership team that blends regulatory foresight, institutional rigor, and entrepreneurial depth. Co-founder Mahavir Lunawat is a widely respected capital markets leader, serving as Chairman of the Association of Investment Bankers of India (AIBI) and contributing to national policy committees under SEBI, IFSCA, and leading stock exchanges. Co-founder Madhu Lunawat, Founder of The Wealth Company, brings strong financial and strategic leadership from her experience at Infosys, ASREC, and as CFO of Edelweiss ARC.
                                </p>
                            </div>
                        </div>

                        {/* Images */}
                        <div className="csr-images">

                            <img
                                src={imgCenter}
                                alt="Plant"
                                className="plant-img"
                            />

                            <div className="right-images">
                                <img
                                    src={imgTop}
                                    alt="Healthcare"
                                    className="health-img"
                                />

                                <img
                                    src={imgBottom}
                                    alt="Book"
                                    className="book-img"
                                />
                            </div>

                        </div>

                    </div>
                </div>
            </section>

      <section className="services-wrapper">
        {/* LEFT IMAGE */}
        <div className="services-image"></div>
        {/* RIGHT CONTENT */}
        <div className="services-content">
          <div className="commcon-head">
            <h5 className="pinktitle">Services We Provide</h5>
            <h3 className=""> Investment Banking & Financial Services</h3>
            <p>
              Comprehensive, strategy-led solutions designed to drive growth,
              innovation, and long-term value across every stage of your
              business journey.
            </p>
          </div>
          <div className="services-carousel-wrapper">
            <Swiper
              breakpoints={{
                0: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
                1400: { slidesPerView: 5 },
              }}
              centeredSlides={true}
              spaceBetween={30}
              navigation={{
                prevEl: ".prev-btn",
                nextEl: ".next-btn",
              }}
              pagination={{
                el: ".swiper-custom-pagination",
                clickable: true,
              }}
              modules={[Navigation, Pagination]}
              className="mySwiper"
            >
              {servicesData.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="service-card">
                    <img src={item.icon} alt="" width={40} /> <br />
                    <span className="service-badge my-4">{item.badge}</span>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                    <a href="/" className="learn-more">
                      Learn More →
                    </a>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          {/* DOTS */}
          <div className="swiper-wrapper-custom">
            <button className="swiper-btn prev-btn">←</button>
            <div className="swiper-custom-pagination"></div>
            <button className="swiper-btn next-btn">→</button>
          </div>
        </div>
      </section>
    </>
  );
};
export default BusinessVerticals;
