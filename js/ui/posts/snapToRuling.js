/**
 * Rounds the height of an element up to a whole number of ruled lines,
 * so the text that follows it still sits on the lines of the notebook background.
 * Re-runs when the element changes size, for example when the images have loaded.
 * @param {HTMLElement} element The block to snap, such as the image gallery.
 * @param {HTMLElement} lineSource The element whose --line custom property sets the line height.
 */
export function snapToRuling(element, lineSource) {
  if (!element || !lineSource || !("ResizeObserver" in window)) return;

  const probe = document.createElement("div");
  probe.style.cssText = "position:absolute;visibility:hidden;height:var(--line)";
  lineSource.appendChild(probe);
  const line = probe.getBoundingClientRect().height;
  probe.remove();
  if (!line) return;

  const observer = new ResizeObserver(() => {
    element.style.paddingBottom = "";
    const height = element.getBoundingClientRect().height;
    const rest = height % line;
    if (rest > 0.5) {
      element.style.paddingBottom = `${line - rest}px`;
    }
  });
  observer.observe(element);
}
