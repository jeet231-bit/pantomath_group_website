import React, { useState, useRef } from 'react'

import "swiper/css";
import "swiper/css/navigation";
import '../assets/css/myfinalecss.css'
import icon from '../assets/images/about/Icon.png'
import emptycart from '../assets/images/industries/EmptyCart.webp'
import svg1 from '../assets/images/industries/settingwithdollar.svg'
import svg2 from '../assets/images/industries/svg2.svg'
import svg3 from '../assets/images/industries/svg3.svg'
import svg4 from '../assets/images/industries/svg4.svg'
// import buildding from '../assets/images/businessv/collagebuilding.png'
import grow from '../assets/images/businessv/grow.png'
import hand from '../assets/images/businessv/hand.png'
import people from '../assets/images/businessv/people.png'
import handshake from '../assets/images/businessv/handshake.png'
import cycle from '../assets/images/businessv/cycle.png'
import puzzle from '../assets/images/businessv/puzzle.png'
import contact from '../assets/images/industries/bxs_contact.svg'
import myicon1 from '../assets/images/industries/myicon1.svg'
import myicon1hov from '../assets/images/industries/myicon1hov.svg'
import myicon2 from '../assets/images/industries/myicon2.svg'
import myicon2hov from '../assets/images/industries/myicon2hov.svg'
import myicon3 from '../assets/images/industries/myicon3.svg'
import myicon3hov from '../assets/images/industries/myicon3hov.svg'
import myicon4 from '../assets/images/industries/myicon4.svg'
import myicon4hov from '../assets/images/industries/myicon4hov.svg'
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade, Navigation } from "swiper/modules";
import branclrarow from "../assets/images/home/branclrarow.svg";
import swiiperleftarw from "../assets/images/home/swiiper-leftarw.svg";
import swiperrightarw from "../assets/images/home/swiperrightarw.svg";
import invimg1 from "../assets/images/home/invimg1.webp";
import invimg2 from "../assets/images/home/invimg2.webp";
import invimg3 from "../assets/images/home/invimg3.webp";
import arowIcn from "../assets/images/home/brandclrdiagonalarw.svg";
import servsl1 from "../assets/images/home/ibfic1.svg";
import servsl2 from "../assets/images/home/ibfic2.svg";
import investkeyhigh from '../assets/images/investbank/invest-key-highl.webp';

const ConsumerTrade = () => {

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
            <section className="innerbannercontactus innerbanindustryconsumerandtrade first-section">
                <div className="cust-container">
                    <div className="banniner-title">
                        <h1>Industries</h1>
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item">
                                <a href="/">Home</a>
                            </li>
                            <li className="breadcrumb-item">
                                <a href="/industry">Industries</a>
                            </li>
                            <li className="breadcrumb-item">Consumer & Trade</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="innerpage-des-blk lightpinkbg consumerTradeonlyfirstsectionstyle">
                <div className="cust-container">
                    <div className="slide-content-wrapper">
                        <div className="left-col">
                            <div className="left-col-inner">
                                <h2 className="common-sec-title">
                                    Fueling Consumer Growth <br /> and Market Expansion
                                </h2>
                                <p className="comon-desc">India’s consumption-led growth trajectory presents significant opportunities across FMCG, retail, e-commerce, and traditional distribution businesses. Pantomath has worked extensively with brands driving demand in Tier II–III markets, rural India, and urban consumer segments.</p>

                                <a href="" className="hero-link comon-cta brandcolor mt-3">
                                    <span>Explore How We Support Consumer Businesses</span>
                                    <span className="arowbtnicn"><img src={branclrarow} /></span>
                                </a>
                            </div>
                        </div>
                        <div className="right-col">
                            <img src={emptycart} alt="slide visual" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="threecol-sec myaboutthreecolsec">
                <div className="cust-container threecolcustcont">
                    <div className='consumerTradeonlyheadingwithanchortag'>
                        <h2 className="common-sec-title">
                            Our Experience Includes:
                        </h2>
                        <a href="" className="hero-link comon-cta brandcolor mt-3">
                            <span>Explore How We Support Consumer Businesses</span>
                            <span className="arowbtnicn"><img src={branclrarow} /></span>
                        </a>
                    </div>
                    <div className="three-col-inner">
                        <div className="row myaboutthreecolinnercardcontainer">
                            <div className="col-md-3 newAboutbox">
                                <div className="three-col-item lightpink-bg newAboutboxdes">
                                    <div className="threecol-itm-img">
                                        <img src={myicon1} className='defapng' alt="" />
                                        <img src={myicon1hov} className='hovepng' alt="" />
                                    </div>
                                    <div className="threecol-desc">
                                        <p>FMCG IPOs & private capital placements</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-3 newAboutbox">
                                <div className="three-col-item lightpink-bg newAboutboxdes">
                                    <div className="threecol-itm-img">
                                        <img src={myicon2} className='defapng' alt="" />
                                        <img src={myicon2hov} className='hovepng' alt="" />
                                    </div>
                                    <div className="threecol-desc">
                                        <p>Working capital structuring for distributors & aggregators</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-3 newAboutbox">
                                <div className="three-col-item lightpink-bg newAboutboxdes">
                                    <div className="threecol-itm-img">
                                        <img src={myicon3} className='defapng' alt="" />
                                        <img src={myicon3hov} className='hovepng' alt="" />
                                    </div>
                                    <div className="threecol-desc">
                                        <p>Deal-making for consumer electronics and retail platforms</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-3 newAboutbox">
                                <div className="three-col-item lightpink-bg newAboutboxdes">
                                    <div className="threecol-itm-img">
                                        <img src={myicon4} className='defapng' alt="" />
                                        <img src={myicon4hov} className='hovepng' alt="" />
                                    </div>
                                    <div className="threecol-desc">
                                        <p>Growth equity for scalable D2C brands</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="service-slider-sec topgap100">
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

            <section className="key-highlight-sec-inves-bankng topgap100">
                <div className="cust-container">
                    <h2 className="common-sec-title">Key Highlights</h2>
                    <div className="highlight-sec">
                        <div className="leftimgcont">
                            <img src={investkeyhigh} alt="Building" />
                        </div>
                        <div className="cardsgpr">
                            <div className="highlight-card">
                                <img src={grow} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        110+ IPOs successfully executed
                                    </h3>
                                    <p className="highlight-desc">
                                        Initial Public Offerings (IPOs)
                                    </p>
                                </div>
                            </div>

                            <div className="highlight-card">
                                <img src={hand} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        Private Capital Advisory
                                    </h3>
                                    <p className="highlight-desc">
                                        PE & VC Transactions
                                    </p>
                                </div>
                            </div>
                            <div className="highlight-card">
                                <img src={people} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        Buy-Sell Transactions
                                    </h3>
                                    <p className="highlight-desc">
                                        Mergers & Acquisitions
                                    </p>
                                </div>
                            </div>

                            <div className="highlight-card">
                                <img src={handshake} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        Public Market Structuring
                                    </h3>
                                    <p className="highlight-desc">
                                        Pre-IPO Readiness
                                    </p>
                                </div>
                            </div>

                            <div className="highlight-card">
                                <img src={cycle} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        Institutional Research Analysis
                                    </h3>
                                    <p className="highlight-desc">
                                        Research & Due Diligence
                                    </p>
                                </div>
                            </div>

                            <div className="highlight-card">
                                <img src={puzzle} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        SEBI Category I
                                    </h3>
                                    <p className="highlight-desc">
                                        Post-Deal Execution
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="vision-wrapper consumertradevisionwrapper">
                <div className="vision-shadow"></div>
                <div className="vision-card">
                    <div className="vision-content">
                        <h3>Connect with Us</h3>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.
                        </p>
                        <a href="" className="hero-link comon-cta brandcolor mt-3">
                            <span>Get in Touch</span>
                            <span className="arowbtnicn"><img src={branclrarow} /></span>
                        </a>
                    </div>

                    <div className="vision-icon">
                        <img src={contact} alt="" />
                    </div>
                </div>

            </div>

        </>
    )
}
export default ConsumerTrade