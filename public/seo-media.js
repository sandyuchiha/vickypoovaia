// Gives the page's videos an accessible name (videos have no alt text)
;(function () {
  var label = "Motorsport highlight video by Vigneashwaran V (Vicky Poovai), race engineer"
  function tag() { document.querySelectorAll("video").forEach(function (v) { if (!v.getAttribute("aria-label")) v.setAttribute("aria-label", label); if (!v.getAttribute("title")) v.setAttribute("title", label) }) }
  function start() { tag(); new MutationObserver(function () { clearTimeout(window.__smT); window.__smT = setTimeout(tag, 200) }).observe(document.body, { childList: true, subtree: true }) }
  if (document.readyState === "complete") setTimeout(start, 1200); else window.addEventListener("load", function () { setTimeout(start, 1200) })
})()
