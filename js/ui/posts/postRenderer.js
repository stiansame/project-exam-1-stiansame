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

  // Parse the content in a template first (nothing loads there), so the polaroid images
  // load lazily and at the size they are shown, instead of the 688px WordPress default
  const template = document.createElement("template");
  template.innerHTML = content;
  template.content.querySelectorAll(".wp-block-image img").forEach((img) => {
    img.loading = "lazy";
    img.sizes = "(max-width: 599px) 35vw, (max-width: 899px) 20vw, 200px";
  });

  postContainer.innerHTML = `
    <div class="blog">
      <h2>${title}</h2>
      <div class="cat">${categories}</div>
      <div class="postContent">${template.innerHTML}</div>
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
