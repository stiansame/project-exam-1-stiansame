import { collectImagesToContainer } from "./imageCollector.js";
import { placeImageContainerRandomly } from "./imageRandomizer.js";
import { setupImageModal } from "./setupImageModal.js";
import { snapToRuling } from "./snapToRuling.js";
import { readingTime } from "../../utils/readingTime.js";

export function renderPost(postData, postId) {
  const { title, content, categories, date, author } = postData;

  document.title = `BBB Blog | ${title}`;

  const postContainer = document.getElementById("postContainer");
  const removeLoader = document.getElementById("loaderPost");
  if (removeLoader) {
    removeLoader.remove();
  }

  postContainer.innerHTML = `
    <div class="blog">
      <h2>${title}</h2>
      <div class="cat">${categories}</div>
      <div class="postContent">${content}</div>
      <div class="blogAuthor">
        <img class="avatar" src="${author.avatar}" width="24" height="24" alt=""> 
        <b>${author.name}</b>
        <span class="metaSep" aria-hidden="true">|</span>
        <div class="postDate">${date}<span class="readingTime">${readingTime(content)} min read</span></div>
      </div>
    </div>
  `;

  collectImagesToContainer();
  placeImageContainerRandomly();
  setupImageModal();

  const blog = postContainer.querySelector(".blog");
  snapToRuling(blog.querySelector(".imageContainer"), blog);
}
