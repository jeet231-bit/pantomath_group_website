import React from "react";
import arowIcn from "../assets/images/aboutus/anchorarw.png";
import insi1 from "../assets/images/insight/insi1.webp";
import { Grid } from "@mui/material";
import indimg from "../assets/images/industries/industriesimg.png"

const Industries = () => {
  const industries = [
    {
      title: "Consumer & Trade",
      desc: "FMCG, retail, D2C, and distribution strategy across Tier II–III and urban markets, with a focus on capital structuring and private equity.",
      img: insi1, // replace with your actual image path

      proflink: "#",
      insiCat: "Fueling Consumer Growth",
    },
    {
      title: "Industrial & Manufacturing",
      desc: "Supporting engineering, electronics, and component manufacturers with IPOs, capex financing, and M&A in PLI-linked sectors.",
      img: insi1,

      proflink: "#",
      insiCat: "Scaling Core Industries",
    },
    {
      title: "Energy & Materials",
      desc: "Renewables, chemicals, mining, and steel players benefit from our fundraising, joint ventures, and asset restructuring support.",
      img: insi1,

      proflink: "#",
      insiCat: "Powering Resource-Driven Growth",
    },
    {
      title: "Healthcare",
      desc: "Diagnostics, pharma, and healthtech firms partner with us for IPOs, PE deals, equipment financing, and capital advisory.",
      img: insi1,

      proflink: "#",
      insiCat: "Advancing Health & Access",
    },
    {
      title: "Digital & Technology",
      desc: "Capital raising and growth strategy for SaaS, fintech, enterprise AI, and marketplace platforms from early to IPO stages.",
      img: insi1,

      proflink: "#",
      insiCat: "Backing Digital Disruptors",
    },
    {
      title: "Business Services",
      desc: "IPO and M&A advisory for logistics, HR, education, outsourcing, and tech-enabled business service platforms.",
      img: insi1,

      proflink: "#",
      insiCat: "Scaling Service-Led Models",
    },
  ];

  return (
    <>
      <section className="innerbannerindustries">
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
      <section>
              <div className="slide-content-wrapper invbankbac">
                <div className="left-col">
                  <div className="left-col-inner mainconta">
                    <h1 className='headingcontent'>Industry-Focused <br/>Financial Solutions</h1>
                    <p>
                      At Pantomath, we combine industry expertise with financial innovation<br/> across manufacturing, logistics, healthcare, fintech, consumer, and<br/> technology. Our sector-driven approach delivers tailored solutions—<br/>from capital raising and M&A advisory to private equity and digital<br/> transformation—helping businesses navigate regulation, scale <br/>efficiently, and unlock strategic growth with confidence.
                    </p>
                  </div>
                </div>
                <div className="right-col newAbout mygraph">
                  <img src={indimg} alt="slide visual" />
                </div>
              </div>
            </section>


       {/* Our Industries Coverage Section*/}
      <section className="insight-sec">
        <div className="cust-container">
          <div class="commcon-head common48-head togapon-industrypage">
            <h6 className="pinktitle industry-shorsec-thead">
              Industry Agnostic Approach
            </h6>
            <h3>Our Industries Coverage</h3>
          </div>
          <Grid container spacing={3}>
            {industries.map((person, i) => (
              <Grid size={{ xs: 12, md: 6, lg: 4 }} className="insight-inner">
                <a href={person.proflink}>
                  <div className="insisght-item" key={i}>
                    <div className="insi-item-img">
                      <img
                        src={person.img}
                        alt={person.name}
                        className="Insights"
                      />
                    </div>

                    <div className="insi-info lightpink-bg">
                      <div className="insi-catgry">
                        <span>{person.insiCat}</span>
                      </div>
                      <div className="insi-desc">
                        <h3>{person.title}</h3>
                        <p>{person.desc}</p>
                      </div>
                      <div
                        className="commcon-head"
                        style={{ marginTop: "auto" }}
                      >
                        <a href="">
                          Explore <img src={arowIcn} />
                        </a>
                      </div>
                    </div>
                  </div>
                </a>
              </Grid>
            ))}
          </Grid>
        </div>
      </section>
      
    </>
  );
};

export default Industries;
