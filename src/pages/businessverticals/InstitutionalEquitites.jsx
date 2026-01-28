import React from 'react'
import { useState, useRef } from "react";
import "swiper/css";
import "swiper/css/navigation";
import herobiz from '../../assets/images/investbank/institutionalequitiesbanner1.webp';
import branclrarow from "../../assets/images/home/branclrarow.svg";
import investkeyhigh from '../../assets/images/investbank/invest-key-highl1.webp';
import grow from '../../assets/images/investbank/grow.svg';
import hand from '../../assets/images/investbank/capital.svg';
import people from '../../assets/images/investbank/buysell.svg';
import handshake from '../../assets/images/investbank/pmstructre.svg';
import cycle from '../../assets/images/investbank/reaserchanly.svg';
import puzzle from '../../assets/images/investbank/sebi.svg';

import acmfinlogo from '../../assets/images/investbank/acmfin.svg';
import InvestmentBankCovrage from '../../components/InvestmentBankCovrage';

const InstitutionalEquitites = () => {
    const [activeTab, setActiveTab] = useState(1);
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const [hovered, setHovered] = useState(false);
    const [hovered2, setHovered2] = useState(false);

    return (
        <>
            <section className="innerbannercontactus innerbaninstitutional-equities first-section">
                <div className="cust-container">
                    <div className="banniner-title">
                        <h1>Institutional Equities</h1>
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item">
                                <a href="/">Home</a>
                            </li>
                            <li className="breadcrumb-item">
                                <a href="/businessverticals">Business Verticals</a>
                            </li>
                            <li className="breadcrumb-item">Institutional Equities</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="innerpage-des-blk topgap100 lightpinkbg">
                <div className="cust-container">
                    <div className="slide-content-wrapper">
                        <div className="left-col">
                            <div className="left-col-inner">
                                <h2 className="common-sec-title">
                                    Midcap Market Access, Institutional Confidence
                                </h2>
                                <p className="comon-desc">Our institutional equities offering provides access to high-conviction research, technical coverage, and corporate access across India's fast-growing midcap universe. We serve mutual funds, insurers, and family offices with customized execution and insights.</p>

                                <a href="" className="hero-link comon-cta brandcolor mt-3">
                                    <span>Access Our Research</span>
                                    <span className="arowbtnicn"><img src={branclrarow} /></span>
                                </a>
                            </div>
                        </div>
                        <div className="right-col">
                            <img src={herobiz} alt="slide visual" />
                        </div>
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
                                        60+ active
                                    </h3>
                                    <p className="highlight-desc">
                                        Institutional clients onboarded
                                    </p>
                                </div>
                            </div>

                            <div className="highlight-card">
                                <img src={hand} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        40+ Years
                                    </h3>
                                    <p className="highlight-desc">
                                        Of Institutional Equities expertise
                                    </p>
                                </div>
                            </div>
                            <div className="highlight-card">
                                <img src={people} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        IPO & Pre-IPO
                                    </h3>
                                    <p className="highlight-desc">
                                        Bookbuilding Support
                                    </p>
                                </div>
                            </div>

                            <div className="highlight-card">
                                <img src={handshake} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        Exclusive research
                                    </h3>
                                    <p className="highlight-desc">
                                        On midcap breakout stories
                                    </p>
                                </div>
                            </div>

                            <div className="highlight-card">
                                <img src={cycle} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        Deep Institutional Research Expertise
                                    </h3>
                                    <p className="highlight-desc">
                                        For rigorous analysis & bespoke equity solutions
                                    </p>
                                </div>
                            </div>

                            <div className="highlight-card">
                                <img src={puzzle} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        Continuous Research Flow
                                    </h3>
                                    <p className="highlight-desc">
                                        Regular delivery of high‑quality, in‑house insights
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="our-platform-sec-inv-bank topgap100">
                <div className="cust-container">
                    <h2 className="common-sec-title">Business Vertical</h2>
                    <div className="capital-cards-container">
                        <div className="capital-card" onMouseEnter={() => setHovered(true)}
                                    onMouseLeave={() => setHovered(false)} >
                            <div className="capital-card-img">
                                <img src={acmfinlogo} alt="ACMFSL" />
                            </div>
                            <div className="capital-card-desc">
                                <h3>Institutional Desk</h3>

                                <p>A legacy institution with over four decades of investor trust and a wide national franchise of 200+ offices, ACMIIL provides equity, derivatives, fixed income, PMS, and mutual fund access to a broad investor base, supported by robust research and digital tools.</p>

                                <p>It also houses a seasoned Institutional Research team that delivers actionable insights to institutional investors across sectors, strengthening the Group's market intelligence capabilities.</p>
                            </div>
                            <a
                                href="http://www.acmfsl.com/"
                                className="capital-link"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Visit Website
                            </a>
                        </div>
                        
                    </div>
                </div>
            </section>

            <InvestmentBankCovrage/>


        </>
    )
}
export default InstitutionalEquitites;