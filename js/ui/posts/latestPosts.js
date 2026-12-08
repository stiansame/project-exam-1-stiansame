import { postsUrl } from "../../constants/apiUrls.js";
import { renderError } from "../message.js";

//call API to get blogs
export async function latestPosts() {
  try {
    const response = await fetch(postsUrl + "?per_page=4");
    if (!response.ok) {
      throw new Error(`Could not load the latest posts (HTTP ${response.status}).`);
    }
    const postList = await response.json();

    //CREATE DIV
    const sideBar = document.querySelector(".sidebar");
    const lastPostContainer = document.createElement("div");
    lastPostContainer.setAttribute("id", "lastPostContainer");
    const latestPostList = document.createElement("div");
    latestPostList.classList.add("latestPostContainer");

    latestPostList.innerHTML = `
      <h2><Strong>latest posts...</strong></h2>`;

    postList.forEach((list) => {
      const postHeader = document.createElement("div");
      postHeader.classList.add("postHeader");
      postHeader.innerHTML = `
            <a href="../post/index.html?id=${list.id}">  
      <p>${list.title.rendered}</p>
      </a>
      `;
      latestPostList.appendChild(postHeader);
      lastPostContainer.appendChild(latestPostList);
      sideBar.appendChild(lastPostContainer);
    });
  } catch (error) {
    // The sidebar also holds the categories, so add the message instead of replacing them
    console.error("Error loading latest posts:", error);
    const sideBar = document.querySelector(".sidebar");
    if (sideBar) {
      const holder = document.createElement("div");
      holder.className = "latestPostsError";
      sideBar.appendChild(holder);
      renderError(holder, error, "Could not load the latest posts.");
    }
  }
}
