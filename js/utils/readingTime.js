const WORDS_PER_MINUTE = 200;

/**
 * Estimates how many minutes it takes to read a post.
 * @param {string} html The post content as HTML, as WordPress returns it.
 * @returns {number} Whole minutes, at least 1.
 */
export function readingTime(html = "") {
  const text = new DOMParser().parseFromString(html, "text/html").body.textContent || "";
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
