import React from 'react'
import { useState } from "react";
import arowIcn from "../assets/images/about/anchorarw.png";
import diagnalarw from "../assets/images/about/diagnalarw.png";
import whitedigarr from "../assets/images/about/whitedigarr.svg";
import testimitem1 from "../assets/images/about/testimitem1.jpg";
import testiv1 from "../assets/images/about/testiv1.mp4";
import whiteplybtn from "../assets/images/about/whiteplybtn.png";
import building from '../assets/images/about/building1b.png'
import icon from '../assets/images/about/Icon.png'
import iconwht from '../assets/images/about/IconWht.png'
import icon2 from '../assets/images/about/xyz.svg'
import icon2b from '../assets/images/about/stockssvg.png'
import icon3 from '../assets/images/about/group-ecosystem.svg'
import icon3b from '../assets/images/about/icon3b.png'
import icon4 from '../assets/images/about/leadership.svg'
import icon4b from '../assets/images/about/icon4b.png'
import plant from '../assets/images/about/plant.jpg'
import typing from '../assets/images/about/typing.jpg'
import book from '../assets/images/about/book.jpg'
import building2 from '../assets/images/about/Building2.jpg'
import trophy from '../assets/images/about/trophy.png'
import fund from '../assets/images/about/fund.svg'
import fundhov from '../assets/images/about/fundhov.svg'
import mutualfund from '../assets/images/about/mutualfund.svg'
import mutualfundhov from '../assets/images/about/mutualfundhov.svg'
import pantomapcap from '../assets/images/about/pantomathcap.svg'
import pantocaphov from '../assets/images/about/pantocaphov.svg'
import bulb from '../assets/images/about/glowingbulb.png'
import mission from '../assets/images/about/mission.png'
import pantalogo from '../assets/images/about/pantalogo.png'
import '../assets/css/myfinalecss.css'

const About = () => {
    const [activeTab, setActiveTab] = useState(1);
    const [activeVideo, setActiveVideo] = useState(null);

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
            img: testimitem1,
            video: testiv1
        },
        {
            name: "Sukhwinder Singh",
            role: "Internationally acclaimed Singer, Music Composer and Performer",
            img: testimitem1,
            video: testiv1
        }
    ];

    return (
        <>
            <section className="aboutinnerbanner">
                <div className="cust-container">
                    <div className="banniner-title">
                        <h1>About Us</h1>
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item"><a href="/">Home</a></li>
                            <li className="breadcrumb-item">About Us</li>
                        </ul>
                    </div>
                </div>
            </section>


            <div class="slide-content-wrapper">

                <div class="right-col newAbout">
                    <img
                        src={building}
                        alt="slide visual"
                    />
                </div>
                <div class="left-col">
                    <div class="left-col-inner aboutleftcolinner">
                        <h1>Who we are</h1>

                        <p>
                            India’s most integrated & fastest growing mid-market financial services group, built for Bharat & Beyond.
                        </p>
                        <p>
                            Pantomath Group is a diversified financial institution built on the conviction that capital, when deployed with insight and intent, can shape enduring institutions and catalyze meaningful economic progress. Founded by Mahavir Lunawat and Madhu Lunawat, the Group brings together institutional discipline with entrepreneurial drive.
                        </p>
                        <p>
                            At Pantomath, we don’t just manage capital—we build enduring partnerships with entrepreneurs, HNIs, and family offices who are shaping the future. For us, your ambition is personal—and so is our commitment to help it thrive.
                        </p>

                        <div className="aboutnavigat">
                            <a className='newAnchor' href="#">Explore Pantomath Group</a>
                            <img src={icon} alt="" />
                        </div>
                    </div>
                </div>
            </div>



            <section className="threecol-sec">
                <div className="cust-container">
                    <div className="three-col-inner">
                        <div className="row">
                            <div className="col-md-4 newAboutbox">
                                <div className="three-col-item lightpink-bg newAboutboxdes">
                                    <div className="threecol-itm-img">
                                        <img src={icon2} className='defapng' alt="" />
                                        <img src={icon2b} className='hovepng' alt="" />
                                    </div>
                                    <div className="threecol-desc">
                                        <h4>Our Business</h4>
                                        <p>A diversified financial powerhouse—offering integrated solutions across the capital markets and wealth value chain with regulatory licenses spanning SEBI, BSE, NSE, and IRDA.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 newAboutbox">
                                <div className="three-col-item lightpink-bg newAboutboxdes">
                                    <div className="threecol-itm-img">
                                        <img src={icon3} className='defapng' alt="" />
                                        <img src={icon3b} className='hovepng' alt="" />
                                    </div>
                                    <div className="threecol-desc">
                                        <h4>Group Ecosystem</h4>
                                        <p>From Pantomath Capital Advisors to TWC AIF and ACMIIL, our group of entities work in synergy to serve businesses, investors, and institutions with precision, scale, and trust.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 newAboutbox">
                                <div className="three-col-item lightpink-bg newAboutboxdes">
                                    <div className="threecol-itm-img">
                                        <img src={icon4} className='defapng' alt="" />
                                        <img src={icon4b} className='hovepng' alt="" />
                                    </div>
                                    <div className="threecol-desc">
                                        <h4>Leadership & Values</h4>
                                        <p>Led by pioneers with global exposure and deep domestic roots, we believe in growth with governance—driven by ethics, excellence, and inclusive innovation.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="vision-wrapper">
                <div className="vision-shadow"></div>

                <div className="vision-card">
                    <div className="vision-content">
                        <h3>Vision</h3>
                        <p>
                            To help progressive business houses scale-up beyond barriers and
                            at the same time generate optimum wealth for investors.
                        </p>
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
                        <p>
                            To be a leading financial services conglomerate, progressing with values on the cornerstone of trust, transparency and robust governance.
                        </p>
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
                        <p>
                            “Backed by our deep-rooted local reach and global preface, we are a leading private network aiding progressive business families with customized in-organic strategic support on one hand, and assisting leading investors with curated unexplored opportunities on the other hand.”
                        </p>

                        <h2 className='specialhead'>
                            – Mahavir Lunawat, Group Founder
                        </h2>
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
                        <p>
                            Our name and logo are a metaphor for the level of expertise and professionalism our team shares with our clients and stakeholders. The sun-rays in the letter ‘P’, the vision in ‘O’ and the progressive arrow signify comprehensiveness, clarity, energy, brightness, and progressiveness.
                        </p>
                    </div>
                </div>

            </div>



            <section className="csr-wrapper cust-container .cust-containering">
                <div className="csr-container mx-auto">

                    <div className="csr-layout">

                        {/* Left Text Card */}
                        <div className="csr-card">
                            <div className="csr-card-inner">
                                <small className="text-uppercase text-white">
                                    Corporate Social Responsibility
                                </small>

                                <h2 className="text-white mt-3">
                                    Our Commitment
                                </h2>

                                <p className="mt-4 small text-white">
                                    April 30, 2025
                                    <br /><br />
                                    Our CSR initiatives focus on education, healthcare, and
                                    environmental sustainability. We aim to deliver long-term
                                    impact by empowering communities and aligning with national
                                    development goals through structured and collaborative programs.
                                </p>

                                <a href="#" className="text-white fw-medium text-decoration-none">
                                    View CSR Policy {<img src={iconwht}/>}
                                </a>
                            </div>
                        </div>

                        {/* Images */}
                        <div className="csr-images">

                            <img
                                src={plant}
                                alt="Plant"
                                className="plant-img"
                            />

                            <div className="right-images">
                                <img
                                    src={typing}
                                    alt="Healthcare"
                                    className="health-img"
                                />

                                <img
                                    src={book}
                                    alt="Book"
                                    className="book-img"
                                />
                            </div>

                        </div>

                    </div>
                </div>
            </section>




            <section className="about-tab-wrapper lightpink-bg">
                {/* ---------- TABS HEADER ---------- */}
                <div className="about-tabs-header customizinghead">
                    <div className={`about-tab-item ${activeTab === 1 ? "active" : ""}`}
                        onClick={() => setActiveTab(1)}>Driving Purpose. Building Bharat.</div>

                    <div className={`about-tab-item ${activeTab === 2 ? "active" : ""}`}
                        onClick={() => setActiveTab(2)}>Integrated Capital. Enduring Value.</div>
                </div>

                {/* ---------- TAB CONTENT ---------- */}
                <div className="about-tab-content">

                    {/* ---------- TAB 1 CONTENT ---------- */}
                    {activeTab === 1 && (
                        <div className="tab1-layout">
                            <div className="tab1-desc commcon-head drivingpurpose">
                                <h3 className="pinktitle buildheaddr">Driving Purpose. Building Bharat.</h3>
                                <p>We are dedicated to driving India’s economic transformation by unlocking the potential of Bharat—underserved regions, emerging businesses, and grassroots enterprises. Through inclusive innovation, capital access, and advisory excellence, Pantomath Group aims to bridge the urban-rural divide, empower entrepreneurs, and build sustainable value chains across the nation. <br />
                                    Our commitment goes beyond transactions—we invest in ideas, communities, and the India growth story that’s just beginning.
                                </p>
                            </div>

                            <div className="tab1-image">
                                <img
                                    src={building2}
                                    alt="Building"
                                />
                            </div>
                        </div>
                    )}

                    {/* ---------- TAB 2 CONTENT ---------- */}
                    {activeTab === 2 && (
                        <div className="tab2-layout">
                            <div className="tab1-desc tab2-desc commcon-head integracapdesc">
                                <h3 className="pinktitle">Integrated Capital. Enduring Value.</h3>
                                <div className="containthreepara">

                                    <p>These capabilities are not siloed — they converge. This convergence allows Pantomath to offer a rare full-stack capital experience: where entrepreneurs, issuers, investors, and institutions can access discovery, diligence, distribution, and digital rails within one unified ecosystem. From IPOs to AIFs, private placements to mutual funds, and early-stage origination to public market exits — the Group's architecture is designed to support capital at every inflection point.</p>

                                    <p>The Group's people infrastructure includes 500+ professionals across capital advisory, research, asset management, compliance, operations, and technology, drawn from India's top institutions and trained to think across market cycles. Its technology architecture is cloud-native, API-friendly, and embedded with AI/ML models for decision support, governance, and investor protection. Compliance and transparency are not add-ons — they are engineered into the operating DNA.</p>

                                    <p>Whether building India's next public market champions, scaling alternative investment frameworks, or digitizing how private capital moves — Pantomath exists to ensure that capital is not only mobilized, but meaningfully applied. In a world that rewards speed, Pantomath champions structure. In markets that chase momentum, it chooses discipline.</p>
                                </div>

                            </div>
                            <div className="tab2-img">
                                <img src={trophy} alt="" />
                            </div>
                        </div>
                    )}

                </div>
            </section>


            <section className="integrated-sec ">
                <div className="cust-container">
                    <div className="integrated-inner">
                        <div class="commcon-head common48-head">
                            <h3>Integrated Financial Solutions Powered by Specialized Verticals</h3>
                            <p>From public capital markets to private funds and retail investing, Pantomath Group delivers domain-specific value through its entities.</p>
                        </div>

                        <div className="three-col-inner">
                            <div className="row">
                                <div className="col-md-4 newAboutbox">
                                    <div className="three-col-item lightpink-bg newAboutboxdes">
                                        <div className="threecol-itm-img">
                                            <img src={pantomapcap} className='defapng' alt="" />
                                            <img src={pantocaphov} className='hovepng' alt="" />
                                        </div>
                                        <div className="threecol-desc">
                                            <h4>Our Business</h4>
                                            <p>A diversified financial powerhouse—offering integrated solutions across the capital markets and wealth value chain with regulatory licenses spanning SEBI, BSE, NSE, and IRDA.</p>
                                            <p className='my-diagonal-arr'>
                                                <a className='defapng' href="/">Learn more <img className='defapng' src={diagnalarw} alt="" /></a>
                                                <a className='hovepng' href="/">Learn more <img className='hovepng' src={whitedigarr} alt="" /></a>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-4 newAboutbox">
                                    <div className="three-col-item lightpink-bg newAboutboxdes">
                                        <div className="threecol-itm-img">
                                            <img src={fund} className='defapng' alt="" />
                                            <img src={fundhov} className='hovepng' alt="" />
                                        </div>
                                        <div className="threecol-desc">
                                            <h4>Pantomath Capital</h4>
                                            <p>India’s leading mid-market Investment Bank specializing in IPOs, M&A, PE advisory, and strategic transactions with strong regulatory credibility.</p>
                                            <p className='my-diagonal-arr'>
                                                <a className='defapng' href="/">Learn more <img className='defapng' src={diagnalarw} alt="" /></a>
                                                <a className='hovepng' href="/">Learn more <img className='hovepng' src={whitedigarr} alt="" /></a>
                                            </p>

                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-4 newAboutbox">
                                    <div className="three-col-item lightpink-bg newAboutboxdes">
                                        <div className="threecol-itm-img">
                                            <img src={mutualfund} className='defapng' alt="" />
                                            <img src={mutualfundhov} className='hovepng' alt="" />
                                        </div>
                                        <div className="threecol-desc">
                                            <h4>Leadership & Values</h4>
                                            <p>Led by pioneers with global exposure and deep domestic roots, we believe in growth with governance—driven by ethics, excellence, and inclusive innovation.</p>
                                            <p className='my-diagonal-arr'>
                                               <a className='defapng' href="/">Learn more <img className='defapng' src={diagnalarw} alt="" /></a>
                                                <a className='hovepng' href="/">Learn more <img className='hovepng' src={whitedigarr} alt="" /></a>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="testimonials-sec">
                <div className="cust-container">

                    <div className="testimonials-header commcon-head common48-head">
                        <h3>Testimonials</h3>
                        <a className="view-all-comon-head-btn" href="/">View All <img src={arowIcn} alt="" /></a>
                    </div>

                    <div className="testimonials-grid">
                        {testimonials.map((t, i) => (
                            <div className="testimonial-card" key={i}>
                                <div className="thumb-wrapper">
                                    <img src={t.img} alt={t.name} className="testimonial-img" />

                                    {/* Play Button */}
                                    <button
                                        className="play-btn"
                                        onClick={() => setActiveVideo(t.video)}
                                    >
                                        <img src={whiteplybtn} alt="" />
                                    </button>
                                </div>

                                <div className="testimonial-info lightpink-bg">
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