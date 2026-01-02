import { useState } from "react";
import insight1 from "../assets/images/home/insight1.png";
import insight2 from "../assets/images/home/insight2.png";
import insight3 from "../assets/images/home/insight3.png";

const Insights = () => {
  const insights = [
    {
      date: "20th May 2025",
      category: "Investment Banking",
      title:
        "Understanding the IPO Journey: A Complete Guide for Entrepreneurs",
      image: insight1,
    },
    {
      date: "20th May 2025",
      category: "Investment Banking",
      title: "AI and Technology Transformation in <br> Investment Banking",
      image: insight2,
    },
    {
      date: "20th May 2025",
      category: "Investment Banking",
      title:
        "Valuation Methodologies in Investment Banking: From DCF to Comparable Analysis",
      image: insight3,
    },
    {
      date: "20th May 2025",
      category: "Investment Banking",
      title:
        "Understanding the IPO Journey: A Complete Guide for Entrepreneurs",
      image: insight1,
    },
    {
      date: "20th May 2025",
      category: "Investment Banking",
      title: "AI and Technology Transformation in <br> Investment Banking",
      image: insight2,
    },
    {
      date: "20th May 2025",
      category: "Investment Banking",
      title:
        "Valuation Methodologies in Investment Banking: From DCF to Comparable Analysis",
      image: insight3,
    },
  ];

  const visible = window.innerWidth <= 780 ? 1 : 3;

  const [current, setCurrent] = useState(0);

  const maxVisualIndex = insights.length - visible;
  const maxCounterIndex = insights.length - 1;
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
      <section className="innerbannerinsights">
        <div className="cust-container">
          <div className="banniner-title">
            <h1>Insights</h1>
            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="/">Home</a>
              </li>
              <li className="breadcrumb-item">Insights</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Investment Banking Section*/}
      {/* <section className="insight-sec">
                <div className="cust-container">
                    <div className="row">
                        {insights.map((person, i) => (
                            <div className="col-md-4">
                                <a href={person.proflink}>
                                    <div className="insisght-item" key={i}>
                                        <div className="insi-item-img">
                                            <img src={person.img} alt={person.name} className="Insights" />
                                        </div>

                                        <div className="insi-info lightpink-bg">
                                            <div className="insi-catgry">
                                                <span>{person.insiCat}</span>
                                            </div>
                                            <div className="insi-desc">
                                                <h3>{person.title}</h3>
                                                <p>{person.pubDate}</p>
                                            </div>
                                            <div className="commcon-head" style={{ marginTop: "auto" }}>
                                                <a href="">Learn More <img src={arowIcn} /></a>
                                            </div>

                                        </div>
                                    </div>
                                </a>
                            </div>
                        ))}
                        
                    </div>
                </div>
            </section> */}
      <section className="keyinsights">
        {/* SLIDER */}
        <div className="slider-container">
          <div
            className="slider-track"
            style={{
              transform: `translateX(-${
                Math.min(current, maxVisualIndex) * (100 / visible)
              }%)`,
            }}
          >
            {insights.map((item, i) => (
              <div className="insight-card img" key={i}>
                <img src={item.image} alt={item.title} />
                <span className="date">{item.date}</span>
                <span className="category">{item.category}</span>
                <h3>{item.title}</h3>
                <a href="#">Learn More →</a>
              </div>
            ))}
          </div>
        </div>

        {/* FOOTER */}
        <div className="slider-footer">
          {/* COUNT */}
          {/* <span className="count">
            {String(current + 1).padStart(2, "0")}/
            {String(insights.length).padStart(2, "0")}
          </span> */}

          {/* PAGINATION */}
          <div className="pagination">
            <button
              className="page-btn arrow"
              onClick={prev}
              disabled={current === 0}
            >
              ‹
            </button>

            {insights.map((_, index) => {
              // show first, last, current & neighbors
              if (
                index === 0 ||
                index === insights.length - 1 ||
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
                (index === current + 2 && current < insights.length - 3)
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
              disabled={current === insights.length - 1}
            >
              ›
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Insights;
