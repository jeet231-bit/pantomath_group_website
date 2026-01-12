import React, { useEffect, useRef, useState } from "react";
import slideone from "../assets/images/home/slideone.webp";
import slidetwo from "../assets/images/home/slidetwo.webp";
import whitearw from "../assets/images/home/whitearw.svg";

const TABS = [
  {
    id: 0,
    label: "Pantomath at the Forefront",
    title: "A Trusted Financial<br/> Services Conglomerate",
    link: "Explore Pantomath Group",
    linkUrl: '#',
    image: slideone,
  },
  {
    id: 1,
    label: "Inside India’s Financial Landscape",
    title: "Powering Growth Across India’s <br/> Financial Landscape",
    link: "Explore Our IB Vertical",
    linkUrl: '#',
    image: slidetwo,
  },
];

const AUTO_DELAY = 4000;

const HeroTabs = () => {
  const [activeTab, setActiveTab] = useState(0);
  const intervalRef = useRef(null);

  const startAutoSlide = () => {
    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % TABS.length);
    }, AUTO_DELAY);
  };

  useEffect(() => {
    startAutoSlide();
    return () => clearInterval(intervalRef.current);
  }, []);

  const handleTabClick = (index) => {
    setActiveTab(index);
    startAutoSlide(); //  reset timer on click
  };

  return (
    <section className="homr-hero-banner">
      {TABS.map((tab, index) => (
        <div
          key={tab.id}
          className={`hero-slide ${activeTab === index ? "active" : ""}`}
          style={{ backgroundImage: `url(${tab.image})` }}
        >
          {activeTab === index && (
            <div className="hero-content">
              <span className="eyebrow">{tab.label}</span>
              <h1 dangerouslySetInnerHTML={{ __html: tab.title }} />
              <a href={tab.linkUrl} className="hero-link comon-cta">
                <span>{tab.link}</span>
                <span className="arowbtnicn"><img src={whitearw} /></span>
              </a>
            </div>
          )}
        </div>
      ))}

      {/* Tabs */}
        <div className="hero-tabs-nav">
          {TABS.map((tab, index) => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === index ? "active" : ""}`}
              onClick={() => handleTabClick(index)}
            >
              {tab.label}
            </button>
          ))}
        </div>
    </section>
  );
};

export default HeroTabs;
