import React from "react";
import footlogo from "../assets/images/footerLogo.svg";
import addicn from "../assets/images/icon-map.svg";
import callicn from "../assets/images/icon-call.svg";
import mailicn from "../assets/images/icon-email.svg";
import linekdin from "../assets/images/panto-linkdin.svg";
import youtube from "../assets/images/panto-youtube.svg";
import twitter from "../assets/images/panto-twitter.svg";
import insta from "../assets/images/panto-insta.svg";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">

                {/* COLUMN 1 */}
                <div className="footer-column thefirst-foot-col widthFootCol">
                    <h4>Company</h4>
                    <ul>
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">Careers</a></li>
                        <li><a href="#">Newsroom</a></li>
                        <li><a href="/gallery">Gallery</a></li>
                    </ul>
                </div>

                {/* COLUMN 2 */}
                <div className="footer-column widthFootCol">
                    <h4>Legal and Compliance</h4>
                    <ul>
                        <li><a href="#">Terms of Use</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Disclaimer</a></li>
                    </ul>
                </div>

                {/* COLUMN 3 */}
                <div className="footer-column widthFootCol">
                    <h4>Business Verticals</h4>
                    <ul>
                        <li><a href="#">Investment Banking</a></li>
                        <li><a href="#">Asset Management</a></li>
                        <li><a href="#">Stock Broking</a></li>
                        <li><a href="#">Institutional Equities</a></li>
                        <li><a href="#">Fintech & AI</a></li>
                    </ul>
                </div>

                {/* COLUMN 4 FIRST ON MOBILE */}
                <div className="footer-column footer-column-logo">
                    <div className="logo-section">
                        <img src={footlogo} alt="Company Logo" />
                    </div>


                    <div className="contact-info">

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
                <a href="#"><img src={linekdin} alt="" /></a>
                <a href="#"><img src={youtube} alt="" /></a>
                <a href="#"><img src={twitter} alt="" /></a>
                <a href="#"><img src={insta} alt="" /></a>
            </div>

            <div className="footer-copy">
                <p>Copyright © 2025 Pantomath Capital Advisors Pvt. Ltd.</p>
            </div>
        </footer>
    );
};

export default Footer;
