//Message function for API calls

export function createMessage(
  type = "error",
  message = "Oopsi! Something went wrong with the API-call! Check console for details!"
) {
  const htmlMessage = `<div class="message ${type}">${message}</div>`;
  return htmlMessage;
}

/**
 * Shows an error message in a container: a friendly intro plus the error's own message.
 * Built with DOM methods, so the error text is shown as text and never parsed as HTML.
 * @param {Element|null} container - Where the message goes. Nothing happens if it is missing.
 * @param {Error|string} error - The error that was caught, or a message.
 * @param {string} [intro] - The first line the visitor sees.
 * @returns {HTMLDivElement|null} The message element, so a caller can add a link to it.
 */
export function renderError(
  container,
  error,
  intro = "Oopsi! Something went wrong."
) {
  if (!container) return null;

  const box = document.createElement("div");
  box.className = "message error";
  box.setAttribute("role", "alert");

  const title = document.createElement("p");
  title.textContent = intro;

  const detail = document.createElement("p");
  detail.className = "message-detail";
  detail.textContent = error instanceof Error ? error.message : String(error);

  box.append(title, detail);
  container.replaceChildren(box);
  return box;
}
