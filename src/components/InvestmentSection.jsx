import React, { useState } from "react";
import picn1 from "../assets/images/home/picn1.svg";
import picndark from "../assets/images/home/picndark.svg";
import picn2dark from "../assets/images/home/picn2dark.svg";
import pin2white from "../assets/images/home/pin2white.svg";
import picn3dark from "../assets/images/home/pin3dark.svg";
import pin3white from "../assets/images/home/pin3white.svg";
import picn4dark from "../assets/images/home/pin4dark.svg";
import pin4white from "../assets/images/home/pin4white.svg";
import pinkrghtarw from "../assets/images/home/pinkrghtarw.svg";


const dataArr = [
  {
    id: 1,
    title: "Pantomath Capital",
    logo: picndark,
    logoWhite: picn1,
    description: [
      "India’s largest independent Investment Bank for emerging enterprises.",
      "Executed 150+ ECM transactions across sectors.",
      "Strong deal pipeline with planned capital raise of 15,000 Cr.",
      "Specialises in IPOs, M&A, QIP, Private Equity transactions.",
      "Strong research and compliance-driven process infrastructure.",
    ],
    urltitle: 'Read More Our Investment Banking Vertical',
    url: '##',
  },
  {
    id: 2,
    title: "The Wealth Company AIF",
    logo: picn2dark,
    logoWhite: pin2white,
    description: [
      "SEBI - registered Category II AIF.",
      "Curates sector - specific and thematic private investments.",
      "10,000 Cr + AUM through 4 seperate funds",
      "Focus on mid - market growth capital by hand - picking value - creation opportunities.",
      "Driven by fundamental research, governance and exit visibility.",
    ],
    urltitle: 'Read More about The Wealth Company',
    url: 'https://wealthcompany.in/',
  },
  {
    id: 3,
    title: "ACMIIL",
    logo: picn3dark,
    logoWhite: pin3white,
    description: [
      "SEBI-registered stockbroker & DP with 40+ years of legacy.",
      "Retail and institutional brokerage services.",
      "Founded by Asit C. Mehta and Deena Mehta, visionary industry stalwarts",
      "Digital-first experience across equities, derivatives, commodities.",
      "Strong research team with in-depth market insights.",
    ],
    urltitle: 'Read More about ACMIIL',
    url: 'https://acmiilpms.com/',
  },
  {
    id: 4,
    title: "The Wealth Company Mutual Fund",
    logo: picn4dark,
    logoWhite: pin4white,
    description: [
      " Incorporated to drive retail & HNI participation in public markets.",
      "First MF House to have a Female Founder",
      "Record Debut with 4 Active Funds",
      "Private Equity Approach to Mutual Funds",
      "Plans to introduce India’s first thematic, rules-based MF schemes with active management",
    ],
    urltitle: 'Read More about The Wealth Company Mutual Fund',
    url: 'https://www.wealthcompanyamc.in/',
  },
];

const InvestmentSection = () => {
  const [activeCard, setActiveCard] = useState(null);

  return (
    <>
      <section className="investment-section topgap100">
        <div className="cust-container">
          <h2 class="common-sec-title">Powering Growth for Businesses and Investors</h2>
          <div className="investment-section-inner">
            {dataArr.map((item) => (
              <div className="investment-card" key={item.id}>
                <div className="card-inner">
                  {/* <div className="card-content"> */}
                  <img
                    src={item.logo}
                    alt={item.title}
                    className="logo default"
                  />
                  <img
                    src={item.logoWhite}
                    alt={item.title}
                    className="logo hover"
                  />
                  <h3>{item.title}</h3>
                  {/* </div> */}
                  <button onClick={() => setActiveCard(item)}>
                    Know More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL */}
      {activeCard && (
        <div
          className={`modal-backdrop homepagepowering-modal ${activeCard ? "show" : ""}`}
          onClick={() => setActiveCard(null)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setActiveCard(null)}
            >
              ✕
            </button>

            <div className="modal-content">
              <div className="homepagepowering-modal-left">
                <img src={activeCard.logo} alt="" />
              </div>
              <div className="homepagepowering-modal-right">
                  <h2 class="common-sec-title">{activeCard.title}</h2>
                  <ul>
                    {activeCard.description?.map((text, i) => (
                      <li key={i}>{text}</li>
                    ))}
                  </ul>
                  <a href={activeCard.url} className="modal-link">
                    {activeCard.urltitle} <img src={pinkrghtarw}/>
                  </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default InvestmentSection;
