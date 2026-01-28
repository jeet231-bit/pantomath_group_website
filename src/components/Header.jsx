import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Headlogo from "../assets/images/pantowhitelogo.svg";
import HeadlogoDark from "../assets/images/pantodarklogo.svg";
import bottomangle from "../assets/images/bottomanglewhite.svg";
import bottomangleclk from "../assets/images/bottomangle-grey.svg";
import DiagArrowicn from "../assets/images/diagonalarw.svg";
import greyarrowicn from "../assets/images/diagonalarw.svg";
import hamburger from "../assets/images/hamburgericn.svg";
import hamburgerclose from "../assets/images/hamburgerclose.svg";

const Header = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [openMenu, setOpenMenu] = useState(null);
    const [isFixed, setIsFixed] = useState(false);

    const headerRef = useRef(null);
    const { pathname } = useLocation();
    const isNotHome = pathname !== "/";

    useEffect(() => {
        if (!headerRef.current) return;

        if (!isNotHome) {
            document.documentElement.style.removeProperty("--header-height");
            return;
        }

        const updateHeaderHeight = () => {
            const height = headerRef.current.offsetHeight;
            document.documentElement.style.setProperty("--header-height", `${height}px`);
        };

        updateHeaderHeight();
        window.addEventListener("resize", updateHeaderHeight);

        return () => {
            window.removeEventListener("resize", updateHeaderHeight);
            document.documentElement.style.removeProperty("--header-height");
        };
    }, [isNotHome]);

    useEffect(() => {
        const handleScroll = () => {
            setIsFixed(window.scrollY > 0);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleSubMenu = (name) => {
        setOpenMenu(openMenu === name ? null : name);
    };

    return (
        <header
            ref={headerRef}
            className={`header ${isFixed ? "fixed" : "absolute"} ${mobileOpen ? "open" : ""} ${isNotHome ? "not-home" : ""}`}
        >
            <div className="cust-container">
                <div className="navbar">

                    {/* LOGO */}
                    <div className="head-logo">
                        <a href="/">
                            <img src={Headlogo} alt="Logo" className="logo-default" />
                            <img src={HeadlogoDark} alt="Logo Dark" className="logo-hover" />
                        </a>
                    </div>

                    {/* DESKTOP MENU */}
                    <nav className="nav-links desktop-only">

                        {/* ABOUT US */}
                        <div className="nav-item has-sub">
                            About Us <span className="arrow"><img src={bottomangle} alt="" /></span>
                            <div className="dropdown">
                                <div className="dropdown-inner">
                                    <a href="/about">Who We Are</a>
                                    <a href="/leadership">Leadership</a>
                                </div>
                            </div>
                        </div>

                        {/* BUSINESS VERTICALS */}
                        <div className="nav-item has-sub">
                            Business Verticals <span className="arrow"><img src={bottomangle} alt="" /></span>
                            <div className="dropdown">
                                <div className="dropdown-inner">
                                    <a href="/businessverticals" className="dropdownfstchld">
                                        Business Verticals <img src={DiagArrowicn} alt="" />
                                    </a>
                                    <a href="/business-verticals/investment-banking">Investment Banking</a>
                                    <a href="/business-verticals/asset-management">Asset Management</a>
                                    <a href="/business-verticals/stock-broking">Stock Broking</a>
                                    <a href="/business-verticals/institutional-equities">Institutional Equities</a>
                                    <a href="/business-verticals/fintech-ai">Fintech & AI</a>
                                </div>
                            </div>
                        </div>

                        {/* INDUSTRIES */}
                        <div className="nav-item has-sub">
                            Industries <span className="arrow"><img src={bottomangle} alt="" /></span>
                            <div className="dropdown">
                                <div className="dropdown-inner">
                                    <a href="/industry" className="dropdownfstchld">
                                        Industries <img src={DiagArrowicn} alt="" />
                                    </a>
                                    <a href="/industries/consumer-trade">Consumer & Trade</a>
                                    <a href="/industries/industrial-manufacturing">Industrial & Manufacturing</a>
                                    <a href="/industries/energy-material">Energy & Material</a>
                                    <a href="/industries/healthcare">Healthcare</a>
                                    <a href="/industries/digital-technology">Digital & Technology</a>
                                    <a href="/industries/business-services">Business Services</a>
                                </div>
                            </div>
                        </div>

                        <a className="nav-item" href="/insight">Insights</a>
                        <a className="nav-item headerBtn" href="/contactus">Contact Us</a>
                    </nav>

                    {/* MOBILE TOGGLE */}
                    <div className="hamburger" onClick={() => setMobileOpen(!mobileOpen)}>
                        {mobileOpen ? <img src={hamburgerclose} /> : <img src={hamburger} />}
                    </div>
                </div>

                {/* MOBILE MENU */}
                {mobileOpen && (
                    <div className="mobile-menu">

                        {/* ABOUT US */}
                        <div className="mobile-item-outer">
                            <div className="mobile-item" onClick={() => toggleSubMenu("about")}>
                                About Us
                                <span className={`mobile-arrow ${openMenu === "about" ? "rotate" : ""}`}>
                                    <img src={bottomangleclk} alt="" />
                                </span>
                            </div>
                            <div className={`mobile-submenu ${openMenu === "about" ? "show" : ""}`}>
                                <a href="/about">Who We Are</a>
                                <a href="/leadership">Leadership</a>
                            </div>
                        </div>

                        {/* BUSINESS VERTICALS */}
                        <div className="mobile-item-outer">
                            <div className="mobile-item" onClick={() => toggleSubMenu("verticals")}>
                                Business Verticals
                                <span className={`mobile-arrow ${openMenu === "verticals" ? "rotate" : ""}`}>
                                    <img src={bottomangleclk} alt="" />
                                </span>
                            </div>
                            <div className={`mobile-submenu ${openMenu === "verticals" ? "show" : ""}`}>
                                <a href="/businessverticals" className="dropdownfstchld mobdropdownfirst">
                                    Business Verticals <img src={greyarrowicn} alt="" />
                                </a>
                                <a href="/business-verticals/investment-banking">Investment Banking</a>
                                <a href="/business-verticals/asset-management">Asset Management</a>
                                <a href="/business-verticals/stock-broking">Stock Broking</a>
                                <a href="/business-verticals/institutional-equities">Institutional Equities</a>
                                <a href="/business-verticals/fintech-ai">Fintech & AI</a>
                            </div>
                        </div>

                        {/* INDUSTRIES */}
                        <div className="mobile-item-outer">
                            <div className="mobile-item" onClick={() => toggleSubMenu("industries")}>
                                Industries
                                <span className={`mobile-arrow ${openMenu === "industries" ? "rotate" : ""}`}>
                                    <img src={bottomangleclk} alt="" />
                                </span>
                            </div>
                            <div className={`mobile-submenu ${openMenu === "industries" ? "show" : ""}`}>
                                <a href="/industry" className="dropdownfstchld mobdropdownfirst">
                                    Industries <img src={greyarrowicn} alt="" />
                                </a>
                                <a href="/industries/consumer-trade">Consumer & Trade</a>
                                <a href="/industries/industrial-manufacturing">Industrial & Manufacturing</a>
                                <a href="/industries/energy-material">Energy & Material</a>
                                <a href="/industries/healthcare">Healthcare</a>
                                <a href="/industries/digital-technology">Digital & Technology</a>
                                <a href="/industries/business-services">Business Services</a>
                            </div>
                        </div>

                        <div className="mobile-item-outer">
                            <a className="mobile-item" href="/insight">Insights</a>
                        </div>
                        <div className="mobile-item-outer">
                            <a className="mobile-item" href="/contactus">Contact Us</a>
                        </div>

                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
