import React from "react";
import { useEffect} from "react";
import { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade, Navigation } from "swiper/modules";
import "../assets/css/mystyle.css";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import ban1 from "../assets/images/home/ban1.webp";
import arowIcn from "../assets/images/aboutus/anchorarw.png";
import servsl1 from "../assets/images/home/servsl1.png";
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
import logo1 from "../assets/images/home/logo1.png";
import logo2 from "../assets/images/home/logo2.png";
import logo3 from "../assets/images/home/logo3.png";
import logo4 from "../assets/images/home/logo4.png";
import logo5 from "../assets/images/home/logo5.png";
import logo6 from "../assets/images/home/logo6.png";



const Homepage = () => {

  const stats = [
  { value: 114, suffix: "", label: "City Presence", icon: logo1 },
  { value: 5000, suffix: "+", label: "Corporate Connects", icon: logo2 },
  { value: 150, suffix: "+", label: "ECM Transactions Executed", icon: logo3 },
  { value: 225, suffix: "", label: "Franchise Offices", icon: logo4},
  { value: 400, suffix: "+", label: "Team Members", icon: logo5 },
  { value: 10, suffix: "K Cr+", label: "Client Assets", icon: logo6 },
];

const Counter = ({ value, suffix }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const increment = value / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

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
      desc: "",
      image: cap1,
    },
    {
      title: "Alternate Investments & Mutual Funds",
      desc: "Managing SEBI-registered AIFs and MF Schemes that identify high-potential businesses and provide capital for long-term value creation.",
      image: cap2,
    },
    {
      title: "Stock Broking Services",
      desc: "",
      image: cap3,
    },
  ];

  const impactData = [
    { label: "City Presence", value: "114" },
    { label: "Franchise Offices", value: "225" },
    { label: "Team Members", value: "400+" },
    { label: "ECM Transactions Executed", value: "150+" },
    { label: "Corporate Connects", value: "5,000+" },
    { label: "Client Assets", value: "10,000 Cr+" },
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
      category: "AI Powered Investment Tech",
      title: "Fintech & AI",
      desc: "Data-driven platforms like Lendtech, Analytics & algorithmic automation.",
    },
    {
      icon: servsl1,
      category: "Capital Markets Advisory",
      title: "Investment Banking",
      desc: "Structuring capital and scaling growth through IPOs, M&A, private markets.",
    },
    {
      icon: servsl1,
      category: "Alternative Asset Strategies",
      title: "Asset Management",
      desc: "Value-driven AIF & thematic investment vehicles aligned with long-term goals.",
    },
    {
      icon: servsl1,
      category: "Retail & Fintech",
      title: "Stock Broking",
      desc: "Technology-driven broking with seamless infrastructure.",
    },
    {
      icon: servsl1,
      category: "Alternative Asset Strategies",
      title: "Asset Management",
      desc: "Value-driven AIF & thematic investment vehicles aligned with long-term goals.",
    },
  ];

  return (
    <>
      {/* banner  section new */}
      <HomePageBanner />

      <section className="impact-section">
      <div className="impact-container">
        {stats.map((item, index) => (
          <div className="impact-card" key={index}>
            
            <img className="impact-icon" src={item.icon}/>
            <Counter value={item.value} suffix={item.suffix} />

            <p className="impact-label">{item.label}</p>
          </div>
        ))}
      </div>
    </section>

      {/* Impact section  section new */}
      {/* <section
        className="impact-section"
        style={{ backgroundImage: `url(${background})` }}
      >
        <div className="impact-container">
         
          <h2 className="impact-title">
            <span className="impact-outline">Impact</span>
            <span className="impact-filled">numbers</span>
          </h2>

       
          <div className="impact-right">
            {impactData.map((item, index) => (
              <div className="impact-row" key={index}>
                <span className="impact-label">{item.label}</span>
                <span className="impact-value">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section> */}
      
      <section className="group-section">
        <div className="group-container">
          <h2 className="group-title">
            Powering Growth for Businesses and Investors
          </h2>

          <div className="group-cards">
            {companies.map((item, index) => (
              <div className="group-card" key={index}>
                <div className="card-logo">
                  <img src={item.logo} alt={item.title} />
                </div>
            
                <div className="card-content">
                  
                  <h3>{item.title}</h3>
                  <ul>
                    {item.desc.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                  <a href="#">{item.link}</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* <section>
        <div className="group-container">
          <h2 className="group-title">
            Powering Growth for Businesses and Investors
          </h2>
          <div className="vision-wrapper">
            <div className="vision-shadow"></div>

            <div className="vision-card expvisioncard">
              <div className="vision-icon">
                <img src={Frame1} alt="" className="pantalogoimg final" />
              </div>
              <div className="vision-content pantalogovisioncontent final">
                <h3>Pantomath Capital</h3>
                <ul>
                  <li>
                    India’s largest independent investment bank for emerging
                    enterprises.                                   
                  </li>
                  <li>
                    Executed 150+ ECM transactions across multiple sectors.
                  </li>
                  <li>
                    Strong deal pipeline with a planned capital raise of ₹15,000
                    Cr.
                  </li>
                  <li>
                    Specialises in IPOs, M&A, QIP, and Private Equity
                    transactions.
                  </li>
                  <li>
                    Strong research and compliance-driven process
                    infrastructure.
                  </li>
                </ul>

                <a className="linkcolor" href="#">
                  Read More Our Investment Banking Vertical{" "}
                </a>
                <img src={arrow} alt="" />
              </div>
            </div>
          </div>

          <div className="vision-wrapper">
            <div className="vision-shadow"></div>

            <div className="vision-card expvisioncard">
              <div className="vision-icon">
                <img src={Frame2} alt="" className="pantalogoimg final" />
              </div>
              <div className="vision-content pantalogovisioncontent">
                <h3>The Wealth Company AIF</h3>
                <ul>
                  <li>SEBI-registered Category I AIF.</li>
                  <li>
                    Curates sector-specific and thematic private investments.
                  </li>
                  <li>
                    Successfully managing ₹10,000 Cr+ AUM through 4 separate
                    funds.
                  </li>
                  <li>
                    Focus on mid-market growth capital by hand-picking
                    value-creation opportunities.
                  </li>
                  <li>
                    Driven by fundamental research, governance, and exit
                    visibility.
                  </li>
                </ul>
                <a className="linkcolor" href="#">
                  Read More about Wealth Company{" "}
                </a>
                <img src={arrow} alt="" />
              </div>
            </div>
          </div>

          <div className="vision-wrapper">
            <div className="vision-shadow"></div>

            <div className="vision-card expvisioncard">
              <div className="vision-icon">
                <img src={Frame3} alt="" className="pantalogoimg final" />
              </div>
              <div className="vision-content pantalogovisioncontent">
                <h3>The Wealth Company MF</h3>
                <ul>
                  <li>
                    Incorporated to drive retail and HNI participation in public
                    markets.
                  </li>
                  <li>SEBI approval received for Mutual Fund AMC.</li>
                  <li>
                    Launching multiple Mutual Fund schemes in 2025 for retail MF
                    investors.
                  </li>
                  <li>
                    AI-enabled portfolio construction and risk management.
                  </li>
                  <li>
                    Plans to introduce India’s first thematic, rules-based MF
                    schemes with active management.
                  </li>
                </ul>

                <a className="linkcolor" href="#">
                  Read More about TWC AMC{" "}
                </a>
                <img src={arrow} alt="" />
              </div>
            </div>
          </div>

          <div className="vision-wrapper">
            <div className="vision-shadow"></div>

            <div className="vision-card expvisioncard">
              <div className="vision-icon">
                <img src={Frame4} alt="" className="pantalogoimg final" />
              </div>
              <div className="vision-content pantalogovisioncontent">
                <h3>ACMIIL</h3>
                <ul>
                  <li>
                    SEBI-registered stockbroker & DP with 40+ years of legacy.
                  </li>
                  <li>Retail and institutional brokerage services.</li>
                  <li>
                    Led by Asit C. Mehta and Deena Mehta, visionary industry
                    stalwarts.
                  </li>
                  <li>
                    Digital-first experience across equities, derivatives, and
                    commodities.
                  </li>
                  <li>Subsidiary of Pantomath Group.</li>
                </ul>

                <a className="linkcolor" href="#">
                  Read More about our Broking Vertical{" "}
                </a>
                <img src={arrow} alt="" />
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Services We Provide section new */}
      <section className="service-slider-sec">
        <div className="ibf-wrapper">
          <div className="ibf-grid">
            <div className="ibf-left">
              <img src={servceleft} alt="Finance" />
            </div>

            <div className="ibf-right">
              <div className="ibf-head">
                <div className="row-tag">
                  <p className="pinktitle">Services We Provide</p>
                  <div className="commcon-head">
                    <a href="#" className="know-more mt-0">
                      Know More <img src={arowIcn} />
                    </a>
                  </div>
                </div>
                <div className="commcon-head">
                  <h3>Investment Banking & Financial Services</h3>
                  <p>
                    Comprehensive, strategy-led solutions designed to drive
                    growth, innovation, and long-term value across every stage
                    of your business journey.
                  </p>
                </div>
              </div>

              {/* SLIDER */}
              <div className="slider-wrapper">
                <Swiper
                  modules={[Navigation]}
                  autoplay={{ delay: 2500 }}
                  loop={true}
                  spaceBetween={24}
                  slidesPerView={3.5}
                  onSwiper={(swiper) => (swiperRef.current = swiper)}
                  onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                  breakpoints={{
                    1024: { slidesPerView: 3.5 },
                    768: { slidesPerView: 3 },
                    0: { slidesPerView: 2 },
                  }}
                  className="ibf-swiper"
                >
                  {ServiceData.map((item, i) => (
                    <SwiperSlide key={i}>
                      <div className="card">
                        <img src={item.icon} className="card-icon" alt="" />
                        <span className="card-category">{item.category}</span>
                        <h3 className="card-title">{item.title}</h3>
                        <p className="card-desc">{item.desc}</p>
                        <div className="commcon-head">
                          <a className="learn-more mt-0" href="#">
                            Learn More <img src={arowIcn} />
                          </a>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>

                <div className="custom-pagination">
                  <button
                    className="nav-btn prev"
                    onClick={() => swiperRef.current.slidePrev()}
                  >
                    <img src={leftarow} />
                  </button>

                  <div className="dots">
                    {ServiceData.map((_, idx) => (
                      <span
                        key={idx}
                        className={`dot ${activeIndex === idx ? "active" : ""}`}
                        onClick={() => swiperRef.current.slideToLoop(idx)}
                      />
                    ))}
                  </div>

                  <button
                    className="nav-btn next"
                    onClick={() => swiperRef.current.slideNext()}
                  >
                    {" "}
                    <img src={rightarow} />{" "}
                  </button>
                </div>
              </div>
            </div>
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

            <h2>
              Investment Banking Outlook <br />
              2025-2026: Trends Shaping <br />
              India's Capital Markets
            </h2>

            <p>
              A comprehensive outlook on India's investment banking and capital
              markets landscape for 2025-2026, covering M&A trends, IPO
              pipelines, regulatory developments, sector opportunities, and
              strategic imperatives for enterprises.
            </p>

            <a href="#" className="io-link">
              Learn More
              <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </section>
      {/* Capital. Advisory. section new */}
      <section className="financial-section">
        <div className="financial-container">
          <h2 className="financial-title">
            Capital. Advisory. Asset Management. Integrated Financial Services
          </h2>
          <p className="financial-subtitle">
            From merchant banking to fund management, We deliver value across
            the full spectrum of financial services.
          </p>

          <div className="financial-cards">
            {services.map((item, index) => (
              <div className="financial-card" key={index}>
                <img src={item.image} alt={item.title} />
                <div className="card-overlay">
                  <div className="card-arrow">↗</div>
                  <h3>{item.title}</h3>
                  {item.desc && <p>{item.desc}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="panomath-capital">
        <div class="panomath-capital-inner lightpink-bg">
          <div class="panomath-capital-left">
            <div className="commcon-head">
              <h5 style={{ textTransform: "none" }}>Pantomath Capital</h5>
              <h3 className="pinktitle">Key Highlights of our Group</h3>
            </div>
            <div className="panomath-capital-left-items">
              <div className="panto-left-item">
                <a href="">
                  <div className="panot-left-item-inner">
                    <p>Our Group Company</p>
                    <span>Learn more about our group portfolio</span>
                  </div>
                  <div className="icon-wrapper towhitebg">
                    <span className="icon-bg"></span>
                    <span className="icon">
                      <img src={daigonalarw} />
                    </span>
                  </div>
                </a>
              </div>
              <div className="panto-left-item">
                <a href="">
                  <div className="panot-left-item-inner">
                    <p>Pantomath in Media</p>
                    <span>Newsroom and Press Media</span>
                  </div>

                  <div className="icon-wrapper towhitebg">
                    <span className="icon-bg"></span>
                    <span className="icon">
                      <img src={daigonalarw} />
                    </span>
                  </div>
                </a>
              </div>
              <div className="panto-left-item">
                <a href="">
                  <div className="panot-left-item-inner">
                    <p>Pantomath Gallery</p>
                    <span>Our past Events</span>
                  </div>

                  <div className="icon-wrapper towhitebg">
                    <span className="icon-bg"></span>
                    <span className="icon">
                      <img src={daigonalarw} />
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>
          <div class="panomath-capital-right">
            <img src={pantocapright} alt="office image" />
          </div>
        </div>
      </section>
      {/* Key insight section */}
      <section className="keyinsights">
        <h2 className="keymain">Key Insights</h2>

        {/* SLIDER */}
        <div className="slider-container">
          <div
            className="slider-track"
            style={{
              transform: `translateX(-${
                Math.min(current, maxVisualIndex) * (100 / visible)
              }%)`,
            }}
          >
            {insights.map((item, i) => (
              <div className="insight-card img" key={i}>
                <img src={item.image} alt={item.title} />
                <span className="date">{item.date}</span>
                <span className="category">{item.category}</span>
                <h3>{item.title}</h3>
                <a href="#">Learn More →</a>
              </div>
            ))}
          </div>
        </div>
        <div className="slider-footer">
          <span className="count">
            {String(current + 1).padStart(2, "0")}/
            {String(insights.length).padStart(2, "0")}
          </span>

          <div className="progress">
            <span
              style={{
                width: `${((current + 1) / insights.length) * 100}%`,
              }}
            />
          </div>
          <div className="arrows">
            <button onClick={prev} disabled={current === 0}>
              ←
            </button>
            <button onClick={next} disabled={current === maxCounterIndex}>
              →
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Homepage;
