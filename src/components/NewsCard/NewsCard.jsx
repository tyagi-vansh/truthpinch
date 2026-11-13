import { Link } from "react-router-dom";
import "./NewsCard.css";

/* ── Relative time helper ────────────────────────────── */
function relativeTime(iso) {
  if (!iso) return "";
  const diff = Math.floor((Date.now() - new Date(iso)) / 60000);
  if (diff < 1)  return "अभी";
  if (diff < 60) return `${diff} मिनट पहले`;
  const h = Math.floor(diff / 60);
  if (h < 24)    return `${h} घंटे पहले`;
  const d = Math.floor(h / 24);
  return `${d} दिन पहले`;
}

function NewsCard({ article }) {
  const {
    slug,
    category  = "",
    title     = "",
    excerpt   = "",
    imageUrl  = null,
    publishedAt,
    tone      = "navy",
  } = article;

  return (
    <Link to={`/news/${slug}`} className="news-card">

      {/* Thumbnail — real image or colour placeholder */}
      {imageUrl ? (
        <div className="news-card-img">
          <img src={imageUrl} alt={title} loading="lazy" />
        </div>
      ) : (
        <div className={`news-card-img tone-${tone}`}>
          <span>{category}</span>
        </div>
      )}

      {/* Body */}
      <div className="news-card-body">

        <span className="news-card-cat">{category}</span>

        <h3 className="news-card-title">{title}</h3>

        {excerpt && (
          <p className="news-card-excerpt">{excerpt}</p>
        )}

        <span className="news-card-time">{relativeTime(publishedAt)}</span>

      </div>

    </Link>
  );
}

export default NewsCard;
