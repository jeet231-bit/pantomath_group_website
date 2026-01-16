import React from "react";
import "../assets/css/mystyle.css";
import joinourteam from "../assets/images/Carrers/joinourteam.webp";
import Vector1 from "../assets/images/Carrers/Vector1.svg";
import Vector2 from "../assets/images/Carrers/Vector2.svg";
import Vector3 from "../assets/images/Carrers/Vector3.svg";
import Vector4 from "../assets/images/Carrers/Vector4.svg";
import Vector5 from "../assets/images/Carrers/Vector5.svg";
import Vector6 from "../assets/images/Carrers/Vector6.svg";
import workwithus from "../assets/images/Carrers/workwithus.svg";
import branclrarow from "../assets/images/home/branclrarow.svg";
import AboutusSwiperslide from '../components/AboutusSwiperslide';

const Carrers = () => {

  return (
    <>

      <section className="innerbannercontactus career-page first-section">
        <div className="cust-container">
          <div className="banniner-title">
            <h1>Careers</h1>
            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item">Careers</li>
            </ul>
          </div>
        </div>
      </section>
      {/* <AboutusSwiperslide /> */}
      <section className="innerpage-des-blk topgap100 lightpinkbg">
        <div className="cust-container">
          <div className="slide-content-wrapper">
            <div className="left-col">
              <div className="left-col-inner">
                <h2 className="common-sec-title">Join Our Team</h2>
                <p className="comon-desc">At Pantomath, we don’t just build careers — we build a unified team. We don’t see our people as employees, but as integral partners in our shared mission. Our culture is grounded in purpose, performance, and progress, and is shaped every day by the dedication, ethics, and professionalism of our team members.</p>

                <p className="comon-desc"> We believe that the real strength of our organization lies in our people. That’s why we are committed to empowering every individual to grow, lead, and achieve their full potential. We foster an environment that encourages personal responsibility, entrepreneurial thinking, and long-term value creation.</p>

                <p className="comon-desc">If you’re looking to be part of a team that’s transforming financial services in India and beyond — where your contribution matters and your growth is prioritized — Pantomath is the place for you.</p>
              </div>
            </div>
            <div className="right-col">
              <img src={joinourteam} alt="slide visual" />
            </div>
          </div>
        </div>
      </section>

      {/* Our Workplace & Facilities Section*/}
      <section className="workplace-section topgap100">

        <div className="cust-container">
          <h2 className="workplace-title">Our Workplace & Facilities</h2>

          <div className="workplace-grid">
            <div className="workplace-card workplace-card-1">
              <div className="workplace-card-overlay">
                <div className="workplace-card-overlay-inner">
                  <h3>Campus</h3>
                  <p>Corporate Headquarters with state-of-the-art facilities for a 750+ member team.</p>
                </div>
              </div>
            </div>

            <div className="workplace-card workplace-card-2">
              <div className="workplace-card-overlay">
                <div className="workplace-card-overlay-inner">
                  <h3>Library</h3>
                  <p>Knowledge-rich library offering a quiet space for research and reading.</p>
                </div>
              </div>
            </div>

            <div className="workplace-card workplace-card-3">
              <div className="workplace-card-overlay">
                <div className="workplace-card-overlay-inner">
                  <h3>Canteen</h3>
                  <p>Spacious and hygienic canteen serving nutritious meals to the team.</p>
                </div>
              </div>
            </div>

            <div className="workplace-card workplace-card-4">
              <div className="workplace-card-overlay">
                <div className="workplace-card-overlay-inner">
                  <h3>In-House Town Hall</h3>
                  <p>A space for interactive sessions and collaborative communication. </p>
                </div>
              </div>
            </div>

            <div className="workplace-card workplace-card-5">
              <div className="workplace-card-overlay">
                <div className="workplace-card-overlay-inner">
                  <h3>Guest House</h3>
                  <p>Fully-equipped guest house for visiting professionals and guests.</p>
                </div>
              </div>
            </div>

            <div className="workplace-card workplace-card-6">
              <div className="workplace-card-overlay">
                <div className="workplace-card-overlay-inner">
                  <h3>Solar Roof</h3>
                  <p>Sustainably powered infrastructure using rooftop solar panels.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our values Section*/}
      <section className="values-section topgap100">
        <div className="cust-container">
          <h2 className="common-sec-title">Our Values</h2>

          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <img src={Vector1} alt="Vector1" />
              </div>
              <h3>Client Centricity</h3>
              <p>We keep our clients at the core of every decision, delivering solutions aligned with their long-term goals.</p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <img src={Vector2} alt="Vector2" />
              </div>
              <h3>Excellence</h3>
              <p>We strive for the highest standards in everything we do — from analysis to execution, aiming for continuous improvement. </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <img src={Vector3} alt="Vector3" />
              </div>
              <h3>Ownership</h3>
              <p>We take full responsibility for outcomes, proactively solving challenges and driving initiatives with accountability. </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <img src={Vector4} alt="Vector4" />
              </div>
              <h3>Innovation</h3>
              <p>We foster a culture of curiosity and experimentation, encouraging ideas that drive transformation in finance and technology.</p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <img src={Vector5} alt="Vector5" />
              </div>
              <h3>Respect</h3>
              <p>We embrace diversity, listen actively, and treat every individual — colleague or client — with dignity and fairness. </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <img src={Vector6} alt="Vector6" />
              </div>
              <h3>Trust</h3>
              <p>Built through transparency and consistent delivery, trust forms the foundation of every relationship we value. </p>
            </div>
          </div>
        </div>
      </section>

      <section className="aboutus-vis-mison-sec topgap100 bottomgap100">
        <div className="cust-container">
          <div className="aboutus-vis-mis-inner-sec">
            <div className="vision-wrapper" style={{ position: "relative", marginBottom: "0", top: "unset" }}>
              <div className="vision-shadow"></div>

              <div className="vision-card">
                <div className="vision-content">
                  <h3 style={{ fontWeight: "400" }}>Work With Us</h3>
                  <p>We’re always on the lookout for passionate, talented individuals. Feel free to share your resume with us.</p>
                  <a href="" className="hero-link comon-cta brandcolor mt-3 mt-md-5">
                    <span>Get in Touch</span>
                    <span className="arowbtnicn"><img src={branclrarow} /></span>
                  </a>
                </div>

                <div className="vision-icon">
                  <img src={workwithus} alt="" />
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

    </>
  );
};

export default Carrers;
