import { fetchPostData } from "../../api/posts/fetchSingle.js";
import { formatPostData } from "./postFormatter.js";
import {
  setupCommentReplyListeners,
  refreshComments,
  setupMainCommentFormListener,
} from "../../handlers/comments/commentHandler.js";
import { renderPost } from "./postRenderer.js";
import { renderError } from "../message.js";

async function initializeBlogPost() {
  const postId = getPostIdFromUrl();

  try {
    const postDetails = await fetchPostData(postId);
    const formattedPost = formatPostData(postDetails);

    renderPost(formattedPost, postId);

    // Initial render of comments
    await refreshComments(postId);

    // Setup reply functionality
    setupCommentReplyListeners(postId);
    setupMainCommentFormListener(postId);
  } catch (error) {
    console.error("Error initializing blog post:", error);
    renderError(
      document.getElementById("postContainer"),
      error,
      "Oopsi! This post could not be loaded."
    );
    document.title = "Aaaii papi - Something went wrong!";
    renderError(
      document.getElementById("commentsContainer"),
      error,
      "Failed to load comments."
    );
  }
}

export function getPostIdFromUrl() {
  const queryString = document.location.search;
  const params = new URLSearchParams(queryString);
  return params.get("id");
}

initializeBlogPost();
