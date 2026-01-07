import React from 'react'
import { useState, useRef } from "react";
import "swiper/css";
import "swiper/css/navigation";
import '../assets/css/myfinalecss.css'
import graph from '../assets/images/BusinessV/graph.png'
import icon from '../assets/images/about/Icon.png'
import buildding from '../assets/images/BusinessV/collagebuilding.png'
import grow from '../assets/images/BusinessV/grow.png'
import hand from '../assets/images/BusinessV/hand.png'
import people from '../assets/images/BusinessV/people.png'
import handshake from '../assets/images/BusinessV/handshake.png'
import cycle from '../assets/images/BusinessV/cycle.png'
import puzzle from '../assets/images/BusinessV/puzzle.png'
import pantologo from '../assets/images/BusinessV/pantologo.png'
import equilogo from '../assets/images/BusinessV/equiginilogo.png'

const InvestmentBanking = () => {
    const [activeTab, setActiveTab] = useState(1);
    const prevRef = useRef(null);
    const nextRef = useRef(null);

    return (
        <>
            <section className="myinnerbanner">
                <div className="cust-container">
                    <div className="banniner-title">
                        <h1>Investment Banking</h1>
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item"><a href="/">Home</a></li>
                            <li className="breadcrumb-item"><a href="/businessVerticals">Business Verticals</a></li>
                            <li className="breadcrumb-item">Investment Banking</li>
                        </ul>
                    </div>
                </div>
            </section>

            <div className="slide-content-wrapper invbankbac investbankmaincontaa">


                <div className="left-col invbankleftcol">
                    <div className="left-col-inner mainconta maincontainvbank">
                        <h1>Structuring Growth, Scaling Capital</h1>

                        <p>
                            We provide end-to-end investment banking solutions to mid-market enterprises across public and private capital markets. Our focus spans IPOs, M&A, PE transactions, and strategic advisory with deep regulatory and sectoral expertise.
                        </p>

                        <div className="aboutnavigat">
                            <a className='newAnchor' href="#">Speak to Our IB Team</a>
                            <img src={icon} alt="" />
                        </div>
                    </div>
                </div>
                <div className="right-col newAbout mygraph invebankmygrph">
                    <img
                        src={graph}
                        alt="slide visual"
                    />
                </div>
            </div>

            <section className="max-w-7xl mx-auto px-6 py-16">
                <h2 className="text-2xl font-semibold keyhigh">Key Highlights</h2>

                <div className="!grid !grid-cols-1 lg:!grid-cols-2 gap-12 parntdiv myinvbankmultiplecardsparentdiv">
                    {/* LEFT – IMAGE COLLAGE */}
                    <div className="w-full grid grid-cols-2 gap-4 leftpartV">
                        <div className="row-span-2 rounded-2xl overflow-hidden leftimgcont">
                            <img
                                src={buildding}
                                alt="Building"
                                className="w-full h-full object-cover leftbuildimg "
                            />
                        </div>

                    </div>
                    {/* RIGHT – HIGHLIGHTS CARDS */}
                    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-6 cardsgpr">

                        {/* Card 1 */}
                        <div className="highlight-card">
                            <img src={grow} alt="" className="w-8 h-8" />
                            <div>
                                <h3 className="highlight-title">
                                    110+ IPOs successfully executed
                                </h3>
                                <p className="highlight-desc">
                                    Initial Public Offerings (IPOs)
                                </p>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="highlight-card">
                            <img src={hand} alt="" className="w-8 h-8" />
                            <div>
                                <h3 className="highlight-title">
                                    Private Capital Advisory
                                </h3>
                                <p className="highlight-desc">
                                    PE & VC Transactions
                                </p>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="highlight-card">
                            <img src={people} alt="" className="w-8 h-8" />
                            <div>
                                <h3 className="highlight-title">
                                    Buy-Sell Transactions
                                </h3>
                                <p className="highlight-desc">
                                    Mergers & Acquisitions
                                </p>
                            </div>
                        </div>

                        {/* Card 4 */}
                        <div className="highlight-card">
                            <img src={handshake} alt="" className="w-8 h-8" />
                            <div>
                                <h3 className="highlight-title">
                                    Public Market Structuring
                                </h3>
                                <p className="highlight-desc">
                                    Pre-IPO Readiness
                                </p>
                            </div>
                        </div>

                        {/* Card 5 */}
                        <div className="highlight-card">
                            <img src={cycle} alt="" className="w-8 h-8" />
                            <div>
                                <h3 className="highlight-title">
                                    Institutional Research Analysis
                                </h3>
                                <p className="highlight-desc">
                                    Research & Due Diligence
                                </p>
                            </div>
                        </div>

                        {/* Card 6 */}
                        <div className="highlight-card">
                            <img src={puzzle} alt="" className="w-8 h-8" />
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
            </section>


            <section className="max-w-7xl mx-auto px-6 py-16">
                <h2 className="text-2xl font-semibold keyhigh">Powering Growth for Businesses and Investors</h2>

                <div className="capital-card ivestbankcapitaladvisory">

                    {/* LEFT LOGO SECTION */}
                    <div className="capital-card-left">
                        <img
                            src={pantologo}
                            alt="Pantomath Logo"
                        />
                    </div>

                    {/* RIGHT CONTENT SECTION */}
                    <div className="capital-card-right">
                        <h3>Capital Advisory</h3>

                        <p>
                            Distinguished by its discovery-led capital formation, regulatory
                            precision, deep founder alignment, and with over 150+ completed
                            transactions, it has become a preferred partner for high-growth,
                            mid-market companies seeking strategic scale. Its sector-agnostic
                            approach is backed by proprietary research, regulatory alignment,
                            and a sharp understanding of capital cycles. Pantomath Capital has
                            consistently enabled businesses to navigate the complex contours
                            of public markets with clarity, compliance, and conviction.
                        </p>

                        <a href="#" className="capital-link">
                            Visit Website →
                        </a>
                    </div>

                </div>
                <div className="capital-card2 myinvebankequilogo">
                    {/* LEFT LOGO SECTION */}
                    <div className="capital-card-left">
                        <img
                            src={equilogo}
                            alt="equi Logo"
                        />
                    </div>

                    {/* RIGHT CONTENT SECTION */}
                    <div className="capital-card-right">
                        <h3>Private Markets Platform</h3>

                        <p>
                            EquiGini is a digital-first investment banking interface, curating high-quality deal flow and enabling faster execution through real-time intelligence.
                        </p>

                        <a href="#" className="capital-link">
                            Visit Website →
                        </a>
                    </div>

                </div>
                
            </section>


        </>
    )
}
export default InvestmentBanking;