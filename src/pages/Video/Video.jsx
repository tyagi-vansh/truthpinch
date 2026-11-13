import { Link } from "react-router-dom";

import Header from "../../components/header/Header";
import BreakingNews from "../../components/BreakingNews/BreakingNews";
import Footer from "../../components/Footer/Footer";

import articles from "../../data/articles";

import "./Video.css";

/* YouTube channel URL */
const YT_CHANNEL = "https://www.youtube.com/@TruthPinch";

function PlayIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="white" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="rgba(0,0,0,0.55)" />
      <polygon points="10,8 18,12 10,16" fill="white" />
    </svg>
  );
}

function VideoCard({ article }) {
  return (
    <Link to={`/news/${article.slug}`} className="video-card">
      <div className={`video-card-thumb tone-${article.tone || "navy"}`}>
        <div className="video-card-play">
          <PlayIcon />
        </div>
        <span className="video-card-label">VIDEO</span>
      </div>
      <div className="video-card-body">
        <h3 className="video-card-title">{article.title}</h3>
        {article.excerpt && (
          <p className="video-card-excerpt">{article.excerpt}</p>
        )}
        <span className="video-card-time">{article.time}</span>
      </div>
    </Link>
  );
}

function Video() {
  const videoArticles = articles.filter((a) => a.categoryKey === "video");

  return (
    <>
      <Header />
      <BreakingNews />

      <main className="video-page">
        <div className="container">

          {/* ── Heading ── */}
          <div className="video-heading">
            <div className="video-heading-left">
              <span className="video-heading-accent" />
              <h1 className="video-heading-title">वीडियो</h1>
            </div>
            <a
              href={YT_CHANNEL}
              target="_blank"
              rel="noreferrer"
              className="video-yt-btn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
                <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
              </svg>
              YouTube चैनल देखें
            </a>
          </div>

          {/* ── Breadcrumb ── */}
          <div className="video-breadcrumb">
            <Link to="/">होम</Link>
            <span>/</span>
            <span>वीडियो</span>
          </div>

          {/* ── Featured embed placeholder ── */}
          <div className="video-featured">
            <div className="video-featured-embed">
              <div className="video-featured-placeholder">
                <PlayIcon />
                <p>Truth Pinch के लेटेस्ट वीडियो</p>
                <a
                  href={YT_CHANNEL}
                  target="_blank"
                  rel="noreferrer"
                  className="video-watch-btn"
                >
                  YouTube पर देखें
                </a>
              </div>
            </div>
            <div className="video-featured-info">
              <span className="video-featured-badge">LATEST</span>
              <h2>Truth Pinch — ताज़ा वीडियो खबरें</h2>
              <p>
                राजनीति, क्राइम, खेल और देश-दुनिया की ताज़ा खबरें अब वीडियो फॉर्मेट में।
                हमारे YouTube चैनल को सब्सक्राइब करें और पाएं हर बड़ी खबर सबसे पहले।
              </p>
              <a
                href={YT_CHANNEL}
                target="_blank"
                rel="noreferrer"
                className="video-subscribe-btn"
              >
                Subscribe करें
              </a>
            </div>
          </div>

          {/* ── Video articles grid ── */}
          {videoArticles.length > 0 && (
            <section className="video-section">
              <h2 className="video-section-title">और वीडियो</h2>
              <div className="video-grid">
                {videoArticles.map((article) => (
                  <VideoCard key={article.id} article={article} />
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

export default Video;
