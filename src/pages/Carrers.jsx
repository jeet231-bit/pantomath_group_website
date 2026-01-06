import React from 'react'
import graph from "../assets/images/Carrers/graph.png";

const Carrers = () => {
  return (
    <>
      <section className="innerbannercarrers">
        <div className="cust-container">
          <div className="banniner-title">
            <h1>Carrers</h1>
            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item">Carrers</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <div className="slide-content-wrapper invbankbac">
          <div className="left-col">
            <div className="left-col-inner mainconta">
              <h1 className='headingcontent'>Join Our Team</h1>
              <p>
               At Pantomath, we don’t just build careers — we build a unified team. We don’t <br/>see our people as employees, but as integral partners in our shared mission.<br/> Our culture is grounded in purpose, performance, and progress, and is shaped<br/> every day by the dedication, ethics, and professionalism of our team members.</p>
               
               <p>We believe that the real strength of our organization lies in our people. That’s<br/> why we are committed to empowering every individual to grow, lead, and<br/> achieve their full potential. We foster an environment that encourages personal<br/> responsibility, entrepreneurial thinking, and long-term value creation. </p> 
               
               <p>If you’re looking to be part of a team that’s transforming financial services in<br/> India and beyond — where your contribution matters and your growth is<br/> prioritized — Pantomath is the place for you.
              </p>
            </div>
          </div>
          <div className="right-col newAbout mygraph">
            <img src={graph} alt="slide visual" />
          </div>
        </div>
      </section>
    </>
  );
};

export default Carrers;
