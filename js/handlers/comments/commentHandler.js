//imports
import { fetchPostData } from "../../api/posts/fetchSingle.js";
import { submitComment } from "../../api/comments/submitComment.js";

export function buildCommentHTML(comment, postId) {
  const commentDate = new Date(comment.date);
  const commentDateFormatter = new Intl.DateTimeFormat("NO", {
    dateStyle: "long",
  });
  const formattedDate = commentDateFormatter.format(commentDate);

  return `
    <div class="blogAuthor">
      <img class="avatar" src="${comment.author_avatar_urls[24]}" width="24" height="24" alt="">
      <p><strong>${comment.author_name}</strong> | ${formattedDate}</p>
    <button class="reply-btn" data-comment-id="${comment.id}" data-post-id="${postId}">Reply</button>
      </div>
    <p>${comment.content.rendered}</p>

  `;
}

export function createReplyForm(postId, parentCommentId) {
  return `
    <form class="reply-form" data-post-id="${postId}" data-parent-id="${parentCommentId}">
      <input type="text" name="author_name" placeholder="Your Name" aria-label="Your name" autocomplete="name" required>
      <input type="email" name="author_email" placeholder="Your Email" aria-label="Your email" autocomplete="email" required>
      <textarea name="content" placeholder="Your Reply" aria-label="Your reply" required></textarea>
      <button type="submit" aria-label="Post reply"><svg class="icon-svg fa-paper-plane" viewBox="0 0 512 512" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.1 260.2c-22.6 12.9-20.5 47.3 3.6 57.3L160 376l0 103.3c0 18.1 14.6 32.7 32.7 32.7c9.7 0 18.9-4.3 25.1-11.8l62-74.3 123.9 51.6c18.9 7.9 40.8-4.5 43.9-24.7l64-416c1.9-12.1-3.4-24.3-13.5-31.2s-23.3-7.5-34-1.4l-448 256zm52.1 25.5L409.7 90.6 190.1 336l1.2 1L68.2 285.7zM403.3 425.4L236.7 355.9 450.8 116.6 403.3 425.4z"/></svg></button>
      <button type="button" class="cancel-reply" aria-label="Cancel reply"><svg class="icon-svg fa-xmark" viewBox="0 0 384 512" aria-hidden="true" focusable="false"><path fill="currentColor" d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"/></svg></button>
    </form>
  `;
}

export function sortComments(comments) {
  return comments.sort((a, b) => new Date(a.date) - new Date(b.date));
}

export function processComments(comments, container, postId) {
  // Clear existing comments
  container.innerHTML = "";

  // Create a map to store comments by their ID for easy lookup
  const commentMap = new Map();

  // First pass: create comment elements without replies
  comments.forEach((comment) => {
    const commentElement = document.createElement("article");
    commentElement.classList.add("comment");
    commentElement.id = `comment-${comment.id}`;
    commentElement.dataset.commentId = comment.id;
    commentElement.innerHTML = buildCommentHTML(comment, postId);

    // Store the comment element in the map
    commentMap.set(comment.id, commentElement);
  });

  // Second pass: add replies to their parent comments
  comments.forEach((comment) => {
    if (comment.parent !== 0) {
      const parentElement = commentMap.get(comment.parent);
      if (parentElement) {
        // Create replies container if it doesn't exist
        let repliesContainer = parentElement.querySelector(".replies");
        if (!repliesContainer) {
          repliesContainer = document.createElement("div");
          repliesContainer.classList.add("replies");
          parentElement.appendChild(repliesContainer);
        }

        // Get the comment element from the map
        const replyElement = commentMap.get(comment.id);
        if (replyElement) {
          repliesContainer.appendChild(replyElement);
        }
      }
    }
  });

  // Third pass: append top-level comments to the container
  comments
    .filter((comment) => comment.parent === 0)
    .forEach((comment) => {
      const commentElement = commentMap.get(comment.id);
      if (commentElement) {
        container.appendChild(commentElement);
      }
    });
}

export function setupCommentReplyListeners(postId) {
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("reply-btn")) {
      const commentId = e.target.dataset.commentId;
      const commentElement = e.target.closest(".comment");

      // Remove any existing reply forms
      const existingForms = document.querySelectorAll(".reply-form");
      existingForms.forEach((form) => form.remove());

      // Create and append reply form
      const replyForm = createReplyForm(postId, commentId);
      commentElement.insertAdjacentHTML("beforeend", replyForm);
    }

    if (e.target.classList.contains("cancel-reply")) {
      e.target.closest(".reply-form").remove();
    }
  });

  document.addEventListener("submit", async (e) => {
    if (e.target.classList.contains("reply-form")) {
      e.preventDefault();
      const formData = new FormData(e.target);

      try {
        // Disable submit button
        const submitButton = e.target.querySelector('button[type="submit"]');
        submitButton.disabled = true;

        const commentData = {
          post: parseInt(postId),
          parent: parseInt(e.target.dataset.parentId),
          author_name: formData.get("author_name"),
          author_email: formData.get("author_email"),
          content: formData.get("content"),
        };

        // Submit comment
        await submitComment(commentData);

        // Refresh comments
        await refreshComments(postId);

        // Remove the form
        e.target.remove();
      } catch (error) {
        console.error("Comment submission error:", error);

        const errorMessage = document.createElement("div");
        errorMessage.classList.add("error-message");
        errorMessage.textContent = "Failed to submit reply. Please try again.";
        e.target.insertAdjacentElement("afterend", errorMessage);

        setTimeout(() => errorMessage.remove(), 3000);
      } finally {
        // Re-enable submit button if form still exists
        const submitButton = e.target.querySelector('button[type="submit"]');
        if (submitButton) submitButton.disabled = false;
      }
    }
  });
}

export async function refreshComments(postId) {
  try {
    // Fetch the most up-to-date post data with embedded comments
    const updatedPostData = await fetchPostData(postId);

    // Extract comments from embedded data
    const comments = updatedPostData._embedded?.replies
      ? updatedPostData._embedded.replies[0]
      : [];

    const commentsContainer = document.getElementById("commentsContainer");

    if (comments.length > 0) {
      // Sort and process comments
      const sortedComments = sortComments(comments);
      processComments(sortedComments, commentsContainer, postId);
    } else {
      commentsContainer.innerHTML =
        "<p>No comments yet. Be the first to comment!</p>";
    }

    return true;
  } catch (error) {
    console.error("Error refreshing comments:", error);
    return false;
  }
}

export function setupMainCommentFormListener(postId) {
  const commentForm = document.getElementById("commentForm");
  const responseMessage = document.getElementById("responseMessage");

  commentForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    try {
      // Disable submit button
      const submitButton = e.target.querySelector('button[type="submit"]');
      submitButton.disabled = true;

      const commentData = {
        post: parseInt(postId),
        parent: 0, // Top-level comment
        author_name: formData.get("author_name"),
        author_email: formData.get("author_email"),
        content: formData.get("content"),
      };

      // Submit comment
      await submitComment(commentData);

      // Refresh comments
      await refreshComments(postId);

      // Clear form
      e.target.reset();

      // Show success message
      responseMessage.textContent = "Comment submitted successfully!";
      responseMessage.classList.add("success-message");
      setTimeout(() => {
        responseMessage.textContent = "";
        responseMessage.classList.remove("success-message");
      }, 3000);
    } catch (error) {
      console.error("Comment submission error:", error);

      // Show error message
      responseMessage.textContent =
        "Failed to submit comment. Please try again.";
      responseMessage.classList.add("error-message");
      setTimeout(() => {
        responseMessage.textContent = "";
        responseMessage.classList.remove("error-message");
      }, 3000);
    } finally {
      // Re-enable submit button
      const submitButton = e.target.querySelector('button[type="submit"]');
      if (submitButton) submitButton.disabled = false;
    }
  });
}
