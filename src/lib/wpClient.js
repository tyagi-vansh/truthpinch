// =========================================================
//  TRUTH PINCH — WordPress REST API Client
// =========================================================
//
//  Base URL is set via VITE_WP_API_BASE in your .env file.
//  Example: VITE_WP_API_BASE=https://yourdomain.com/wp-json/wp/v2
//
// =========================================================

export const WP_API_BASE =
  import.meta.env.VITE_WP_API_BASE || "https://yourdomain.com/wp-json/wp/v2";

/**
 * Generic fetch wrapper for the WordPress REST API.
 * Automatically appends query params and parses JSON.
 *
 * @param {string} endpoint   - e.g. "/posts", "/categories"
 * @param {object} [params]   - key/value query params
 * @param {AbortSignal} [signal] - optional AbortController signal
 * @returns {Promise<any>}
 */
export async function wpFetch(endpoint, params = {}, signal) {
  const url = new URL(`${WP_API_BASE}${endpoint}`);

  // Always embed featured media, terms, and author for rich data
  url.searchParams.set("_embed", "1");

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, value);
    }
  });

  const res = await fetch(url.toString(), { signal });

  if (!res.ok) {
    throw new Error(`WordPress API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

// ── Data normaliser ────────────────────────────────────
//
//  Converts a raw WordPress post object into the flat shape
//  the rest of the app expects (same keys that Sanity used).
//
export function normalisePost(post) {
  const embedded = post._embedded || {};

  // Featured image
  const mediaArr = embedded["wp:featuredmedia"];
  const imageUrl =
    mediaArr?.[0]?.media_details?.sizes?.large?.source_url ||
    mediaArr?.[0]?.source_url ||
    null;

  // Category — first term in taxonomy[0]
  const termsArr = embedded["wp:term"];
  const catTerm  = termsArr?.[0]?.[0];
  const tagTerms = termsArr?.[1] || [];

  // Author
  const authorArr = embedded["author"];
  const authorName = authorArr?.[0]?.name || "Truth Pinch डेस्क";

  // Custom ACF meta (optional — falls back gracefully)
  const acf = post.acf || {};

  // Detect "breaking" via tag named "breaking" or ACF boolean
  const isBreaking =
    acf.breaking === true ||
    acf.breaking === "1" ||
    tagTerms.some((t) => t.slug === "breaking" || t.name?.toLowerCase() === "breaking");

  // Detect "featured" via sticky post flag or ACF
  const isFeatured =
    post.sticky === true ||
    acf.featured === true ||
    acf.featured === "1";

  return {
    // IDs & routing
    id:          post.id,
    slug:        post.slug,

    // Content
    title:       post.title?.rendered   || "",
    excerpt:     stripHtml(post.excerpt?.rendered || ""),
    content:     post.content?.rendered || "",   // raw HTML — render with dangerouslySetInnerHTML

    // Taxonomy
    category:    catTerm?.name     || "",
    categoryKey: catTerm?.slug     || "",
    categoryId:  catTerm?.id       || null,      // numeric WP term ID (for related posts)

    // Media
    imageUrl,

    // Meta
    author:      authorName,
    publishedAt: post.date,          // ISO 8601 string
    featured:    isFeatured,
    breaking:    isBreaking,

    // ACF extras (graceful fallbacks)
    tone:        acf.tone    || "navy",
    videoId:     acf.videoId || acf.video_id || null,
  };
}

/**
 * Strip HTML tags from a string (for excerpts).
 */
function stripHtml(html) {
  return html.replace(/<[^>]+>/g, "").trim();
}
