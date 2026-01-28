import React from 'react'
import { useState, useRef } from "react";
import "swiper/css";
import "swiper/css/navigation";
import herobiz from '../../assets/images/investbank/fintechaibanner1.webp';
import branclrarow from "../../assets/images/home/branclrarow.svg";
import investkeyhigh from '../../assets/images/investbank/invest-key-highl.webp';
import grow from '../../assets/images/investbank/grow.svg';
import hand from '../../assets/images/investbank/capital.svg';
import people from '../../assets/images/investbank/buysell.svg';
import handshake from '../../assets/images/investbank/pmstructre.svg';
import cycle from '../../assets/images/investbank/reaserchanly.svg';
import puzzle from '../../assets/images/investbank/sebi.svg';

import leadlogo from '../../assets/images/investbank/lead.svg';
import analystlogo from '../../assets/images/investbank/anly2.svg';
import grexlogo from '../../assets/images/investbank/grx.svg';
import equilogo from '../../assets/images/investbank/equigini.svg';
import equigiwhite from '../../assets/images/investbank/equigiwhite.svg';
import InvestmentBankCovrage from '../../components/InvestmentBankCovrage';

const FintechAi = () => {
    const [activeTab, setActiveTab] = useState(1);
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const [hovered, setHovered] = useState(false);
    const [hovered2, setHovered2] = useState(false);

    return (
        <>
            <section className="innerbannercontactus innerbanfintech-ai first-section">
                <div className="cust-container">
                    <div className="banniner-title">
                        <h1>Fintech & AI</h1>
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item">
                                <a href="/">Home</a>
                            </li>
                            <li className="breadcrumb-item">
                                <a href="/businessverticals">Business Verticals</a>
                            </li>
                            <li className="breadcrumb-item">Fintech & AI</li>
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
                                    Transforming Finance Through Intelligence & Automation
                                </h2>
                                <p className="comon-desc">Our fintech platforms like Leadzen.ai, Analystt.ai, and Grex are redefining how data, insights, and capital interact. Designed to empower investors, entrepreneurs, and institutions, these platforms blend technology with domain knowledge.</p>

                                <a href="" className="hero-link comon-cta brandcolor mt-3">
                                    <span>Explore</span>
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
                                        1,000+
                                    </h3>
                                    <p className="highlight-desc">
                                        Data points analysed per entity
                                    </p>
                                </div>
                            </div>

                            <div className="highlight-card">
                                <img src={hand} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        4+ Platforms
                                    </h3>
                                    <p className="highlight-desc">
                                        Unique, AI-driven in-house platforms
                                    </p>
                                </div>
                            </div>
                            <div className="highlight-card">
                                <img src={people} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        Fully Automated
                                    </h3>
                                    <p className="highlight-desc">
                                        Outreach, enrichment and scoring
                                    </p>
                                </div>
                            </div>

                            <div className="highlight-card">
                                <img src={handshake} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        Platform Demonstrations & POC
                                    </h3>
                                    <p className="highlight-desc">
                                        Use‑case driven by real‑world case studies
                                    </p>
                                </div>
                            </div>

                            <div className="highlight-card">
                                <img src={cycle} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        Industry & Regulatory Validations
                                    </h3>
                                    <p className="highlight-desc">
                                        Compliance‑aligned processes & industry‑standard certifications
                                    </p>
                                </div>
                            </div>

                            <div className="highlight-card">
                                <img src={puzzle} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        Security Enhancements
                                    </h3>
                                    <p className="highlight-desc">
                                        API integrations and investor CRM workflows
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

            {/* Leadzen */}
            <div className="capital-card">
                <div className="capital-card-img" style={{ marginBottom: "14px" }}>
                    <img src={leadlogo} alt="Leadzen" style={{ maxWidth: "120px" }} />
                </div>

                <div className="capital-card-desc">
                    <span className="platform-tag">AI Lead Intelligence</span>
                    <h3>Leadzen.ai</h3>
                    <p>
                        An AI-driven lead discovery engine that automates top-of-funnel
                        outreach using verified contacts, LinkedIn integration, and
                        real-time enrichment.
                    </p>
                </div>

                <a
                    href="https://leadzen.ai/"
                    className="capital-link"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Visit Leadzen
                </a>
            </div>

            {/* Analystt */}
            <div className="capital-card">
                <div className="capital-card-img" style={{ marginBottom: "14px" }}>
                    <img src={analystlogo} alt="Analystt" style={{ maxWidth: "120px" }} />
                </div>

                <div className="capital-card-desc">
                    <span className="platform-tag">AI Due Diligence</span>
                    <h3>Analystt.ai</h3>
                    <p>
                        Aggregates 1,000+ entity-level data points across 500+ sources
                        to deliver diligence reports, compliance flags, and financial
                        benchmarking insights.
                    </p>
                </div>

                <a
                    href="https://analystai.ai/"
                    className="capital-link"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Visit Analystt
                </a>
            </div>

            {/* Grex */}
            <div className="capital-card">
                <div className="capital-card-img" style={{ marginBottom: "14px" }}>
                    <img src={grexlogo} alt="Grex" style={{ maxWidth: "120px" }} />
                </div>

                <div className="capital-card-desc">
                    <span className="platform-tag">Private Markets Infrastructure</span>
                    <h3>Grex</h3>
                    <p>
                        India’s first blockchain-enabled private securities platform,
                        enabling regulated capital raising and investor relationship
                        management for unlisted companies.
                    </p>
                </div>

                <a
                    href="https://grexaim.com/"
                    className="capital-link"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Visit Grex
                </a>
            </div>

            {/* EquiGini */}
            <div
                className="capital-card"
                onMouseEnter={() => setHovered2(true)}
                onMouseLeave={() => setHovered2(false)}
            >
                <div className="capital-card-img" style={{ marginBottom: "14px" }}>
                    <img
                        src={hovered2 ? equigiwhite : equilogo}
                        alt="EquiGini"
                        style={{ maxWidth: "120px" }}
                    />
                </div>

                <div className="capital-card-desc">
                    <span className="platform-tag">Private Markets Platform</span>
                    <h3>EquiGini</h3>
                    <p>
                        A digital-first investment banking interface that curates
                        high-quality deal flow and enables faster execution through
                        real-time intelligence.
                    </p>
                </div>

                <a
                    href="https://equigini.com/"
                    className="capital-link"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Explore EquiGini
                </a>
            </div>

        </div>
    </div>
</section>




            <InvestmentBankCovrage/>


        </>
    )
}
export default FintechAi;