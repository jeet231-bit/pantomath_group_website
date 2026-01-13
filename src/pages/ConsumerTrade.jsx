import React from 'react'
import "swiper/css";
import "swiper/css/navigation";
import '../assets/css/myfinalecss.css'
import icon from '../assets/images/about/Icon.png'
import emptycart from '../assets/images/industries/EmptyCart.jpg'
import svg1 from '../assets/images/industries/settingwithdollar.svg'
import svg2 from '../assets/images/industries/svg2.svg'
import svg3 from '../assets/images/industries/svg3.svg'
import svg4 from '../assets/images/industries/svg4.svg'
// import buildding from '../assets/images/BusinessV/collagebuilding.png'
import grow from '../assets/images/BusinessV/grow.png'
import hand from '../assets/images/BusinessV/hand.png'
import people from '../assets/images/BusinessV/people.png'
import handshake from '../assets/images/BusinessV/handshake.png'
import cycle from '../assets/images/BusinessV/cycle.png'
import puzzle from '../assets/images/BusinessV/puzzle.png'
import contact from '../assets/images/industries/bxs_contact.svg'
import myicon1 from '../assets/images/industries/myicon1.svg'
import myicon1hov from '../assets/images/industries/myicon1hov.svg'
import myicon2 from '../assets/images/industries/myicon2.svg'
import myicon2hov from '../assets/images/industries/myicon2hov.svg'
import myicon3 from '../assets/images/industries/myicon3.svg'
import myicon3hov from '../assets/images/industries/myicon3hov.svg'
import myicon4 from '../assets/images/industries/myicon4.svg'
import myicon4hov from '../assets/images/industries/myicon4hov.svg'

const ConsumerTrade = () => {

    return (
        <>
            <section className="myinnerbannerct">
                <div className="cust-container">
                    <div className="banniner-title">
                        <h1>Consumer & Trade</h1>
                        <ul className="breadcrumb">
                            <li className="breadcrumb-item"><a href="/">Home</a></li>
                            <li className="breadcrumb-item"><a href="/businessVerticals">Industries</a></li>
                            <li className="breadcrumb-item">Consumer & Trade</li>
                        </ul>
                    </div>
                </div>
            </section>

            <div className="slide-content-wrapper consutrad consutradcont">


                <div className="left-col">
                    <div className="left-col-inner mainconta ctmainconta">
                        <h1>Fueling Consumer Growth and Market Expansion</h1>

                        <p>
                            India’s consumption-led growth trajectory presents significant opportunities across FMCG, retail, e-commerce, and traditional distribution businesses. Pantomath has worked extensively with brands driving demand in Tier II–III markets, rural India, and urban consumer segments.
                        </p>

                        <div className="aboutnavigat">
                            <a className='newAnchor' href="#">Explore How We Support Consumer Businesses</a>
                            <img src={icon} alt="" />
                        </div>
                    </div>
                </div>
                <div className="right-col newAbout mygraph myconsumdertrademygraph">
                    <img
                        className='myemptycart'
                        src={emptycart}
                        alt="slide visual"
                    />
                </div>
            </div>

            <section className='constradourexp'>
                <div className='constradourexpcont'>
                    <div className='constradourexpparent'>
                        <h1 className='constradourexpchildonehead'>Our Experience Includes:</h1>
                        <div className="aboutnavigat">
                            <a className='newAnchor' href="#">Explore How We Support Consumer Businesses</a>
                            <img src={icon} alt="" />
                        </div>
                    </div>
                    <div className='constradourexpcardcont'>
                        <div className="constradourexpcards">
                            <img src={myicon1} className='defapng constradourexpcardsimg' alt="" />
                            <img src={myicon1hov} className='hovepng constradourexpcardsimg' alt="" />
                            <p className='constradourexpcardspara'>FMCG IPOs & private capital placements</p>
                        </div>
                        <div className="constradourexpcards">
                            <img src={myicon2} className='defapng constradourexpcardsimg' alt="" />
                            <img src={myicon2hov} className='hovepng constradourexpcardsimg' />
                            <p className='constradourexpcardspara'>Working capital structuring for distributors & aggregators</p>
                        </div>
                        <div className="constradourexpcards">
                            <img src={myicon3} className='defapng constradourexpcardsimg' alt="" />
                            <img src={myicon3hov} className='hovepng constradourexpcardsimg' />
                            <p className='constradourexpcardspara'>Deal-making for consumer electronics and retail platforms</p>
                        </div>
                        <div className="constradourexpcards">
                            <img src={myicon4} className='defapng constradourexpcardsimg' alt="" />
                            <img src={myicon4hov} className='hovepng constradourexpcardsimg' />
                            <p className='constradourexpcardspara'>Growth equity for scalable D2C brands</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16">
                <h2 className="text-2xl font-semibold keyhigh">Key Highlights</h2>

                <div className="!grid !grid-cols-1 lg:!grid-cols-2 gap-12 parntdiv myconsumerTradmultiplecardparentdiv">
                    {/* LEFT – IMAGE COLLAGE */}
                    <div className="w-full grid grid-cols-2 gap-4 leftpartV">
                        <div className="row-span-2 rounded-2xl overflow-hidden leftimgcont">
                            <img
                                // src={buildding}
                                alt="Building"
                                className="w-full h-full object-cover leftbuildimg "
                            />
                        </div>

                    </div>
                    {/* RIGHT – HIGHLIGHTS CARDS */}
                    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-6 cardsgpr consumertradefourcardscollection">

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

            <div className="vision-wrapper consumertradevisionwrapper">
                <div className="vision-shadow"></div>

                <div className="vision-card">
                    <div className="vision-content">
                        <h3>Connect with Us</h3>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.
                        </p>
                        <div className="aboutnavigat">
                            <a className='newAnchor' href="#">Get in Touch</a>
                            <img src={icon} alt="" />
                        </div>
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