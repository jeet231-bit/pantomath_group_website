import { useState } from "react";
import galleryimg1 from '../assets/images/Gallery/galleryimg1.webp'
import galleryimg2 from '../assets/images/Gallery/galleryimg2.webp'
import galleryimg3 from '../assets/images/Gallery/galleryimg3.webp'
import galleryimg5 from '../assets/images/Gallery/galleryimg5.webp'
import galleryimg6 from '../assets/images/Gallery/galleryimg6.webp'
import galleryimg4 from '../assets/images/Gallery/galleryimg4.webp'
import leftarrowpag from "../assets/images/industries/leftarrpagination.svg";
import rightarrowpag from "../assets/images/industries/rightarrpagination.svg";


const galleryData = [
  { id: 1, image: galleryimg1, title: "Listing Ceremony of Sanstar" },
  { id: 2, image: galleryimg2, title: "Listing Ceremony of Aeroflex" },
  { id: 3, image: galleryimg3, title: "Listing Ceremony of VPRP" },
  { id: 4, image: galleryimg4, title: "Bombay Stock Exchange felicitating..." },
  { id: 5, image: galleryimg5, title: "Listing Ceremony of Exxaro Tiles" },
  { id: 6, image: galleryimg6, title: "With Shri Dr. Bhagwat Karad, Hon. Union..." },
  { id: 7, image: galleryimg1, title: "With Shri Dr. Bhagwat Karad, Hon. Union..." },
  { id: 8, image: galleryimg2, title: "With Shri Dr. Bhagwat Karad, Hon. Union..."},
  { id: 10, image: galleryimg4, title: "Bombay Stock Exchange felicitating..." },
  { id: 11, image: galleryimg5, title: "Listing Ceremony of Sanstar" },
  { id: 12, image: galleryimg6, title: "With Shri Dr. Bhagwat Karad, Hon. Union..." },
  { id: 13, image: galleryimg1, title: "Listing Ceremony of Sanstar" },
  { id: 14, image: galleryimg2, title: "With Shri Dr. Bhagwat Karad, Hon. Union..." },
  { id: 15, image: galleryimg3, title: "Listing Ceremony of VPRP" },
  { id: 16, image: galleryimg4, title: "Bombay Stock Exchange felicitating..." },
  { id: 17, image: galleryimg5, title: "Listing Ceremony of Exxaro Tiles" },
  { id: 18, image: galleryimg6, title: "With Shri Dr. Bhagwat Karad, Hon. Union..." },
  { id: 19, image: galleryimg6, title: "Listing Ceremony of Sanstar" },
  { id: 20, image: galleryimg1, title: "With Shri Dr. Bhagwat Karad, Hon. Union..." },
  { id: 21, image: galleryimg2, title: "Listing Ceremony of Aeroflex" },
  { id: 22, image: galleryimg3, title: "Listing Ceremony of VPRP" },
  { id: 23, image: galleryimg4, title: "Bombay Stock Exchange felicitating..." },
  { id: 24, image: galleryimg5, title: "With Shri Dr. Bhagwat Karad, Hon. Union..." },
  { id: 25, image: galleryimg6, title: "Listing Ceremony of Sanstar" },
  { id: 26, image: galleryimg6, title: "With Shri Dr. Bhagwat Karad, Hon. Union..." },
  { id: 27, image: galleryimg1, title: "Listing Ceremony of Sanstar" },
  { id: 28, image: galleryimg2, title: "With Shri Dr. Bhagwat Karad, Hon. Union..." },
  { id: 29, image: galleryimg3, title: "Listing Ceremony of VPRP" },
  { id: 30, image: galleryimg4, title: "With Shri Dr. Bhagwat Karad, Hon. Union..." },
  { id: 31, image: galleryimg5, title: "Listing Ceremony of Exxaro Tiles" },
  { id: 32, image: galleryimg6, title: "With Shri Dr. Bhagwat Karad, Hon. Union..." },
  { id: 33, image: galleryimg3, title: "Listing Ceremony of VPRP" },
  { id: 34, image: galleryimg4, title: "With Shri Dr. Bhagwat Karad, Hon. Union..." },
  { id: 35, image: galleryimg5, title: "Listing Ceremony of Exxaro Tiles" },
  { id: 36, image: galleryimg6, title: "With Shri Dr. Bhagwat Karad, Hon. Union..." },
];


const Gallery = () => {
  const ITEMS_PER_PAGE = 6;

  const [currentPage, setCurrentPage] = useState(1);
 
   const totalPages = Math.ceil(galleryData.length / ITEMS_PER_PAGE);
 
   const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
   const currentItems = galleryData.slice(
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

    if (currentPage < totalPages - 2) {
      pages.push("...");
    }

    pages.push(totalPages);
  }

  return [...new Set(pages)];
};


  return (
    <>
      <section className="innerbannercontactus innerbangallary first-section">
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

      <section className="mygallerypage-section bottomgap100 topgap100">
        <div className="cust-container">
          <div className="mygallerypage-grid">
            {currentItems.map((item) => (
              <div className="mygallerypage-card" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div className="mygallerypage-overlay">
                  <h4>{item.title}</h4>
                </div>
              </div>
            ))}
          </div>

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
      </section>

    </>
  );
};
export default Gallery