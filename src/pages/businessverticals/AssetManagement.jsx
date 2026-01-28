import React from 'react'
import { useState, useRef } from "react";
import "swiper/css";
import "swiper/css/navigation";
import herobiz from '../../assets/images/investbank/assetmanagementbanner1.webp';
import branclrarow from "../../assets/images/home/branclrarow.svg";
import investkeyhigh from '../../assets/images/investbank/invest-key-highl.webp';
import grow from '../../assets/images/investbank/grow.svg';
import hand from '../../assets/images/investbank/capital.svg';
import people from '../../assets/images/investbank/buysell.svg';
import handshake from '../../assets/images/investbank/pmstructre.svg';
import cycle from '../../assets/images/investbank/reaserchanly.svg';
import puzzle from '../../assets/images/investbank/sebi.svg';

import twclogo from '../../assets/images/twclogo.svg';
import twcmflogo from '../../assets/images/twcmflogo.svg';
import InvestmentBankCovrage from '../../components/InvestmentBankCovrage';

const AssetManagement = () => {
    const [activeTab, setActiveTab] = useState(1);
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const [hovered, setHovered] = useState(false);
    const [hovered2, setHovered2] = useState(false);

    return (
        <>
            <section className="innerbannercontactus innerbanasset-management first-section">
                <div className="cust-container">
                    <div className="banniner-title">
                        <h1>Asset Management</h1>
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item">
                                <a href="/">Home</a>
                            </li>
                            <li className="breadcrumb-item">
                                <a href="/businessverticals">Business Verticals</a>
                            </li>
                            <li className="breadcrumb-item">Asset Management</li>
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
                                    Value-Driven, Institutional-Grade Asset Management
                                </h2>
                                <p className="comon-desc">Our asset management vertical spans AIFs and mutual funds aligned with India's structural growth stories. We focus on mid-market and thematic strategies designed for long-term value creation through institutional-grade governance.</p>

                                <a href="" className="hero-link comon-cta brandcolor mt-3">
                                    <span>Connect with us</span>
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
                                        INR 5,500+ Cr+
                                    </h3>
                                    <p className="highlight-desc">
                                        In managed AIF corpus
                                    </p>
                                </div>
                            </div>

                            <div className="highlight-card">
                                <img src={hand} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        INR 10,000+ Cr
                                    </h3>
                                    <p className="highlight-desc">
                                        Active AIF AUM
                                    </p>
                                </div>
                            </div>
                            <div className="highlight-card">
                                <img src={people} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        INR 2,000 Cr
                                    </h3>
                                    <p className="highlight-desc">
                                        Bharat Value Fund Series V
                                    </p>
                                </div>
                            </div>

                            <div className="highlight-card">
                                <img src={handshake} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        ~INR 1,800 Cr
                                    </h3>
                                    <p className="highlight-desc">
                                        Current Mutual Fund AUM
                                    </p>
                                </div>
                            </div>

                            <div className="highlight-card">
                                <img src={cycle} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        ~INR 2,000 Cr
                                    </h3>
                                    <p className="highlight-desc">
                                        In Debut active fund launch
                                    </p>
                                </div>
                            </div>

                            <div className="highlight-card">
                                <img src={puzzle} alt="" />
                                <div>
                                    <h3 className="highlight-title">
                                        SEBI-registered
                                    </h3>
                                    <p className="highlight-desc">
                                        Mutual Fund and AIF platforms
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="our-platform-sec-inv-bank topgap100">
    <div className="cust-container">
        <h2 className="common-sec-title">Business Verticals</h2>

        <div className="capital-cards-container">

            {/* AIF Platform */}
            <div className="capital-card">
                <div className="capital-card-img">
                    <img src={twclogo} alt="The Wealth Company AIF" />
                </div>

                <div className="capital-card-desc">
                    <h3>The Wealth Company AIF</h3>
                    <p>
                        The largest contributor to the Group’s total client assets,
                        The Wealth Company is among India’s fastest-scaling alternate
                        fund managers. It manages high-conviction Category II AIFs
                        including Bharat Value Fund and Bharat Bhoomi Fund, built on
                        disciplined research and long-term value creation.
                    </p>
                </div>

                <a
                    href="https://wealthcompany.in/"
                    className="capital-link"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Explore our AIFs
                </a>
            </div>

            {/* Mutual Fund Platform */}
            <div className="capital-card">
                <div className="capital-card-img">
                    <img src={twcmflogo} alt="The Wealth Company Mutual Fund" />
                </div>

                <div className="capital-card-desc">
                    <h3>The Wealth Company Mutual Fund </h3>
                    <p>
                        As a SEBI-registered mutual fund, The Wealth Company extends
                        its public market offerings globally via GIFT City and
                        international presence. It is led by India’s first woman
                        founder of a mutual fund and is a UN PRI signatory,
                        reflecting its commitment to responsible investing.
                    </p>
                </div>

                <a
                    href="https://www.wealthcompanyamc.in/"
                    className="capital-link"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Visit Mutual Fund Platform
                </a>
            </div>

        </div>
    </div>
</section>


            <InvestmentBankCovrage/>


        </>
    )
}
export default AssetManagement;