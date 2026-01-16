
import react, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import keyinsi1 from "../assets/images/home/keyinsi1.webp";
import keyinsi2 from "../assets/images/home/keyinsi2.webp";
import keyinsi3 from "../assets/images/home/keyinsi3.webp";
import branddigonalarw from "../assets/images/home/branddigonalarw.svg";
import leftarrowpag from "../assets/images/industries/leftarrpagination.svg";
import rightarrowpag from "../assets/images/industries/rightarrpagination.svg";
const data = [
  {
    image: keyinsi1,
    date: "20 May 2023",
    title: "Investment Banking",
    description:
      "Understanding the IPO Journey: A Complete Guide for Entrepreneurs",
  },
  {
    image: keyinsi2,
    date: "22 May 2023",
    title: "Investment Banking",
    description:
      "AI and Technology Transformation in Investment Banking",
  },
  {
    image: keyinsi3,
    date: "26 May 2023",
    title: "Investment Banking",
    description:
      "Valuation Methodologies in Investment Banking: From DCF to Comparable Analysis",
  },
  {
    image: keyinsi1,
    date: "20 May 2023",
    title: "Investment Banking",
    description:
      "Understanding the IPO Journey: A Complete Guide for Entrepreneurs",
  },
  {
    image: keyinsi2,
    date: "22 May 2023",
    title: "Investment Banking",
    description:
      "AI and Technology Transformation in Investment Banking",
  },
  {
    image: keyinsi3,
    date: "26 May 2023",
    title: "Investment Banking",
    description:
      "Valuation Methodologies in Investment Banking: From DCF to Comparable Analysis",
  },
];

export default function Insights() {
  const ITEMS_PER_PAGE = 3;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = data.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const getPaginationNumbers = () => {
    const pages = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(currentPage);

      if (currentPage + 1 <= totalPages) {
        pages.push(currentPage + 1);
      }

      if (currentPage + 2 <= totalPages) {
        pages.push(currentPage + 2);
      }

      // 👇 IMPORTANT FIX
      if (currentPage < totalPages - 1) {
        pages.push("...");
      }

      pages.push(totalPages);
    }

    return [...new Set(pages)];
  };



  return (
    <>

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


      <section className="insights-wrapper topgap100 bottomgap100">
        <div className="cust-container">
          <div className="insgihtpagecardcontainer">
            {currentItems.map((item, i) => (
              <article className="insightpageinsight-card insight-card" key={i}>
                <div className="insightpageimage-wrap image-wrap">
                  <img src={item.image} alt={item.title} />
                </div>

                <div className="insightpagecard-content card-content">
                  <span className="date">{item.date}</span>
                  <h4 className="title">{item.title}</h4>
                  <p className="description">{item.description}</p>

                  <a href="#" className="learn-more">
                    Learn More <img src={branddigonalarw} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* pagination  */}

          <div className="pagination-wrapper">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
              className="page-arrow"
            >
              <img src={rightarrowpag} />
            </button>

            {getPaginationNumbers().map((page, index) =>
              page === "..." ? (
                <span key={index} className="dots">…</span>
              ) : (
                <button
                  key={index}
                  className={`page-number ${currentPage === page ? "active" : ""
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
              <img src={leftarrowpag} />
            </button>
          </div>


        </div>
      </section >

    </>
  );
}

