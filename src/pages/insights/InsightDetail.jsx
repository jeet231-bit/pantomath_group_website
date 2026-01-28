import { useParams } from "react-router-dom";
import insights from "./insightsdata.json";
import HomeInsightsSlider from "../../components/HomeInsightsSlider";

export default function InsightDetail() {
  const { slug } = useParams();

  const article = insights.articles.find(
    (item) => item.url === `/insights/${slug}`
  );

  if (!article) {
    return (
      <div style={{ padding: "120px", textAlign: "center" }}>
        Article not found
      </div>
    );
  }

  // related insights = all except current
  const related = insights.articles.filter(
    (item) => item.url !== article.url
  );

  return (
    <>
      {/* ================= HERO ================= */}
      <section
        style={{
          width: "100%",
          height: "400px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <img
          src={`/images/${article.featuredImage}.webp`}
          alt={article.name}
          draggable={false}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />

        {/* Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 80px",
            background:
              "linear-gradient(to right, rgba(0,0,0,0.65), rgba(0,0,0,0.15))",
            color: "#ffffff",
          }}
        >
          <span style={{ fontSize: "14px", opacity: 0.9 }}>
            {article.tag}
          </span>

          <h1 style={{ marginTop: "12px", maxWidth: "900px" }}>
            {article.name}
          </h1>

          <p style={{ marginTop: "8px", opacity: 0.85 }}>
            By {article.writer}
          </p>
        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <section className="insight-detail-content topgap100 bottomgap100">
        <div className="cust-container">
          <div className="article-body">
            {/* Intro */}
            {article.content?.p && <p>{article.content.p}</p>}

            {/* Sections */}
            {article.content?.sections?.map((section, index) => (
              <div key={index} className="article-section">
                {section.h2 && <h2>{section.h2}</h2>}
                {section.p && <p>{section.p}</p>}

                {section.ul && (
                  <ul>
                    {section.ul.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= RELATED INSIGHTS ================= */}
      {related.length > 0 && (
        <section className="related-insights topgap100 bottomgap100">
          <div className="cust-container">
            <h2 className="common-sec-title brandcolor">
              Related Insights
            </h2>

            <HomeInsightsSlider
              relatedData={related}
              hideTitle={true}
            />
          </div>
        </section>
      )}
    </>
  );
}
