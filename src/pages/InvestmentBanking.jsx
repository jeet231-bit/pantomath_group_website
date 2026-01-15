import React from 'react'
import { useState, useRef } from "react";
import "swiper/css";
import "swiper/css/navigation";
// import '../assets/css/myfinalecss.css'
import imgstruct from '../assets/images/investbank/investstruct.webp';
import branclrarow from "../assets/images/home/branclrarow.svg";
import investkeyhigh from '../assets/images/investbank/invest-key-highl.webp';
import grow from '../assets/images/investbank/grow.svg';
import hand from '../assets/images/investbank/capital.svg';
import people from '../assets/images/investbank/buysell.svg';
import handshake from '../assets/images/investbank/pmstructre.svg';
import cycle from '../assets/images/investbank/reaserchanly.svg';
import puzzle from '../assets/images/investbank/sebi.svg';

import pantologo from '../assets/images/investbank/pantologo.svg';
import pantologowhite from '../assets/images/investbank/panotwhite.svg';
import equilogo from '../assets/images/investbank/equigini.svg';
import equigiwhite from '../assets/images/investbank/equigiwhite.svg';
import InvestmentBankCovrage from '../components/InvestmentBankCovrage';

const InvestmentBanking = () => {
    const [activeTab, setActiveTab] = useState(1);
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const [hovered, setHovered] = useState(false);
    const [hovered2, setHovered2] = useState(false);

    return (
        <>
            <section className="innerbannercontactus innerbaninvest-banking first-section">
                <div className="cust-container">
                    <div className="banniner-title">
                        <h1>Investment Banking</h1>
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item">
                                <a href="/">Home</a>
                            </li>
                            <li className="breadcrumb-item">
                                <a href="/businessverticals">Business Verticals</a>
                            </li>
                            <li className="breadcrumb-item">Investment Banking</li>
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
                                    Structuring Growth,<br /> Scaling Capital
                                </h2>
                                <p className="comon-desc">We provide end-to-end investment banking solutions to mid-market enterprises across public and private capital markets. Our focus spans IPOs, M&A, PE transactions, and strategic advisory with deep regulatory and sectoral expertise.</p>

                                <a href="" className="hero-link comon-cta brandcolor mt-3">
                                    <span>Speak to Our IB Team</span>
                                    <span className="arowbtnicn"><img src={branclrarow} /></span>
                                </a>
                            </div>
                        </div>
                        <div className="right-col">
                            <img src={imgstruct} alt="slide visual" />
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

            <section className="our-platform-sec-inv-bank topgap100">
                <div className="cust-container">
                    <h2 className="common-sec-title">Our Platforms</h2>
                    <div className="capital-cards-container">
                        <div className="capital-card" onMouseEnter={() => setHovered(true)}
                                    onMouseLeave={() => setHovered(false)} >
                            <div className="capital-card-img">
                                <img src={hovered ? pantologowhite : pantologo} alt="icon"/>
                            </div>
                            <div className="capital-card-desc">
                                <h3>Capital Advisory</h3>

                                <p>Distinguished by discovery-led capital formation, regulatory precision, and deep founder alignment, Pantomath Capital has completed over 150 transactions. With a sector-agnostic, research-backed approach, it supports high-growth, mid-market companies in navigating public markets with clarity, compliance, and conviction.</p>
                            </div>
                            <a href="#" className="capital-link">Visit Website</a>
                        </div>
                        <div className="capital-card" onMouseEnter={() => setHovered2(true)}
                                    onMouseLeave={() => setHovered2(false)} >
                            <div className="capital-card-img">
                                <img src={hovered2 ? equigiwhite : equilogo} alt="icon"/>
                            </div>

                            <div className="capital-card-desc">
                                <h3>Private Markets Platform</h3>

                                <p>EquiGini is a digital-first investment banking interface, curating high-quality deal flow and enabling faster execution through real-time intelligence.</p>

                            </div>

                            <a href="#" className="capital-link">Explore Equigini</a>
                        </div>
                    </div>
                </div>
            </section>

            <InvestmentBankCovrage/>


        </>
    )
}
export default InvestmentBanking;