import { Link } from "react-router-dom";

import Header       from "../../components/header/Header";
import BreakingNews from "../../components/BreakingNews/BreakingNews";
import NewsCard      from "../../components/NewsCard/NewsCard";
import Footer        from "../../components/Footer/Footer";

import { useWordPress } from "../../hooks/useWordPress";

import "./Home.css";

/* ── Relative time helper ────────────────────────────── */
function relativeTime(iso) {
  if (!iso) return "";
  const diff = Math.floor((Date.now() - new Date(iso)) / 60000);
  if (diff < 1)   return "अभी";
  if (diff < 60)  return `${diff} मिनट पहले`;
  const h = Math.floor(diff / 60);
  if (h < 24)     return `${h} घंटे पहले`;
  const d = Math.floor(h / 24);
  return `${d} दिन पहले`;
}

/* ── Skeleton components ─────────────────────────────── */
function HeroSkeleton() {
  return <div className="hero-featured skeleton-box" style={{ aspectRatio: "16/9" }} />;
}
function CardSkeleton() {
  return <div className="skeleton-box" style={{ height: 280, borderRadius: 10 }} />;
}

function Home() {
  // Featured article — WordPress "sticky" post
  const { data: featuredList = [], loading: featuredLoading } =
    useWordPress("/posts", { sticky: 1, per_page: 1 }, []);

  const featured = featuredList[0] || null;

  // Latest 4 articles for the grid
  const { data: latest = [], loading: latestLoading } =
    useWordPress("/posts", { per_page: 4, orderby: "date", order: "desc" }, []);

  // ताज़ा अपडेट — 5 newest post titles
  const { data: taza = [], loading: tazaLoading } =
    useWordPress("/posts", { per_page: 5, orderby: "date", order: "desc", _fields: "id,slug,title,date" }, [], false);

  return (
    <>
      <Header />
      <BreakingNews />

      <main className="home-main">
        <div className="container">

          {/* ── HERO ── */}
          <section className="hero-section">

            {featuredLoading ? <HeroSkeleton /> : featured ? (
              <Link
                to={`/news/${featured.slug}`}
                className="hero-featured"
                aria-label={featured.title}
              >
                <div
                  className={`hero-img tone-${featured.tone || "navy"}`}
                  style={
                    featured.imageUrl
                      ? {
                          backgroundImage: `url(${featured.imageUrl})`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }
                      : {}
                  }
                >
                  {!featured.imageUrl && <span>TRUTH PINCH</span>}
                </div>

                <div className="hero-overlay">
                  <span className="hero-cat">{featured.category}</span>
                  <h1 className="hero-title">{featured.title}</h1>
                  {featured.excerpt && (
                    <p className="hero-excerpt">{featured.excerpt}</p>
                  )}
                  <span className="hero-time">
                    {relativeTime(featured.publishedAt)}
                  </span>
                </div>
              </Link>
            ) : null}

            {/* ताज़ा अपडेट panel */}
            <aside className="taza-panel">
              <div className="taza-header">
                <span className="taza-accent" aria-hidden="true" />
                <h2 className="taza-title">ताज़ा अपडेट</h2>
              </div>

              <ul className="taza-list">
                {tazaLoading
                  ? [1, 2, 3].map((i) => (
                      <li key={i} className="taza-item">
                        <div className="taza-link">
                          <div className="skeleton-line" style={{ width: "90%" }} />
                          <div className="skeleton-line" style={{ width: "40%", marginTop: 6 }} />
                        </div>
                      </li>
                    ))
                  : taza.map((item, idx) => (
                      <li key={item.id} className="taza-item">
                        <Link to={`/news/${item.slug}`} className="taza-link">
                          <span className="taza-item-title">
                            {item.title?.rendered || item.title || ""}
                          </span>
                          <span className="taza-item-time">
                            {relativeTime(item.date)}
                          </span>
                        </Link>
                        {idx < taza.length - 1 && <hr className="taza-divider" />}
                      </li>
                    ))}
              </ul>
            </aside>

          </section>

          {/* ── लेटेस्ट खबरें ── */}
          <section className="latest-section">
            <div className="latest-header">
              <h2 className="latest-title">लेटेस्ट खबरें</h2>
              <Link to="/category/india" className="latest-see-all">
                सभी देखें &rsaquo;
              </Link>
            </div>

            <div className="latest-grid">
              {latestLoading
                ? [1, 2, 3, 4].map((i) => <CardSkeleton key={i} />)
                : latest.map((article) => (
                    <NewsCard key={article.id} article={article} />
                  ))}
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </>
  );
}

export default Home;
