import React, { useState } from "react";
import footlogo from "../assets/images/footerLogo.svg";
import addicn from "../assets/images/footlocicn.svg";
import callicn from "../assets/images/footcallicn.svg";
import mailicn from "../assets/images/footmailicn.svg";
import linekdin from "../assets/images/panto-linkdin.svg";
import youtube from "../assets/images/panto-youtube.svg";
import twitter from "../assets/images/panto-twitter.svg";
import insta from "../assets/images/panto-insta.svg";
import brandclrbotmangle from "../assets/images/brandclr-botm-angle.svg";
import brandclrtopangle from "../assets/images/brandclr-top-angle.svg";

const Footer = () => {
    const [openSection, setOpenSection] = useState(null);

    const toggleSection = (section) => {
        setOpenSection(openSection === section ? null : section);
    };

    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-col-mobile-logo">
                    <div className="logo-section">
                        <img src={footlogo} alt="Company Logo" />
                    </div>
                </div>

                {/* COLUMN 1 */}
                <div className="footer-column widthFootCol thefstchldfoot">
                    <h4 onClick={() => toggleSection("company")}>
                        Company <span className="arrow">{openSection === "company" ? <img src={brandclrtopangle} /> : <img src={brandclrbotmangle} />}</span>
                    </h4>
                    <ul className={openSection === "company" ? "open" : ""}>
                        <li><a href="/about">About Us</a></li>
                        <li><a href="/carrers">Careers</a></li>
                        <li><a href="/pantonews">Newsroom</a></li>
                        <li><a href="/gallery">Gallery</a></li>
                    </ul>
                </div>

                {/* COLUMN 2 */}
                <div className="footer-column widthFootCol">
                    <h4 onClick={() => toggleSection("legal")}>
                        Legal and Compliance <span className="arrow">{openSection === "legal" ? <img src={brandclrtopangle} /> : <img src={brandclrbotmangle} />}</span>
                    </h4>
                    <ul className={openSection === "legal" ? "open" : ""}>
                        <li><a href="/terms-and-condition">Terms of Use</a></li>
                        <li><a href="/privacy-policy">Privacy Policy</a></li>
                        <li><a href="/disclaimer">Disclaimer</a></li>
                    </ul>
                </div>

                {/* COLUMN 3 */}
                <div className="footer-column widthFootCol">
                    <h4 onClick={() => toggleSection("business")}>
                        Business Verticals <span className="arrow">{openSection === "business" ? <img src={brandclrtopangle} /> : <img src={brandclrbotmangle} />}</span>
                    </h4>
                    <ul className={openSection === "business" ? "open" : ""}>
                        <li><a href="/investment-banking">Investment Banking</a></li>
                        <li><a href="/asset-management">Asset Management</a></li>
                        <li><a href="/stock-broking">Stock Broking</a></li>
                        <li><a href="/institutional-equities">Institutional Equities</a></li>
                        <li><a href="/fintech-ai">Fintech & AI</a></li>
                    </ul>
                </div>

                {/* COLUMN 4 */}
                <div className="footer-column footer-column-logo">
                    <div className="logo-section foot-desktop-logo">
                        <img src={footlogo} alt="Company Logo" />
                    </div>

                    <div className="contact-info">
                        <p className="contactinfo-row-head brandcolor">Global Headquarters</p>

                        <div className="contact-row">
                            <img src={addicn} alt="" />
                            <p>
                                Pantothmath Nucleus House, Saki Vihar Road, <br />
                                Andheri East, Mumbai, India - 400072
                            </p>
                        </div>

                        <div className="contact-row">
                            <img src={callicn} alt="" />
                            <a href="tel:+02261946700">+022 61946700</a>
                        </div>

                        <div className="contact-row">
                            <img src={mailicn} alt="" />
                            <a href="mailto:info@pantomathgroup.com">info@pantomathgroup.com</a>
                        </div>
                    </div>

                    <div className="email-subscription">
                        <input type="email" placeholder="Enter email address" />
                        <button>Subscribe</button>
                    </div>
                </div>
            </div>

            <div className="social-icons">
                <a href="https://www.linkedin.com/in/pantomath-advisory-services-group-854750197/" target="_blank"><img src={linekdin} alt="" /></a>
                <a href="https://www.youtube.com/channel/UCPDK_k_mnUQCqw9I9JxjkEg" target="_blank"><img src={youtube} alt="" /></a>
                <a href="https://twitter.com/pantomath_group?lang=en" target="_blank"><img src={twitter} alt="" /></a>
                <a href="https://www.instagram.com/pantomath_group/" target="_blank"><img src={insta} alt="" /></a>
            </div>

            <div className="footer-copy">
                <p>Copyright © 2025 Pantomath Capital Advisors Pvt. Ltd.</p>
            </div>
        </footer>
    );
};

export default Footer;
