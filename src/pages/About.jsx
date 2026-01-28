import React from 'react'
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade, Navigation } from "swiper/modules";
import "../assets/css/mystyle.css";
import "../assets/css/myfinalecss.css";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import mainImg from "../assets/images/about/abtwhower.webp";
import branclrarow from "../assets/images/home/branclrarow.svg";
import diagnalarw from "../assets/images/about/diagnalarw.png";
import whitedigarr from "../assets/images/about/whitedigarr.svg";
import testimitem1 from "../assets/images/about/bharad.webp";
import testimitem2 from "../assets/images/about/sambhav.webp";
import testimitem3 from "../assets/images/about/sukhwinder.webp";
import testiv1 from "../assets/images/about/testiv1.mp4";
import bulb from '../assets/images/about/visionbulb.svg';
import mission from '../assets/images/about/missioncircle.svg';
import pantalogo from '../assets/images/about/pantologo.svg';
import imgCenter from "../assets/images/about/aboutcomit.webp";
import building2 from '../assets/images/about/abttab1.webp';
import trophy from '../assets/images/about/tab2.webp';
import ifsic1 from '../assets/images/about/ifsic1.svg';
import ifsic2 from '../assets/images/about/ifsic2.svg';
import ifsic3 from '../assets/images/about/ifsic3.svg';
import ifsic4 from '../assets/images/about/ifsic4.svg';
import branddigonalarw from "../assets/images/home/branddigonalarw.svg";
import whiteplybtn from "../assets/images/about/whiteplybtn.png";
import icon2 from '../assets/images/about/xyz.svg';
import icon3 from '../assets/images/about/groupeco.svg';
import icon4 from '../assets/images/about/laedervalu.svg';
import mahavir from '../assets/images/leadership/mahavir.webp';
import madhu from '../assets/images/leadership/madhu.webp';
import linkdin from '../assets/images/leadership/linkedinicn.svg';
import closeicn from '../assets/images/leadership/closeicn.svg';
import swic1 from '../assets/images/about/swic1.svg';
import swic2 from '../assets/images/about/swic2.svg';
import swic3 from '../assets/images/about/swic3.svg';
import swic4 from '../assets/images/about/swic4.svg';
import slid1 from '../assets/images/about/slid1.webp';

import { Grid, Modal, Box } from '@mui/material';
import AboutusSwiperslide from '../components/AboutusSwiperslide';


const About = () => {
    const [activeTab, setActiveTab] = useState(1);
    const [activeVideo, setActiveVideo] = useState(null);

    const [open, setOpen] = useState(false)
    const [selectedLeader, setSelectedLeader] = useState(null)
    const [hoveredFounder, setHoveredFounder] = useState(null)

    const handleOpen = (leader) => {
        setSelectedLeader(leader)
        setOpen(true)
    }

    const handleClose = () => {
        setOpen(false)
        setSelectedLeader(null)
    }

    const people = [
        {
            name: "Mahavir Lunawat",
            title: "Group Founder & Managing Director",
            img: mahavir,
            linkedin: "#",
            desc: 'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque. Ut diam quam, semper iaculis condimentum ac, vestibulum eu nisl.',
        },
        {
            name: "Madhu Lunawat",
            title: "Co-Founder & Executive Director",
            img: madhu,
            linkedin: "#",
            desc: 'Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis. Ut commodo efficitur neque. Ut diam quam, semper iaculis condimentum ac, vestibulum eu nisl.',
        }
    ];
    const testimonials = [
        {
            name: "Mr. Bharanidharan Pandyan",
            role: "Jt. Managing Director, Quality Power Electrical Equipments Private Limited",
            img: testimitem1,
            video: testiv1
        },
        {
            name: "Mr. Sambhav Chaudhary",
            role: "Joint Managing Director, Sanstar Limited",
            img: testimitem2,
            video: testiv1
        },
        {
            name: "Sukhwinder Singh",
            role: "Internationally acclaimed Singer, Music Composer and Performer",
            img: testimitem3,
            video: testiv1
        }
    ];
    const icnArr = [
        { icon: swic1 },
        { icon: swic2 },
        { icon: swic3 },
        { icon: swic4 },
        { icon: swic1 },
        { icon: swic2 },
        { icon: swic3 },
        { icon: swic4 },
    ]

    return (
        <>

            <section className="innerbannercontactus aboutus-page first-section">
                <div className="cust-container">
                    <div className="banniner-title">
                        <h1>About Us</h1>
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item">
                                <a href="/">Home</a>
                            </li>
                            <li className="breadcrumb-item">About Us</li>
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
                            {/* <span className="io-tag">Multi-Vertical Architecture Backed by Domain Expertise</span> */}

                            <h2 className="common-sec-title mtb20">Who we are</h2>

                            <p className="comon-desc">India’s most integrated & fastest growing financial services group, built for Bharat & Beyond.</p>

                            <p className="comon-desc">Pantomath Group is a diversified financial institution built on the conviction that capital, when deployed with insight and intent, can shape enduring institutions and catalyze meaningful economic progress. Founded by <a href="/leadership" onMouseEnter={() => setHoveredFounder('mahavir')} onMouseLeave={() => setHoveredFounder(null)} style={{textDecoration: 'none', borderBottom: hoveredFounder === 'mahavir' ? '2px solid #8B307C' : 'none', transition: 'border-bottom 0.3s ease', color: 'inherit'}}>Mahavir Lunawat</a> and <a href="/leadership" onMouseEnter={() => setHoveredFounder('madhu')} onMouseLeave={() => setHoveredFounder(null)} style={{textDecoration: 'none', borderBottom: hoveredFounder === 'madhu' ? '2px solid #8B307C' : 'none', transition: 'border-bottom 0.3s ease', color: 'inherit'}}>Madhu Lunawat</a>, the Group brings together institutional discipline with entrepreneurial drive.</p>

                            <p className="comon-desc">At Pantomath, we don’t just manage capital—we build enduring partnerships with entrepreneurs, HNIs, Family Offices and Individuals who are shaping the future. For us, your ambition is personal—and so is our commitment to help it thrive.</p>

                            <a href="/assets/files/Pantomath Group Corporate Profile.pdf" download className="hero-link comon-cta brandcolor mt-3 mt-md-5">
                                <span>View Corporate Profile</span>
                                <span className="arowbtnicn"><img src={branclrarow} /></span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="aboutuspage-three-col-sec">
                <div className="cust-container">
                    <div className="myaboutthreecolinnercardcontainer">
                        <div className="newAboutbox">
                            <div className="three-col-item lightpink-bg">
                                <div className="threecol-itm-img">
                                    <img src={icon2} className='defapng' alt="" />
                                </div>
                                <div className="threecol-desc">
                                    <h4>Our Business</h4>
                                    <p>A diversified financial powerhouse—offering integrated solutions across the capital markets and wealth value chain with regulatory licenses spanning SEBI, BSE, NSE, and IRDA.</p>
                                </div>
                            </div>
                        </div>
                        <div className="newAboutbox">
                            <div className="three-col-item lightpink-bg">
                                <div className="threecol-itm-img">
                                    <img src={icon3} className='defapng' alt="" />
                                </div>
                                <div className="threecol-desc">
                                    <h4>Group Ecosystem</h4>
                                    <p>From Pantomath Capital Advisors to The Wealth Company AIF, The Wealh Company Mutual Fund and ACMIIL, our group works in synergy to serve businesses, investors, individuals and institutions with precision, scale, and trust.</p>
                                </div>
                            </div>
                        </div>
                        <div className="newAboutbox">
                            <div className="three-col-item lightpink-bg">
                                <div className="threecol-itm-img">
                                    <img src={icon4} className='defapng' alt="" />
                                </div>
                                <div className="threecol-desc">
                                    <h4>Leadership & Values</h4>
                                    <p>Led by pioneers with global exposure and deep domestic roots, we believe in growth with governance—driven by ethics, excellence, and inclusive innovation.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="aboutus-vis-mison-sec topgap100">
                <div className="cust-container">
                    <div className="aboutus-vis-mis-inner-sec">
                        <div className="vision-wrapper">
                            <div className="vision-shadow"></div>

                            <div className="vision-card">
                                <div className="vision-content">
                                    <h3>Vision</h3>
                                    <p>To help progressive business houses scale-up beyond barriers and at the same time generate optimum wealth for investors.</p>
                                </div>

                                <div className="vision-icon">
                                    <img src={bulb} alt="" />
                                </div>
                            </div>

                        </div>
                        <div className="vision-wrapper">
                            <div className="vision-shadow"></div>
                            <div className="vision-card">
                                <div className="vision-content">
                                    <h3>Mission</h3>
                                    <p>To be a leading financial services conglomerate, progressing with values on the cornerstone of trust, transparency and robust governance.</p>
                                </div>

                                <div className="vision-icon">
                                    <img src={mission} alt="" />
                                </div>
                            </div>

                        </div>
                        <div className="vision-wrapper">
                            <div className="vision-shadow"></div>

                            <div className="vision-card">
                                <div className="vision-content">
                                    <h3>Founder's Quote</h3>
                                    <p>“Backed by our deep-rooted local reach and global preface, we are a leading private network aiding progressive business families with customized in-organic strategic support on one hand, and assisting leading investors with curated unexplored opportunities on the other hand.”</p>

                                    <h2 className='specialhead'>– Mahavir Lunawat, Group Founder</h2>
                                </div>
                            </div>

                        </div>
                        <div className="vision-wrapper">
                            <div className="vision-shadow"></div>

                            <div className="vision-card expvisioncard">
                                <div className="vision-icon">
                                    <img src={pantalogo} alt="" className='pantalogoimg' />
                                </div>
                                <div className="vision-content pantalogovisioncontent">
                                    <h3>Our Logo Explained</h3>
                                    <p>Our name and logo are a metaphor for the level of expertise and professionalism our team shares with our clients and stakeholders. The sun-rays in the letter ‘P’, the vision in ‘O’ and the progressive arrow signify comprehensiveness, clarity, energy, brightness, and progressiveness. </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="multileadfounder-sec topgap100">
                <div className="cust-container">
                    <div className="csr-layout">
                        <div className="csr-card">
                            <span className="io-tag text-white">CORPORATE SOCIAL RESPONSIBILITY</span>
                            <h2 className="common-sec-title text-white mb-3">Our Commitment</h2>

                            <p className="comon-desc text-white mb-2">April 30, 2025</p>
                            <p className="comon-desc text-white">Our CSR initiatives focus on education, healthcare, and environmental sustainability. We aim to deliver long-term impact by empowering communities and aligning with national development goals through structured and collaborative programs.</p>

                            <a href="#" className="hero-link comon-cta whitecta-link mt-3 mt-md-4">
                                <span>View CSR Policy</span>
                                <span className="arowbtnicn"><img src={branclrarow} /></span>
                            </a>
                        </div>

                        <div className="csr-images">
                            <img src={imgCenter} alt="Plant" className="plant-img" />
                        </div>

                    </div>
                </div>
            </section>

            <section className="about-tab-wrapper lightpink-bg topgap100">
                <div className="cust-container">
                    {/* ---------- TABS HEADER ---------- */}
                    <div className="about-tabs-header customizinghead">
                        <div className={`about-tab-item myaboutspecialtab ${activeTab === 1 ? "active" : ""}`}
                            onClick={() => setActiveTab(1)}>Driving Purpose. Building Bharat.</div>

                        <div className={`about-tab-item myaboutspecialtab ${activeTab === 2 ? "active" : ""}`}
                            onClick={() => setActiveTab(2)}>Integrated Capital. Enduring Value.</div>
                    </div>

                    {/* ---------- TAB CONTENT ---------- */}
                    <div className="about-tab-content">

                        {/* ---------- TAB 1 CONTENT ---------- */}
                        {activeTab === 1 && (
                            <div className="tab1-layout">
                                <div className="tab1-desc drivingpurpose">
                                    <div className="about-tab-heading">
                                        <h3 className="common-sec-title">Driving Purpose. Building Bharat.</h3>
                                    </div>
                                    <div className="about-tab-desc">
                                        <p>We are dedicated to driving India’s economic transformation by unlocking the potential of Bharat—underserved regions, emerging businesses, and grassroots enterprises. Through inclusive innovation, capital access, and advisory excellence, Pantomath Group aims to bridge the urban-rural divide, empower entrepreneurs, and build sustainable value chains across the nation.</p>
                                        <p>Our commitment goes beyond transactions—we invest in ideas, communities, and the India growth story that’s just beginning.
                                        </p>
                                    </div>

                                </div>

                                <div className="tab1-image">
                                    <img src={building2} alt="Building" />
                                </div>
                            </div>
                        )}

                        {/* ---------- TAB 2 CONTENT ---------- */}
                        {activeTab === 2 && (
                            <div className="tab1-layout">
                                <div className="tab1-desc drivingpurpose">
                                    <div className="about-tab-heading">
                                        <h3 className="common-sec-title">Integrated Capital. Enduring Value.</h3>
                                    </div>

                                    <div className="about-tab-desc">
                                        <p>These capabilities are not siloed — they converge. This convergence allows Pantomath to offer a rare full-stack capital experience: where entrepreneurs, issuers, investors, and institutions can access discovery, diligence, distribution, and digital rails within one unified ecosystem. From IPOs to AIFs, private placements to mutual funds, and early-stage origination to public market exits — the Group's architecture is designed to support capital at every inflection point.</p>

                                        <p>The Group's people infrastructure includes 500+ professionals across capital advisory, research, asset management, compliance, operations, and technology, drawn from India's top institutions and trained to think across market cycles. Its technology architecture is cloud-native, API-friendly, and embedded with AI/ML models for decision support, governance, and investor protection. Compliance and transparency are not add-ons — they are engineered into the operating DNA.</p>

                                        <p>Whether building India's next public market champions, scaling alternative investment frameworks, or digitizing how private capital moves — Pantomath exists to ensure that capital is not only mobilized, but meaningfully applied. In a world that rewards speed, Pantomath champions structure. In markets that chase momentum, it chooses discipline.</p>
                                    </div>

                                </div>
                                <div className="tab1-image">
                                    <img src={trophy} alt="" />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>


            <section className="integrated-sec topgap100">
                <div className="cust-container">
                    <div className="integrated-inner">
                        <h3 className="common-sec-title mb-2 mb-md-3">Integrated Financial Solutions Powered by Specialized Verticals</h3>
                        <p className="comon-desc">From public capital markets to private funds and retail investing, Pantomath Group delivers domain-specific value through its entities.</p>

                        <div className="three-col-inner">
                            <div className="myaboutthreecolinnercardcontainer">
                                <div className="newAboutbox">
                                    <div className="three-col-item lightpink-bg">
                                        <div className="threecol-itm-img">
                                            <img src={ifsic1} className='defapng' alt="" />
                                        </div>
                                        <div className="threecol-desc">
                                            <h4>Pantomath Capital</h4>
                                            <p>India’s leading mid-market Investment Bank specializing in IPOs, M&A, PE advisory, and strategic transactions with strong regulatory credibility.</p>

                                        </div>
                                        <a href="#" className="learn-more">
                                            Learn More <img src={branddigonalarw} />
                                        </a>
                                    </div>
                                </div>
                                <div className="newAboutbox">
                                    <div className="three-col-item lightpink-bg">
                                        <div className="threecol-itm-img">
                                            <img src={ifsic2} className='defapng' alt="" />
                                        </div>
                                        <div className="threecol-desc">
                                            <h4>Bharat Value Fund & IIOP</h4>
                                            <p>Alternate Investment Fund (AIF Cat II) empowering entrepreneurs and investors through curated private investment opportunities.</p>
                                        </div>
                                        <a href="https://www.wealthcompany.in/bvf" className="learn-more">
                                            Learn More <img src={branddigonalarw} />
                                        </a>
                                    </div>
                                </div>
                                <div className="newAboutbox">
                                    <div className="three-col-item lightpink-bg">
                                        <div className="threecol-itm-img">
                                            <img src={ifsic3} className='defapng' alt="" />
                                        </div>
                                        <div className="threecol-desc">
                                            <h4>The Wealth Company Mutual Fund</h4>
                                            <p>Reimagining mutual funds with a focus on Bharat—offering sectoral strategies, value-driven portfolios, and simplified investor access.</p>
                                        </div>
                                        <a href="https://www.wealthcompanyamc.in/" className="learn-more">
                                            Learn More <img src={branddigonalarw} />
                                        </a>
                                    </div>
                                </div>
                                <div className="newAboutbox">
                                    <div className="three-col-item lightpink-bg">
                                        <div className="threecol-itm-img">
                                            <img src={ifsic4} className='defapng' alt="" />
                                        </div>
                                        <div className="threecol-desc">
                                            <h4>ACMIIL</h4>
                                            <p>India's trusted capital markets platform with over four decades of expertise in institutional equities, stock broking, research, and wealth solutions, delivering disciplined execution, deep market access, and long-term value for investors.</p>
                                        </div>
                                        <a href="https://acmiilpms.com/" className="learn-more">
                                            Learn More <img src={branddigonalarw} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="panto-group-ecosystem topgap100">
                <div className="cust-container">
                    <div className="testimonials-header mb-3 mb-md-4">
                        <h3 className="common-sec-title">Pantomath Group Ecosystem</h3>
                        <a href="" className="hero-link comon-cta brandcolor">
                            <span>Explore Our Verticals</span>
                            <span className="arowbtnicn"><img src={branclrarow} /></span>
                        </a>
                    </div>
                    <p className="comon-desc">A unified network of domain-specific financial entities providing end-to-end investment solutions—built on a foundation of trust, innovation, and disciplined capital management to help investors unlock growth opportunities in Bharat’s evolving markets.</p>

                    <a href="" className="hero-link comon-cta brandcolor mobilevisible">
                        <span>Explore Our Verticals</span>
                        <span className="arowbtnicn"><img src={branclrarow} /></span>
                    </a>
                </div>
                <div className="logo-slider-wrapper">
                    <Swiper
                        modules={[Autoplay]}
                        slidesPerView={4}
                        slidesPerGroup={1}
                        spaceBetween={24}
                        loop={true}
                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                        }}
                        breakpoints={{
                            0: {
                                slidesPerView: 2.1,
                                spaceBetween:10
                            },
                            576: {
                                slidesPerView: 2.1,
                                spaceBetween:10
                            },
                            768: {
                                slidesPerView: 3,
                            },
                            1200: {
                                slidesPerView: 4,
                            },
                        }}
                        className="logo-swiper"
                    >
                        {icnArr.map((item, i) => (
                            <SwiperSlide className="logo-slide">
                                <img src={item.icon} alt="BVF" />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </section>
            <AboutusSwiperslide />

            <section className="meet-founder-sec topgap100">
                <div className="meetfounder-inner">
                    <div className="meetfounder-left">
                        <h3 className="common-sec-title text-white">Meet Our Founders</h3>
                        <p className="comon-desc text-white mt-3 mt-md-4">Visionaries behind Pantomath’s legacy and leadership</p>
                        <a href="/leadership" className="hero-link comon-cta whitecta-link mt-1 mt-md-4">
                            <span>View Full Leadership</span>
                            <span className="arowbtnicn"><img src={branclrarow} /></span>
                        </a>
                    </div>
                    <div className="meetfounder-right">
                        <div className="leader-card-grid">
                            {people.map((person, i) => (
                                <div className="leaderscard" onClick={() => handleOpen(person)} style={{ cursor: 'pointer' }}>
                                    <div className="leader-prof-image">
                                        <img
                                            src={person.img}
                                            alt={person.name}
                                            className="leader-image"
                                        />
                                    </div>
                                    <div className="leader-desc">
                                        <div className="leadnameandlinkedin">
                                            <h3>
                                                {person.name}
                                                <img src={diagnalarw} alt="" />
                                            </h3>

                                            {person.linkedin && (
                                                <a
                                                    href={person.linkedin}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="leader-linkedin"
                                                >
                                                    <img src={linkdin} alt="LinkedIn" />
                                                </a>
                                            )}
                                        </div>

                                        <p>{person.title}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            {/* founder modal  */}
            <Modal open={open} onClose={handleClose}>
                <Box
                    className="leadership-modalbox"
                    sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        // width: { xs: '90%', sm: 500 },
                        bgcolor: 'background.paper',
                        borderRadius: 3,
                        boxShadow: 24,
                        p: 3,
                        outline: 'none'
                    }}
                >
                    <div className="leader-modal-closebtn">
                        <button className='leadermodalclose-btn' onClick={handleClose}>
                            <img src={closeicn} />
                        </button>
                    </div>


                    {selectedLeader && (
                        <div className='leader-modal-container'>
                            <div className="leader-modal-per-imag">
                                <img
                                    src={selectedLeader.img}
                                    alt={selectedLeader.name}
                                    className='leader-modal-image'
                                />
                            </div>
                            <div className='leader-modal-content'>
                                <div className='leader-modal-header'>
                                    <div className='leader-modal-title'>
                                        <h2>{selectedLeader.name}</h2>
                                        <span>{selectedLeader.title}</span>
                                    </div>
                                    <div>
                                        {selectedLeader.linkedin && (
                                            <a
                                                href={selectedLeader.linkedin}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="leader-linkedin"
                                            >
                                                <img src={linkdin} alt="LinkedIn" />
                                            </a>
                                        )}
                                    </div>
                                </div>
                                <p>{selectedLeader.desc}</p>
                            </div>
                        </div>
                    )}
                </Box>
            </Modal>

            <section className="testimonials-sec topgap100 bottomgap100">
                <div className="cust-container">

                    <div className="testimonials-header">
                        <h3 className="common-sec-title">Testimonials</h3>
                        <a href="" className="hero-link comon-cta brandcolor d-inline-flex">
                            <span>View All</span>
                            <span className="arowbtnicn"><img src={branclrarow} /></span>
                        </a>
                    </div>

                    <div className="testimonials-grid">
                        {testimonials.map((t, i) => (
                            <div className="testimonial-card lightpink-bg" key={i} >
                                <div className="thumb-wrapper">
                                    <img src={t.img} alt={t.name} className="testimonial-img" />

                                    {/* Play Button */}
                                    <button
                                        className="play-btn"
                                        onClick={() => setActiveVideo(t.video)}
                                    >
                                        <img src={whiteplybtn} />
                                    </button>
                                </div>

                                <div className="testimonial-info">
                                    <h4>{t.name}</h4>
                                    <p>{t.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ---- Video Popup ---- */}
            {activeVideo && (
                <div className="textimonial-vdo-popup video-popup" onClick={() => setActiveVideo(null)}>
                    <div className="testimonial-video-box" onClick={(e) => e.stopPropagation()}>
                        <button className="close-btn" onClick={() => setActiveVideo(null)}>
                            ✕
                        </button>
                        <video src={activeVideo} controls autoPlay />
                        {/* <iframe
                            src={`${activeVideo}?autoplay=1`}
                            allow="autoplay; encrypted-media"
                            allowFullScreen
                            title="Testimonial Video"
                        /> */}
                    </div>
                </div>
            )}

        </>
    )
}

export default About