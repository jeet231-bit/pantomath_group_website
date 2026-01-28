import React, { useState } from "react";
import arowIcn from "../assets/images/about/anchorarw.png";
// ❌ REMOVED: invalid & unused import
// import insi1 from "../assets/images/insight/insi1.webp";

import firstsecimg from "../assets/images/industries/industlandfirs-sec-img.webp";

import keyinsi1 from "../assets/images/investbank/investit1.webp";
import keyinsi2 from "../assets/images/investbank/investit2.webp";
import keyinsi3 from "../assets/images/investbank/investit3.webp";
import keyinsi4 from "../assets/images/industries/keyinsi4.webp";
import keyinsi5 from "../assets/images/industries/keyinsi5.webp";
import keyinsi6 from "../assets/images/industries/keyinsi6.webp";
import leftarrowpag from "../assets/images/industries/leftarrpagination.svg";
import rightarrowpag from "../assets/images/industries/rightarrpagination.svg";

import branddigonalarw from "../assets/images/investbank/rightdarkarw.svg";

const ITEMS_PER_PAGE = 6;

const data = [
  {
    image: keyinsi1,
    date: "20 May 2023",
    categ: "Powering Resource-Driven Growth",
    title: "Consumer & Trade",
    description: "FMCG, retail, D2C, and distribution strategy across Tier II–III and urban markets, with a focus on capital structuring and private equity.",
  },
  {
    image: keyinsi2,
    date: "22 May 2023",
    categ: "Scaling Core Industries",
    title: "Industrial & Manufacturing",
    description: "Supporting engineering, electronics, and component manufacturers with IPOs, capex financing, and M&A in PLI-linked sectors.",
  },
  {
    image: keyinsi3,
    date: "26 May 2023",
    categ: "Powering Resource-Driven Growth",
    title: "Energy & Materials",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi4,
    date: "20 May 2023",
    categ: "Advancing Health & Access",
    title: "Healthcare",
    description: "FMCG, retail, D2C, and distribution strategy across Tier II–III and urban markets, with a focus on capital structuring and private equity.",
  },
  {
    image: keyinsi5,
    date: "22 May 2023",
    categ: "Backing Digital Disruptors",
    title: "Industrial & Manufacturing",
    description: "Supporting engineering, electronics, and component manufacturers with IPOs, capex financing, and M&A in PLI-linked sectors.",
  },
  {
    image: keyinsi6,
    date: "26 May 2023",
    categ: "Scaling Service-Led Models",
    title: "Energy & Materials",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi1,
    date: "20 May 2023",
    categ: "Powering Resource-Driven Growth",
    title: "Consumer & Trade",
    description: "FMCG, retail, D2C, and distribution strategy across Tier II–III and urban markets, with a focus on capital structuring and private equity.",
  },
  {
    image: keyinsi2,
    date: "22 May 2023",
    categ: "Scaling Core Industries",
    title: "Industrial & Manufacturing",
    description: "Supporting engineering, electronics, and component manufacturers with IPOs, capex financing, and M&A in PLI-linked sectors.",
  },
  {
    image: keyinsi3,
    date: "26 May 2023",
    categ: "Powering Resource-Driven Growth",
    title: "Energy & Materials",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi4,
    date: "20 May 2023",
    categ: "Advancing Health & Access",
    title: "Healthcare",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi5,
    date: "22 May 2023",
    categ: "Backing Digital Disruptors",
    title: "Industrial & Manufacturing",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi6,
    date: "26 May 2023",
    categ: "Scaling Service-Led Models",
    title: "Energy & Materials",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi1,
    date: "20 May 2023",
    categ: "Powering Resource-Driven Growth",
    title: "Consumer & Trade",
    description: "FMCG, retail, D2C, and distribution strategy across Tier II–III and urban markets, with a focus on capital structuring and private equity.",
  },
  {
    image: keyinsi2,
    date: "22 May 2023",
    categ: "Scaling Core Industries",
    title: "Industrial & Manufacturing",
    description: "Supporting engineering, electronics, and component manufacturers with IPOs, capex financing, and M&A in PLI-linked sectors.",
  },
  {
    image: keyinsi3,
    date: "26 May 2023",
    categ: "Powering Resource-Driven Growth",
    title: "Energy & Materials",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi4,
    date: "20 May 2023",
    categ: "Advancing Health & Access",
    title: "Healthcare",
    description: "FMCG, retail, D2C, and distribution strategy across Tier II–III and urban markets, with a focus on capital structuring and private equity.",
  },
  {
    image: keyinsi5,
    date: "22 May 2023",
    categ: "Backing Digital Disruptors",
    title: "Industrial & Manufacturing",
    description: "Supporting engineering, electronics, and component manufacturers with IPOs, capex financing, and M&A in PLI-linked sectors.",
  },
  {
    image: keyinsi6,
    date: "26 May 2023",
    categ: "Scaling Service-Led Models",
    title: "Energy & Materials",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi1,
    date: "20 May 2023",
    categ: "Powering Resource-Driven Growth",
    title: "Consumer & Trade",
    description: "FMCG, retail, D2C, and distribution strategy across Tier II–III and urban markets, with a focus on capital structuring and private equity.",
  },
  {
    image: keyinsi2,
    date: "22 May 2023",
    categ: "Scaling Core Industries",
    title: "Industrial & Manufacturing",
    description: "Supporting engineering, electronics, and component manufacturers with IPOs, capex financing, and M&A in PLI-linked sectors.",
  },
  {
    image: keyinsi3,
    date: "26 May 2023",
    categ: "Powering Resource-Driven Growth",
    title: "Energy & Materials",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi4,
    date: "20 May 2023",
    categ: "Advancing Health & Access",
    title: "Healthcare",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi5,
    date: "22 May 2023",
    categ: "Backing Digital Disruptors",
    title: "Industrial & Manufacturing",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi6,
    date: "26 May 2023",
    categ: "Scaling Service-Led Models",
    title: "Energy & Materials",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi1,
    date: "20 May 2023",
    categ: "Powering Resource-Driven Growth",
    title: "Consumer & Trade",
    description: "FMCG, retail, D2C, and distribution strategy across Tier II–III and urban markets, with a focus on capital structuring and private equity.",
  },
  {
    image: keyinsi2,
    date: "22 May 2023",
    categ: "Scaling Core Industries",
    title: "Industrial & Manufacturing",
    description: "Supporting engineering, electronics, and component manufacturers with IPOs, capex financing, and M&A in PLI-linked sectors.",
  },
  {
    image: keyinsi3,
    date: "26 May 2023",
    categ: "Powering Resource-Driven Growth",
    title: "Energy & Materials",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi4,
    date: "20 May 2023",
    categ: "Advancing Health & Access",
    title: "Healthcare",
    description: "FMCG, retail, D2C, and distribution strategy across Tier II–III and urban markets, with a focus on capital structuring and private equity.",
  },
  {
    image: keyinsi5,
    date: "22 May 2023",
    categ: "Backing Digital Disruptors",
    title: "Industrial & Manufacturing",
    description: "Supporting engineering, electronics, and component manufacturers with IPOs, capex financing, and M&A in PLI-linked sectors.",
  },
  {
    image: keyinsi6,
    date: "26 May 2023",
    categ: "Scaling Service-Led Models",
    title: "Energy & Materials",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi1,
    date: "20 May 2023",
    categ: "Powering Resource-Driven Growth",
    title: "Consumer & Trade",
    description: "FMCG, retail, D2C, and distribution strategy across Tier II–III and urban markets, with a focus on capital structuring and private equity.",
  },
  {
    image: keyinsi2,
    date: "22 May 2023",
    categ: "Scaling Core Industries",
    title: "Industrial & Manufacturing",
    description: "Supporting engineering, electronics, and component manufacturers with IPOs, capex financing, and M&A in PLI-linked sectors.",
  },
  {
    image: keyinsi3,
    date: "26 May 2023",
    categ: "Powering Resource-Driven Growth",
    title: "Energy & Materials",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi4,
    date: "20 May 2023",
    categ: "Advancing Health & Access",
    title: "Healthcare",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi5,
    date: "22 May 2023",
    categ: "Backing Digital Disruptors",
    title: "Industrial & Manufacturing",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi6,
    date: "26 May 2023",
    categ: "Scaling Service-Led Models",
    title: "Energy & Materials",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi1,
    date: "20 May 2023",
    categ: "Powering Resource-Driven Growth",
    title: "Consumer & Trade",
    description: "FMCG, retail, D2C, and distribution strategy across Tier II–III and urban markets, with a focus on capital structuring and private equity.",
  },
  {
    image: keyinsi2,
    date: "22 May 2023",
    categ: "Scaling Core Industries",
    title: "Industrial & Manufacturing",
    description: "Supporting engineering, electronics, and component manufacturers with IPOs, capex financing, and M&A in PLI-linked sectors.",
  },
  {
    image: keyinsi3,
    date: "26 May 2023",
    categ: "Powering Resource-Driven Growth",
    title: "Energy & Materials",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi4,
    date: "20 May 2023",
    categ: "Advancing Health & Access",
    title: "Healthcare",
    description: "FMCG, retail, D2C, and distribution strategy across Tier II–III and urban markets, with a focus on capital structuring and private equity.",
  },
  {
    image: keyinsi5,
    date: "22 May 2023",
    categ: "Backing Digital Disruptors",
    title: "Industrial & Manufacturing",
    description: "Supporting engineering, electronics, and component manufacturers with IPOs, capex financing, and M&A in PLI-linked sectors.",
  },
  {
    image: keyinsi6,
    date: "26 May 2023",
    categ: "Scaling Service-Led Models",
    title: "Energy & Materials",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi1,
    date: "20 May 2023",
    categ: "Powering Resource-Driven Growth",
    title: "Consumer & Trade",
    description: "FMCG, retail, D2C, and distribution strategy across Tier II–III and urban markets, with a focus on capital structuring and private equity.",
  },
  {
    image: keyinsi2,
    date: "22 May 2023",
    categ: "Scaling Core Industries",
    title: "Industrial & Manufacturing",
    description: "Supporting engineering, electronics, and component manufacturers with IPOs, capex financing, and M&A in PLI-linked sectors.",
  },
  {
    image: keyinsi3,
    date: "26 May 2023",
    categ: "Powering Resource-Driven Growth",
    title: "Energy & Materials",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi4,
    date: "20 May 2023",
    categ: "Advancing Health & Access",
    title: "Healthcare",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi5,
    date: "22 May 2023",
    categ: "Backing Digital Disruptors",
    title: "Industrial & Manufacturing",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },
  {
    image: keyinsi6,
    date: "26 May 2023",
    categ: "Scaling Service-Led Models",
    title: "Energy & Materials",
    description: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
  },

];

export default function Industries() {

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = data.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

 const getPaginationNumbers = () => {
  const pages = [];

  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(currentPage);

    if (currentPage + 1 <= totalPages) {
      pages.push(currentPage + 1);
    }

    if (currentPage + 2 <= totalPages) {
      pages.push(currentPage + 2);
    }

    if (currentPage < totalPages - 1) {
      pages.push("...");
    }

    pages.push(totalPages);
  }

  return [...new Set(pages)];
};


  return (
    <>
      <section className="innerbannercontactus innerbanindustrylandpage first-section">
        <div className="cust-container">
          <div className="banniner-title">
            <h1>Industries</h1>
            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item">Industries</li>
            </ul>
          </div>
        </div>
      </section>


      {/* Second Section*/}
      <section className="innerpage-des-blk topgap100 lightpinkbg">
        <div className="cust-container">
          <div className="slide-content-wrapper">
            <div className="left-col">
              <div className="left-col-inner">
                <h2 className="common-sec-title">
                  Industry-Focused <br /> Financial Solutions
                </h2>
                <p className="comon-desc">At Pantomath, we combine industry expertise with financial innovation across manufacturing, logistics, healthcare, fintech, consumer, and technology. Our sector-driven approach delivers tailored solutions—from capital raising and M&A advisory to private equity and digital transformation—helping businesses navigate regulation, scale efficiently, and unlock strategic growth with confidence.</p>
              </div>
            </div>
            <div className="right-col">
              <img src={firstsecimg} alt="slide visual" />
            </div>
          </div>
        </div>
      </section>

      {/* Third section  */}

      <section className="industry-cards-sec insights-wrapper topgap100 bottomgap100">
        <div className="cust-container">
          <span class="io-tag">Industry Agnostic Approach</span>
          <h2 class="common-sec-title mt-2">Our Industries Coverage</h2>
          <div className="industry-cards-sec-inner industrylandingpagethirdsec">
            {currentItems.map((item, i) => (
              <article
                key={i}
                className="insight-card investbank-insgihtcard myindustrylandpageinsight-card"
              >
                <div className="image-wrap">
                  <img src={item.image} alt={item.title} />
                  <span>{item.categ}</span>
                </div>

                <div className="card-content myindustrylandpagcardcontent">
                  <h4 className="title">{item.title}</h4>
                  <p className="description">{item.description}</p>

                  <a href="#" className="learn-more">
                    Learn More <img src={branddigonalarw} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="pagination-wrapper">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
              className="page-arrow"
            >
              <img src={rightarrowpag} />
            </button>

            {getPaginationNumbers().map((page, index) =>
              page === "..." ? (
                <span key={index} className="dots">…</span>
              ) : (
                <button
                  key={index}
                  className={`page-number ${currentPage === page ? "active" : ""
                    }`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              )
            )}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
              className="page-arrow"
            >
              <img src={leftarrowpag} />
            </button>
          </div>

        </div>
      </section>


    </>
  );
};

