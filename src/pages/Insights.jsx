import { useState } from "react";
import branddigonalarw from "../assets/images/home/branddigonalarw.svg";
import leftarrowpag from "../assets/images/industries/leftarrpagination.svg";
import rightarrowpag from "../assets/images/industries/rightarrpagination.svg";
import insights from "./insights/insightsdata.json";

const data = Array.isArray(insights.articles) ? insights.articles : [];

export default function Insights() {
  const ITEMS_PER_PAGE = 3;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = data.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const getPaginationNumbers = () => {
    const pages = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(currentPage);

      if (currentPage + 1 <= totalPages) pages.push(currentPage + 1);
      if (currentPage + 2 <= totalPages) pages.push(currentPage + 2);

      if (currentPage < totalPages - 1) pages.push("...");
      pages.push(totalPages);
    }

    return [...new Set(pages)];
  };

  return (
    <>
      {/* Banner */}
      <section className="innerbannercontactus innerbaninsightpage first-section">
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

      {/* Insights Grid */}
      <section className="insights-wrapper topgap100 bottomgap100">
        <div className="cust-container">
          <div className="insgihtpagecardcontainer">
            {currentItems.map((item, i) => (
              <article
                className="insightpageinsight-card insight-card"
                key={item.url || i}
              >
                <div className="insightpageimage-wrap image-wrap">
                  <img
  src={`/images/${item.featuredImage}.webp`}
  alt={item.name}
/>
                </div>

                <div className="insightpagecard-content card-content">
                  <span className="date">{item.date}</span>
                  <h4 className="title">{item.tag}</h4>
                  <p className="description">{item.name}</p>

                  <a href={item.url} className="learn-more">
                    Learn More{" "}
                    <img src={branddigonalarw} alt="" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination-wrapper">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
                className="page-arrow"
              >
                <img src={rightarrowpag} alt="Previous page" />
              </button>

              {getPaginationNumbers().map((page, index) =>
                page === "..." ? (
                  <span key={index} className="dots">…</span>
                ) : (
                  <button
                    key={index}
                    className={`page-number ${
                      currentPage === page ? "active" : ""
                    }`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                )
              )}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
                className="page-arrow"
              >
                <img src={leftarrowpag} alt="Next page" />
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
