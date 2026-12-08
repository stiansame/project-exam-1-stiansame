/**
 * Loads Hotjar after the page has finished loading and the browser is idle,
 * so the tracking script does not compete with the page content.
 */
function loadHotjar() {
  (function (h, o, t, j, a, r) {
    h.hj = h.hj || function () { (h.hj.q = h.hj.q || []).push(arguments) };
    h._hjSettings = { hjid: 5215366, hjsv: 6 };
    a = o.getElementsByTagName("head")[0];
    r = o.createElement("script"); r.async = 1;
    r.src = t + h._hjSettings.hjid + j + h._hjSettings.hjsv;
    a.appendChild(r);
  })(window, document, "https://static.hotjar.com/c/hotjar-", ".js?sv=");
}

function whenIdle() {
  if ("requestIdleCallback" in window) requestIdleCallback(loadHotjar, { timeout: 2000 });
  else setTimeout(loadHotjar, 2000);
}

if (document.readyState === "complete") whenIdle();
else window.addEventListener("load", whenIdle, { once: true });
