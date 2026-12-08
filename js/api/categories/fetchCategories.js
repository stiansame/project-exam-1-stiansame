//imports
import { categoriesUrl } from "../../constants/apiUrls.js";
import { getSidebar } from "../../constants/containers.js";
import { renderError } from "../../ui/message.js";

export async function fetchCategories() {
  try {
    const response = await fetch(categoriesUrl);
    if (!response.ok) {
      throw new Error(`Could not load categories (HTTP ${response.status}).`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching categories:", error);
    renderError(getSidebar(), error, "Could not load categories.");
    return null;
  }
}
