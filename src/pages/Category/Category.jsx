import { Link, useParams } from "react-router-dom";

import Header       from "../../components/header/Header";
import BreakingNews from "../../components/BreakingNews/BreakingNews";
import NewsCard      from "../../components/NewsCard/NewsCard";
import Footer        from "../../components/Footer/Footer";

import { useWordPress } from "../../hooks/useWordPress";

import "./Category.css";

const categoryNames = {
  politics:      "राजनीति",
  crime:         "क्राइम",
  business:      "बिजनेस",
  entertainment: "मनोरंजन",
  sports:        "खेल",
  tech:          "टेक",
  lifestyle:     "लाइफस्टाइल",
  india:         "राष्ट्रीय",
  world:         "विदेश",
  video:         "वीडियो",
};

function CardSkeleton() {
  return <div className="skeleton-box" style={{ height: 280, borderRadius: 10 }} />;
}

function Category() {
  const { slug } = useParams();
  const displayName = categoryNames[slug] || slug;

  // WordPress REST API: filter posts by category slug
  // We fetch matching category term first, then get posts for it.
  const { data: catTerms = [], loading: catLoading } = useWordPress(
    "/categories",
    { slug, per_page: 1 },
    [],
    false   // raw — we only need the id
  );

  const catId = catTerms[0]?.id;

  const { data: articles = [], loading: postsLoading, error } = useWordPress(
    catId ? "/posts" : null,
    catId ? { categories: catId, per_page: 100, orderby: "date", order: "desc" } : {},
    []
  );

  const loading = catLoading || postsLoading;

  return (
    <>
      <Header />
      <BreakingNews />

      <main className="category-page">
        <div className="container">

          {/* Heading */}
          <div className="category-heading">
            <div className="category-heading-left">
              <span className="category-heading-accent" />
              <h1 className="category-heading-title">{displayName}</h1>
            </div>
            {!loading && (
              <span className="category-count">{articles.length} खबरें</span>
            )}
          </div>

          {/* Breadcrumb */}
          <div className="category-breadcrumb">
            <Link to="/">होम</Link>
            <span>/</span>
            <span>{displayName}</span>
          </div>

          {/* Error state */}
          {error && (
            <div className="category-empty">
              <div className="category-empty-icon">⚠️</div>
              <h2>खबरें लोड नहीं हो सकीं</h2>
              <p>कृपया पेज रिफ्रेश करें।</p>
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="category-grid">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          )}

          {/* Articles */}
          {!loading && !error && articles.length > 0 && (
            <div className="category-grid">
              {articles.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          )}

          {/* Empty */}
          {!loading && !error && articles.length === 0 && (
            <div className="category-empty">
              <div className="category-empty-icon">📰</div>
              <h2>इस श्रेणी में अभी कोई खबर नहीं है</h2>
              <p>जल्द ही यहां नई खबरें प्रकाशित की जाएंगी।</p>
              <Link to="/" className="category-empty-btn">होम पर वापस जाएं</Link>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </>
  );
}

export default Category;
