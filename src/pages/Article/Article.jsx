import {
  ArrowLeft,
  Bookmark,
  Clock3,
  Facebook,
  Link as LinkIcon,
  Share2,
  Twitter,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";

import Header        from "../../components/header/Header";
import BreakingNews  from "../../components/BreakingNews/BreakingNews";
import NewsCard       from "../../components/NewsCard/NewsCard";
import SectionHeader  from "../../components/SectionHeader/SectionHeader";
import YouTubeSidebar from "../../components/YoutubeSidebar/YoutubeSidebar";
import Footer         from "../../components/Footer/Footer";

import { useWordPress } from "../../hooks/useWordPress";

import "./Article.css";

/* ── Relative time helper ─────────────────────────────── */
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

/* ── Formatted publish date ────────────────────────────── */
function formatDate(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("hi-IN", {
    day:   "2-digit",
    month: "long",
    year:  "numeric",
  });
}

/* ── Copy link ─────────────────────────────────────────── */
function copyLink() {
  navigator.clipboard.writeText(window.location.href).catch(() => {});
}

/* ── Loading skeleton ──────────────────────────────────── */
function ArticleSkeleton() {
  return (
    <div className="article-main">
      <div className="skeleton-box" style={{ height: 24, width: "30%", borderRadius: 4, marginBottom: 14 }} />
      <div className="skeleton-box" style={{ height: 42, width: "90%", borderRadius: 6, marginBottom: 10 }} />
      <div className="skeleton-box" style={{ height: 42, width: "70%", borderRadius: 6, marginBottom: 20 }} />
      <div className="skeleton-box" style={{ height: 400, borderRadius: 12 }} />
    </div>
  );
}

function Article() {
  const { slug } = useParams();

  // Fetch the single post by slug
  const { data: postList = [], loading, error } =
    useWordPress("/posts", { slug, per_page: 1 }, []);

  const article = postList[0] || null;

  // Related posts — same category, up to 3 (only fetch once article is loaded)
  const { data: related = [] } = useWordPress(
    article?.categoryId ? "/posts" : null,
    article?.categoryId
      ? { categories: article.categoryId, exclude: article.id, per_page: 3 }
      : {},
    []
  );

  /* ── Loading ── */
  if (loading) {
    return (
      <>
        <Header />
        <BreakingNews />
        <main className="article-page">
          <div className="container">
            <div className="article-layout">
              <ArticleSkeleton />
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  /* ── Error / 404 ── */
  if (error || !article) {
    return (
      <>
        <Header />
        <main className="article-not-found container">
          <div className="article-not-found-content">
            <span>404</span>
            <h1>खबर नहीं मिली</h1>
            <p>जिस खबर को आप खोज रहे हैं वह उपलब्ध नहीं है या उसे हटा दिया गया है।</p>
            <Link to="/" className="article-back-home">
              <ArrowLeft size={16} />
              वापस होम पर जाएं
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <BreakingNews />

      <main className="article-page">
        <div className="container">

          {/* Breadcrumb */}
          <div className="article-breadcrumb">
            <Link to="/">होम</Link>
            <span>/</span>
            <Link to={`/category/${article.categoryKey}`}>{article.category}</Link>
            <span>/</span>
            <span>खबर</span>
          </div>

          <div className="article-layout">

            {/* ── Main article ── */}
            <article className="article-main">

              <div className="article-category">{article.category}</div>

              <h1 className="article-title">{article.title}</h1>

              {article.excerpt && (
                <p className="article-excerpt">{article.excerpt}</p>
              )}

              {/* Meta row */}
              <div className="article-meta-row">
                <div className="article-author">
                  <div className="author-avatar">TP</div>
                  <div>
                    <strong>{article.author || "Truth Pinch डेस्क"}</strong>
                    <span>
                      <Clock3 size={12} />
                      {formatDate(article.publishedAt)}
                      {" • "}
                      {relativeTime(article.publishedAt)}
                    </span>
                  </div>
                </div>
                <div className="article-actions">
                  <button type="button" aria-label="Bookmark">
                    <Bookmark size={17} />
                  </button>
                  <button type="button" aria-label="Share" onClick={copyLink}>
                    <Share2 size={17} />
                  </button>
                </div>
              </div>

              {/* Hero image */}
              {article.imageUrl ? (
                <figure className="article-hero-figure">
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="article-hero-photo"
                    loading="lazy"
                  />
                </figure>
              ) : (
                <div className={`article-hero-image tone-${article.tone || "navy"}`}>
                  <span>TRUTH PINCH</span>
                </div>
              )}

              {/* Body — WordPress returns HTML; render it directly */}
              <div
                className="article-content"
                dangerouslySetInnerHTML={
                  article.content
                    ? { __html: article.content }
                    : undefined
                }
              >
                {!article.content && (
                  <p className="article-no-body">
                    इस खबर का विस्तृत विवरण जल्द प्रकाशित किया जाएगा।
                  </p>
                )}
              </div>

              {/* Share */}
              <div className="article-share">
                <span>खबर शेयर करें</span>
                <div>
                  <button
                    type="button"
                    aria-label="Facebook"
                    onClick={() =>
                      window.open(
                        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`,
                        "_blank"
                      )
                    }
                  >
                    <Facebook size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label="X"
                    onClick={() =>
                      window.open(
                        `https://x.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(article.title)}`,
                        "_blank"
                      )
                    }
                  >
                    <Twitter size={16} />
                  </button>
                  <button type="button" aria-label="Copy link" onClick={copyLink}>
                    <LinkIcon size={16} />
                  </button>
                </div>
              </div>

            </article>

            {/* ── Sidebar ── */}
            <aside className="article-sidebar">
              <YouTubeSidebar />
            </aside>

          </div>

          {/* ── Related articles ── */}
          {related.length > 0 && (
            <section className="article-related">
              <SectionHeader
                title="यह भी पढ़ें"
                link={`/category/${article.categoryKey}`}
              />
              <div className="article-related-grid">
                {related.map((rel) => (
                  <NewsCard key={rel.id} article={rel} />
                ))}
              </div>
            </section>
          )}

        </div>
      </main>

      <Footer />
    </>
  );
}

export default Article;
