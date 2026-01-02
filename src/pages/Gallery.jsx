import { useState } from "react";
import img1 from "../assets/images/Gallery/Galley 1.png";
import img2 from "../assets/images/Gallery/Galley 2.png";
import img3 from "../assets/images/Gallery/Galley 3.png";
import img4 from "../assets/images/Gallery/Galley 4.png";
import img5 from "../assets/images/Gallery/Galley 5.png";
import img6 from "../assets/images/Gallery/Galley 6.png";

const Insights = () => {
const services = [
    {
      title: "Listing Ceremony of Sanstar",
      desc: "",
      image: img1,
    },
    {
      title: "Listing Ceremony of Aeroflex",
      desc: "",
      image: img2,
    },
    {
      title: "Listing Ceremony of VPRP",
      desc: "",
      image: img3,
    },
    {
      title: "Bombay Stock Exchange felicitating...",
      desc: "",
      image: img4,
    },
    {
      title: "Listing Ceremony of Exxaro Tiles",
      desc: "Managing SEBI-registered AIFs and MF Schemes that identify high-potential businesses and provide capital for long-term value creation.",
      image: img5,
    },
    {
      title: "With Shri Dr. Bhagwat Karad, Hon. Union...",
      desc: "",
      image: img6,
    },
  ];
  const visible = window.innerWidth <= 780 ? 1 : 3;
  const [current, setCurrent] = useState(0);
  const maxVisualIndex = services.length - visible;
  const maxCounterIndex = services.length - 1;
  const next = () => {
    if (current < maxCounterIndex) {
      setCurrent(current + 1);
    }
  };

  const prev = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };
  return (
  <>
  <section className="innerbannergallery">
        <div className="cust-container">
          <div className="banniner-title">
            <h1>Gallery</h1>
            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item">Gallery</li>
            </ul>
          </div>
        </div>
      </section>
  <section className="financial-section">
        <div className="financial-container">
          <div className="financial-cards">
            {services.map((item, index) => (
              <div className="financial-card" key={index}>
                <img src={item.image} alt={item.title} />
                <div className="card-overlay">
                  
                  <h3>{item.title}</h3>
                  {item.desc && <p>{item.desc}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* FOOTER */}
        <div className="slider-footer">

          {/* PAGINATION */}
          <div className="pagination">
            <button
              className="page-btn arrow"
              onClick={prev}
              disabled={current === 0}
            >
              ‹
            </button>

            {services.map((_, index) => {
              // show first, last, current & neighbors
              if (
                index === 0 ||
                index === services.length - 1 ||
                Math.abs(index - current) <= 1
              ) {
                return (
                  <button
                    key={index}
                    className={`page-btn ${current === index ? "active" : ""}`}
                    onClick={() => setCurrent(index)}
                  >
                    {index + 1}
                  </button>
                );
              }

              // dots logic
              if (
                (index === current - 2 && current > 2) ||
                (index === current + 2 && current < services.length - 3)
              ) {
                return (
                  <span key={index} className="dots">
                    …
                  </span>
                );
              }

              return null;
            })}

            <button
              className="page-btn arrow"
              onClick={next}
              disabled={current === services.length - 1}
            >
              ›
            </button>
          </div>
        </div>
      </section>
      </>
  );
};
      export default Insights