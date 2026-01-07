import React from "react";
import "../assets/css/mystyle.css";
import graph from "../assets/images/Carrers/graph.png";
import Vector1 from "../assets/images/Carrers/Vector1.svg";
import Vector2 from "../assets/images/Carrers/Vector2.svg";
import Vector3 from "../assets/images/Carrers/Vector3.svg";
import Vector4 from "../assets/images/Carrers/Vector4.svg";
import Vector5 from "../assets/images/Carrers/Vector5.svg";
import Vector6 from "../assets/images/Carrers/Vector6.svg";
import icon from "../assets/images/about/Icon.png";
import carrerimg from "../assets/images/Carrers/carrerimg.svg";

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

      {/* Join Our Team Section*/}

      <section>
        <div className="slide-content-wrapper invbankbac">
          <div className="left-col">
            <div className="left-col-inner mainconta">
              <h1 className="headingcontent">Join Our Team</h1>
              <p>
                At Pantomath, we don’t just build careers — we build a unified
                team. We don’t <br />
                see our people as employees, but as integral partners in our
                shared mission.
                <br /> Our culture is grounded in purpose, performance, and
                progress, and is shaped
                <br /> every day by the dedication, ethics, and professionalism
                of our team members.
              </p>

              <p>
                We believe that the real strength of our organization lies in
                our people. That’s
                <br /> why we are committed to empowering every individual to
                grow, lead, and
                <br /> achieve their full potential. We foster an environment
                that encourages personal
                <br /> responsibility, entrepreneurial thinking, and long-term
                value creation.{" "}
              </p>

              <p>
                If you’re looking to be part of a team that’s transforming
                financial services in
                <br /> India and beyond — where your contribution matters and
                your growth is
                <br /> prioritized — Pantomath is the place for you.
              </p>
            </div>
          </div>
          <div className="right-col newAbout mygraph">
            <img src={graph} alt="slide visual" />
          </div>
        </div>
      </section>

      {/* Our Workplace & Facilities Section*/}
      <section className="workplace-section">
        <div className="cust-container">
          <h2 className="workplace-title">Our Workplace &amp; Facilities</h2>

          <div className="workplace-grid">
            <div className="workplace-card workplace-card-1">
              <div className="workplace-card-overlay">
                <h3>Campus</h3>
                <p>
                  Corporate headquarters with state-of-the-art facilities for a
                  250+ member team.
                </p>
              </div>
            </div>

            <div className="workplace-card workplace-card-2">
              <div className="workplace-card-overlay">
                <h3>Library</h3>
                <p>
                  A dedicated space to read, research and keep growing every
                  single day.
                </p>
              </div>
            </div>

            <div className="workplace-card workplace-card-3">
              <div className="workplace-card-overlay">
                <h3>Canteen</h3>
                <p>
                  A vibrant, collaborative space to unwind, refuel and connect
                  with colleagues.
                </p>
              </div>
            </div>

            <div className="workplace-card workplace-card-4">
              <div className="workplace-card-overlay">
                <h3>In-House Town Hall</h3>
                <p>
                  Purpose-built venue for team meets, learning sessions and
                  celebrations.
                </p>
              </div>
            </div>

            <div className="workplace-card workplace-card-5">
              <div className="workplace-card-overlay">
                <h3>Guest House</h3>
                <p>
                  Comfortable guest accommodation for partners and visiting
                  colleagues.
                </p>
              </div>
            </div>

            <div className="workplace-card workplace-card-6">
              <div className="workplace-card-overlay">
                <h3>Solar Roof</h3>
                <p>
                  A sustainable, energy-efficient workplace powered by solar
                  infrastructure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our values Section*/}
      <section className="values-section">
        <div className="cust-container">
          <h2 className="values-title">Our Values</h2>

          <div className="values-grid">
            <div className="value-card value-card-primary">
              <div className="value-icon">
                <img src={Vector1} alt="Vector1" />
              </div>
              <h3>Client Centricity</h3>
              <p>
                We keep our clients at the core of every decision, delivering
                solutions aligned with their long-term goals.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
              <img src={Vector2} alt="Vector2" />
              </div>
              <h3>Excellence</h3>
              <p>
                We strive for the highest standards in everything we do&nbsp;– from
                analysis to execution, aiming for continuous improvement.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
              <img src={Vector3} alt="Vector3" />
              </div>
              <h3>Ownership</h3>
              <p>
                We take full responsibility for outcomes, proactively solving
                challenges and driving initiatives with accountability.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
              <img src={Vector4} alt="Vector4" />
              </div>
              <h3>Innovation</h3>
              <p>
                We foster curiosity and experimentation to drive transformation
                in finance and technology.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
              <img src={Vector5} alt="Vector5" />
              </div>
              <h3>Respect</h3>
              <p>
                We embrace diversity, listen actively and treat every individual
                with dignity and fairness.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
              <img src={Vector6} alt="Vector6" />
              </div>
              <h3>Trust</h3>
              <p>
                Built through transparency and consistent delivery, trust forms
                the foundation of every relationship we value.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="vision-wrapper">
                        <div className="vision-shadow"></div>
        
                        <div className="vision-card">
                            <div className="vision-content">
                                <h3>Work With Us</h3>
                                <p>
                                    We’re always on the lookout for passionate, talented individuals. Feel free to share your resume with us.
                                </p>
                                <div className="aboutnavigat">
                                    <a className='newAnchor' href="#">Get in Touch</a>
                                    <img src={icon} alt="" />
                                </div>
                            </div>
        
                            <div className="vision-icon">
                                <img src={carrerimg} alt="" />
                            </div>
                        </div>
        
                    </div>
      </section>

    </>
  );
};

export default Carrers;
