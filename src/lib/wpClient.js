// =========================================================
//  TRUTH PINCH — WordPress REST API Client
//  Using WordPress.com public REST API
// =========================================================

export const WP_API_BASE = "https://public-api.wordpress.com/wp/v2/sites/truthpinchnews.wordpress.com";

/**
 * Generic fetch wrapper for the WordPress.com REST API.
 */
export async function wpFetch(endpoint, params = {}, signal) {
  const url = new URL(`${WP_API_BASE}${endpoint}`);

  // WordPress.com public API supports _embed
  url.searchParams.set("_embed", "true");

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
export function normalisePost(post) {
  const embedded = post._embedded || {};

  // Featured image — wordpress.com puts it in jetpack_featured_media_url too
  const mediaArr = embedded["wp:featuredmedia"];
  const imageUrl =
    mediaArr?.[0]?.media_details?.sizes?.large?.source_url ||
    mediaArr?.[0]?.source_url ||
    post.jetpack_featured_media_url ||
    null;

  // Category — first term in wp:term[0]
  const termsArr = embedded["wp:term"] || [];
  const catTerm  = termsArr[0]?.[0];
  const tagTerms = termsArr[1] || [];

  // Author
  const authorArr = embedded["author"] || [];
  const authorName = authorArr[0]?.name || "Truth Pinch डेस्क";

  // Breaking — via tag slug "breaking"
  const isBreaking = tagTerms.some(
    (t) => t.slug === "breaking" || t.name?.toLowerCase() === "breaking"
  );

  // Featured — sticky post
  const isFeatured = post.sticky === true;

  return {
    id:          post.id,
    slug:        post.slug,
    title:       post.title?.rendered   || "",
    excerpt:     stripHtml(post.excerpt?.rendered || ""),
    content:     post.content?.rendered || "",
    category:    catTerm?.name     || "",
    categoryKey: catTerm?.slug     || "",
    categoryId:  catTerm?.id       || null,
    imageUrl,
    author:      authorName,
    publishedAt: post.date,
    featured:    isFeatured,
    breaking:    isBreaking,
    tone:        "navy",
    videoId:     null,
  };
}

function stripHtml(html) {
  return html.replace(/<[^>]+>/g, "").trim();
}
