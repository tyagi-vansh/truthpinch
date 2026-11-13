import { Link }         from "react-router-dom";
import { useWordPress }  from "../../hooks/useWordPress";

import "./BreakingNews.css";

const FALLBACK_HEADLINES = [
  "Truth Pinch पर पढ़िए देश-दुनिया की ताज़ा खबरें",
  "राजनीति • क्राइम • बिजनेस • खेल • टेक • मनोरंजन",
  "सच की चुटकी, हर खबर सटीक — Truth Pinch",
];

function IconBell() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

function getTodayHindi() {
  const days   = ["रविवार","सोमवार","मंगलवार","बुधवार","गुरुवार","शुक्रवार","शनिवार"];
  const months = ["जनवरी","फरवरी","मार्च","अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर"];
  const d = new Date();
  return `${days[d.getDay()]}, ${String(d.getDate()).padStart(2,"0")} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function BreakingNews() {
  // Fetch posts tagged "breaking" — tag slug must be "breaking" in WordPress
  const { data: tagList = [] } = useWordPress("/tags", { slug: "breaking", per_page: 1 }, [], false);
  const breakingTagId = tagList[0]?.id;

  const { data: headlines = [] } = useWordPress(
    breakingTagId ? "/posts" : null,
    breakingTagId
      ? { tags: breakingTagId, per_page: 8, orderby: "date", order: "desc", _fields: "id,slug,title" }
      : {},
    [],
    false   // keep raw WP shape — we only need title.rendered + slug
  );

  const tickerText = headlines.length > 0
    ? headlines.map((h) => h.title?.rendered || "").join("  •  ")
    : FALLBACK_HEADLINES.join("  •  ");

  return (
    <div className="breaking-bar">
      <div className="breaking-bar-inner">

        {/* Label */}
        <div className="breaking-label" aria-label="Breaking News">
          <IconBell />
          <span>BREAKING NEWS</span>
        </div>

        {/* Scrolling ticker */}
        <div className="breaking-ticker" aria-live="polite">
          <div className="breaking-ticker-track">
            {/* Duplicate for seamless loop */}
            <span>
              {headlines.length > 0
                ? headlines.map((h, i) => (
                    <span key={h.id}>
                      {i > 0 && <span className="breaking-sep">  •  </span>}
                      <Link to={`/news/${h.slug}`} className="breaking-link">
                        {h.title?.rendered || ""}
                      </Link>
                    </span>
                  ))
                : tickerText}
            </span>
            <span aria-hidden="true">
              {headlines.length > 0
                ? headlines.map((h, i) => (
                    <span key={`d-${h.id}`}>
                      {i > 0 && <span className="breaking-sep">  •  </span>}
                      <Link to={`/news/${h.slug}`} className="breaking-link">
                        {h.title?.rendered || ""}
                      </Link>
                    </span>
                  ))
                : tickerText}
            </span>
          </div>
        </div>

        {/* Date + location */}
        <div className="breaking-meta">
          <span>{getTodayHindi()}</span>
          <span className="breaking-meta-sep">•</span>
          <span>नई दिल्ली</span>
        </div>

      </div>
    </div>
  );
}

export default BreakingNews;
