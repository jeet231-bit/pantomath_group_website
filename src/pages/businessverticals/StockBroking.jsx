import React from 'react'
import { useState, useRef } from "react";
import "swiper/css";
import "swiper/css/navigation";
import herobiz from '../../assets/images/investbank/stockbrokingbanner1.webp';
import branclrarow from "../../assets/images/home/branclrarow.svg";
import investkeyhigh from '../../assets/images/investbank/invest-key-highl.webp';
import grow from '../../assets/images/investbank/grow.svg';
import hand from '../../assets/images/investbank/capital.svg';
import people from '../../assets/images/investbank/buysell.svg';
import handshake from '../../assets/images/investbank/pmstructre.svg';
import cycle from '../../assets/images/investbank/reaserchanly.svg';
import puzzle from '../../assets/images/investbank/sebi.svg';

import investzlogo from '../../assets/images/investbank/investzlogo.svg';
import InvestmentBankCovrage from '../../components/InvestmentBankCovrage';

const StockBroking = () => {
    const [activeTab, setActiveTab] = useState(1);
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const [hovered, setHovered] = useState(false);
    const [hovered2, setHovered2] = useState(false);

    return (
        <>
            <section className="innerbannercontactus innerbanstock-broking first-section">
                <div className="cust-container">
                    <div className="banniner-title">
                        <h1>Stock Broking</h1>
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item">
                                <a href="/">Home</a>
                            </li>
                            <li className="breadcrumb-item">
                                <a href="/businessverticals">Business Verticals</a>
                            </li>
                            <li className="breadcrumb-item">Stock Broking</li>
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
                                    Comprehensive Trading Access, Seamless Execution
                                </h2>
                                <p className="comon-desc">We offer a unified broking and investment platform combining advisory access, multi-asset trading, and fully digital onboarding. Our infrastructure powers investors across equity, derivatives, mutual funds, bonds, and more.</p>

                                <a href="" className="hero-link comon-cta brandcolor mt-3">
                                    <span>Open a Trading Account</span>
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
                                        450+ franchise
                                    </h3>
                                    <p className="highlight-desc">
                                        Partner across the nation
                                    </p>
                                </div>
                            </div>

                            <div className="highlight-card">
                                <img src={hand} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        300,000+
                                    </h3>
                                    <p className="highlight-desc">
                                        Investors Served
                                    </p>
                                </div>
                            </div>
                            <div className="highlight-card">
                                <img src={people} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        Multi-Asset Access
                                    </h3>
                                    <p className="highlight-desc">
                                        Equities, IPOs, Mutual Funds
                                    </p>
                                </div>
                            </div>

                            <div className="highlight-card">
                                <img src={handshake} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        SEBI-registered
                                    </h3>
                                    <p className="highlight-desc">
                                        Full-service broking platform
                                    </p>
                                </div>
                            </div>

                            <div className="highlight-card">
                                <img src={cycle} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        Unified Stack
                                    </h3>
                                    <p className="highlight-desc">
                                        Retail + institutional onboarding
                                    </p>
                                </div>
                            </div>

                            <div className="highlight-card">
                                <img src={puzzle} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        Real-time Analysis
                                    </h3>
                                    <p className="highlight-desc">
                                        Portfolio tracking & automated servicing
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
                        <div className="capital-card">
    <div className="capital-card-img">
        <img src={investzlogo} alt="Investmentz Platform" />
    </div>

    <div className="capital-card-desc">
        <h3>Investmentz</h3>

        <p>
            Investmentz brings the legacy of  Asit C. Mehta Investment Interrmediates Limited, online, digital first experience. Advising enterprises and institutional investors with bespoke, insight-led strategies and disciplined execution across IPOs, M&A, private capital and corporate finance, delivering deep market access, trusted advisory and consistent long-term value creation.
        </p>
    </div>

    <a
        href="https://www.investmentz.com/"
        className="capital-link"
        target="_blank"
        rel="noopener noreferrer"
    >
        Visit Platform
    </a>
</div>

                        
                    </div>
                </div>
            </section>

            <InvestmentBankCovrage/>


        </>
    )
}
export default StockBroking;