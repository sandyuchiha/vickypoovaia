// Warms the cache for below-the-fold images and videos once the first screen is done,
// so they are already downloaded when the visitor scrolls to them. Changes nothing visually.
;(function () {
  var c = navigator.connection || {}
  if (c.saveData || /(^|-)(2g|3g)$/.test(c.effectiveType || "")) return
  var idle = window.requestIdleCallback || function (f) { return setTimeout(f, 300) }
  function run() {
    var imgs = Array.prototype.slice.call(document.querySelectorAll('img[loading="lazy"]'))
    var vids = Array.prototype.slice.call(document.querySelectorAll("video")).filter(function (v) { return v.preload === "none" && v.getBoundingClientRect().top > innerHeight })
    var i = 0
    function nextImg() {
      if (i >= imgs.length) return nextVid(0)
      var im = imgs[i++]
      if (im.complete && im.naturalWidth) return nextImg()
      im.addEventListener("load", function () { setTimeout(nextImg, 60) }, { once: true })
      im.addEventListener("error", nextImg, { once: true })
      im.loading = "eager"
    }
    function nextVid(j) {
      if (j >= vids.length) return
      var v = vids[j]
      if (/^https?:\/\//.test(v.currentSrc || v.src) && v.src.indexOf(location.host) < 0) return nextVid(j + 1)
      v.preload = "auto"
      var done = false
      function go() { if (done) return; done = true; setTimeout(function () { nextVid(j + 1) }, 200) }
      v.addEventListener("canplaythrough", go, { once: true }); setTimeout(go, 15000)
    }
    nextImg()
  }
  function start() {
    var hv = Array.prototype.slice.call(document.querySelectorAll("video")).filter(function (v) { return v.offsetParent !== null })[0], fired = false
    function go() { if (fired) return; fired = true; setTimeout(function () { idle(run) }, 800) }
    function begin() {
      ;["scroll", "wheel", "touchstart", "pointerdown", "keydown", "mousemove"].forEach(function (e) { removeEventListener(e, begin) })
      if (hv && hv.readyState < 4) { hv.addEventListener("canplaythrough", go, { once: true }); setTimeout(go, 7000) } else go()
    }
    ;["scroll", "wheel", "touchstart", "pointerdown", "keydown", "mousemove"].forEach(function (e) { addEventListener(e, begin, { passive: true }) })
  }
  if (document.readyState === "complete") start(); else window.addEventListener("load", start)
})()

// Accessibility clean-up (labels for icon links, no aria-label on <p>, main landmark). No visual change.
;(function () {
  function label(a) {
    var h = a.getAttribute("href") || ""
    if (/^mailto:/.test(h)) return "Email Vicky Poovai"
    if (/instagram\.com/.test(h)) return "Instagram"
    if (/linkedin\.com/.test(h)) return "LinkedIn"
    if (/^tel:/.test(h)) return "Call Vicky Poovai"
    if (/contact/.test(h)) return "Contact"
    return "Vicky Poovai home"
  }
  function fix() {
    var m = document.getElementById("main"); if (m && !m.getAttribute("role")) m.setAttribute("role", "main")

    if (!document.querySelector("h1") && !document.getElementById("seo-h1")) {
      var h = document.createElement("h1"); h.id = "seo-h1"; h.textContent = "Motorsport Engineer Portfolio – Vicky Poovai"
      h.style.cssText = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0"
      document.body.insertBefore(h, document.body.firstChild)
    }
    document.querySelectorAll("img").forEach(function (im) {
      var a = (im.getAttribute("alt") || "").trim()
      if (a && a.toLowerCase() !== "image") return
      var n = im.parentElement, txt = ""
      for (var i = 0; i < 7 && n && !txt; i++, n = n.parentElement) {
        var c = n.querySelector && n.querySelector("h2,h3,h4,h5,h6")
        if (c) txt = (c.textContent || "").trim()
      }
      im.setAttribute("alt", txt && txt.length < 90 ? "Vicky Poovai – " + txt : "Vicky Poovai motorsport and race engineering photo")
    })

    document.querySelectorAll('a[target="_blank"]').forEach(function (a) { var r = (a.getAttribute("rel") || ""); if (r.indexOf("noopener") < 0) a.setAttribute("rel", (r + " noopener noreferrer").trim()) })
    if (!document.getElementById("skip-link") && document.getElementById("main")) {
      var sk = document.createElement("a"); sk.id = "skip-link"; sk.href = "#main"; sk.textContent = "Skip to content"
      sk.style.cssText = "position:absolute;left:-9999px;top:0;z-index:2147483647;background:#fff;color:#000;padding:10px 14px;font:600 14px/1 sans-serif"
      sk.addEventListener("focus", function () { sk.style.left = "8px"; sk.style.top = "8px" })
      sk.addEventListener("blur", function () { sk.style.left = "-9999px" })
      document.body.insertBefore(sk, document.body.firstChild)
    }
    document.querySelectorAll("time[datetime]").forEach(function (x) { var s = document.createElement("span"); s.innerHTML = x.innerHTML; x.parentNode.replaceChild(s, x) })
    document.querySelectorAll("p[aria-label]").forEach(function (p) { p.removeAttribute("aria-label") })
    document.querySelectorAll("a[href]").forEach(function (a) {
      if (a.hasAttribute("aria-label") || (a.textContent || "").trim() || a.querySelector("img[alt]:not([alt=''])")) return
      a.setAttribute("aria-label", label(a))
    })
  }
  var timer
  function soon() { clearTimeout(timer); timer = setTimeout(fix, 400) }
  function start() { fix(); try { new MutationObserver(soon).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-label"] }) } catch (e) {} setTimeout(function () { try { fix() } catch (e) {} }, 3000) }
  if (document.readyState === "complete") start(); else window.addEventListener("load", start)
})()

// Fit the horizontal timeline ("Project Block" cards) to the screen height so no photo is cut off on laptops
;(function () {
  function fitTimeline() {
    var bl = [].slice.call(document.querySelectorAll('[data-framer-name="Project Block"]')).filter(function (b) { return b.offsetParent !== null || b.style.zoom })
    if (!bl.length) return
    var max = 0
    bl.forEach(function (b) { b.style.zoom = ""; max = Math.max(max, b.getBoundingClientRect().height) })
    var f = Math.min(1, (window.innerHeight - 56) / max)
    if (f < 0.995) bl.forEach(function (b) { b.style.zoom = f.toFixed(3) })
    window.dispatchEvent(new Event("resize"))
  }
  var tm
  function later() { clearTimeout(tm); tm = setTimeout(fitTimeline, 250) }
  window.addEventListener("resize", function (e) { if (e.isTrusted) later() })
  window.addEventListener("load", function () { [600, 1800, 4000].forEach(function (d) { setTimeout(fitTimeline, d) }) })
})()
