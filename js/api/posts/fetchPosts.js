//imports
import { blogListUrl } from "../../constants/apiUrls.js";
import { getBlogListContainer } from "../../constants/containers.js";
import { renderError } from "../../ui/message.js";

export async function fetchPosts(offset = 0, limit = 10) {
  try {
    const url = `${blogListUrl}&offset=${offset}&per_page=${limit}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Could not load posts (HTTP ${response.status}).`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching posts:", error);
    renderError(getBlogListContainer(), error, "Error loading posts");
    return null;
  }
}

export async function loadAllPosts() {
  const blogListContainer = getBlogListContainer();

  try {
    const response = await fetch(blogListUrl);
    if (!response.ok) {
      throw new Error(`Could not load posts (HTTP ${response.status}).`);
    }
    const posts = await response.json();
    createPosts(posts);
  } catch (error) {
    console.error("Error loading posts:", error);
    renderError(blogListContainer, error, "Error loading posts");
  }
}
