// Motorsports Sponsorship section - placed between the FAQ and the CTA ("Ready to sponsor the journey?").
// Mirrors the Sponsorship section designed in Framer (same copy, fonts, colors, layout).
;(function () {
  var C = {
    eyebrow: "Motorsports Sponsorship",
    heading: "We help brands grow through motorsports.",
    intro: "By partnering with us, your business gets more visibility through racing events, Instagram Reels, photos, videos, and social media promotions. We create content that helps more people discover your brand while supporting our racing journey.",
    whatTitle: "What We Do",
    what: ["Motorsport sponsorship", "Instagram Reels & social media content", "Event photos and videos", "Brand promotion at racing events", "Sponsor logo on race car, racing gear, and digital content", "Content to increase your brand reach"],
    whyTitle: "Why Partner With Us?",
    why: ["Reach more people through motorsports.", "Promote your business with engaging content.", "Increase your brand awareness on social media.", "Build a long-term partnership that benefits both of us.", "Get regular updates and content featuring your brand."],
    goalTitle: "Our Goal",
    goal: "We believe sponsorship should be a win for everyone. Your brand gets more exposure, and we get the support to continue racing and creating quality content. Together, we can grow and achieve great results.",
  }
  var css =
    "#sponsorship{--sp-line:rgba(0,0,0,.14);--sp-muted:#666;box-sizing:border-box;width:100%;position:relative;display:flex;flex-direction:column;align-items:center;padding:40px 24px 140px;background:var(--token-7d46519b-7ae3-4c0a-9383-88033d4deee8,#fff);color:#000;font-family:Inter,system-ui,sans-serif}" +
    "#sponsorship *{box-sizing:border-box}" +
    "#sponsorship .sp-wrap{width:100%;max-width:1440px;display:flex;flex-direction:column;gap:72px}" +
    "#sponsorship .sp-head{display:flex;flex-wrap:wrap;align-items:flex-end;gap:32px 64px;border-top:1px solid var(--sp-line);padding-top:28px}" +
    "#sponsorship .sp-title{flex:2 1 520px;min-width:0}" +
    "#sponsorship .sp-intro{flex:1 1 320px;min-width:0;max-width:520px}" +
    "#sponsorship .sp-eyebrow{display:flex;align-items:center;gap:10px;margin:0 0 28px;font-size:14px;font-weight:600;letter-spacing:.06em;text-transform:uppercase}" +
    "#sponsorship .sp-eyebrow i{display:inline-block;width:8px;height:8px;background:#f83200}" +
    "#sponsorship h2{margin:0;font-family:'Clash Display',Inter,system-ui,sans-serif;font-weight:700;font-size:clamp(40px,7vw,104px);line-height:.98;letter-spacing:-.01em;text-transform:uppercase}" +
    "#sponsorship .sp-intro p{margin:0;font-size:18px;line-height:1.55;color:var(--sp-muted)}" +
    "#sponsorship .sp-cols{display:flex;flex-wrap:wrap;align-items:stretch;gap:56px 48px}" +
    "#sponsorship .sp-col{flex:1 1 360px;min-width:0}" +
    "#sponsorship .sp-col-head{display:flex;justify-content:space-between;align-items:baseline;padding-bottom:18px}" +
    "#sponsorship h3{margin:0;font-size:15px;font-weight:600;letter-spacing:.02em;text-transform:uppercase}" +
    "#sponsorship .sp-count{font-size:13px;color:var(--sp-muted)}" +
    "#sponsorship ul{list-style:none;margin:0;padding:0;border-bottom:1px solid var(--sp-line)}" +
    "#sponsorship li{display:grid;grid-template-columns:44px 1fr;gap:12px;padding:20px 0;border-top:1px solid var(--sp-line);font-size:17px;line-height:1.45}" +
    "#sponsorship li span:first-child{font-size:13px;line-height:24px;color:var(--sp-muted);font-variant-numeric:tabular-nums}" +
    "#sponsorship .sp-goal{flex:1 1 320px;min-width:0;display:flex}" +
    "#sponsorship .sp-panel{position:relative;width:100%;min-height:380px;padding:40px;background:#000;color:#fff;display:flex;flex-direction:column;justify-content:space-between;gap:48px}" +
    "#sponsorship .sp-panel:after{content:'';position:absolute;top:20px;right:20px;width:10px;height:10px;border-top:1px solid #fff;border-right:1px solid #fff}" +
    "#sponsorship .sp-panel p{margin:0;font-family:'Clash Display',Inter,system-ui,sans-serif;font-weight:500;font-size:clamp(22px,2.2vw,30px);line-height:1.25;letter-spacing:-.005em}" +
    "@media (prefers-reduced-motion:no-preference){#sponsorship .sp-r{opacity:0;transform:translateY(28px);transition:opacity .7s cubic-bezier(.2,.7,.2,1),transform .7s cubic-bezier(.2,.7,.2,1)}#sponsorship .sp-r.in{opacity:1;transform:none}}"
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e }
  function pad(n) { return (n < 10 ? "0" : "") + n }
  function list(title, items, extra) {
    var col = el("div", "sp-col sp-r"); if (extra) col.style.transitionDelay = extra
    var head = el("div", "sp-col-head"); head.appendChild(el("h3", "", title)); head.appendChild(el("span", "sp-count", "(" + pad(items.length) + ")"))
    var ul = el("ul"); items.forEach(function (t, i) { var li = el("li"); li.appendChild(el("span", "", pad(i + 1))); li.appendChild(el("span", "", t)); ul.appendChild(li) })
    col.appendChild(head); col.appendChild(ul); return col
  }
  function build() {
    var s = el("section"); s.id = "sponsorship"; s.setAttribute("aria-label", "Motorsports sponsorship"); s.setAttribute("data-sponsorship", "")
    var wrap = el("div", "sp-wrap")
    var head = el("div", "sp-head")
    var t = el("div", "sp-title sp-r"); var eb = el("p", "sp-eyebrow"); eb.appendChild(el("i")); eb.appendChild(document.createTextNode(C.eyebrow)); t.appendChild(eb); t.appendChild(el("h2", "", C.heading))
    var intro = el("div", "sp-intro sp-r"); intro.style.transitionDelay = ".1s"; intro.appendChild(el("p", "", C.intro))
    head.appendChild(t); head.appendChild(intro)
    var cols = el("div", "sp-cols"); cols.appendChild(list(C.whatTitle, C.what)); cols.appendChild(list(C.whyTitle, C.why, ".1s"))
    var g = el("div", "sp-goal sp-r"); g.style.transitionDelay = ".2s"; var panel = el("div", "sp-panel"); panel.appendChild(el("h3", "", C.goalTitle)); panel.appendChild(el("p", "", C.goal)); g.appendChild(panel); cols.appendChild(g)
    wrap.appendChild(head); wrap.appendChild(cols); s.appendChild(wrap); return s
  }
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target) } }) }, { threshold: 0.12 }) : null
  function place() {
    var faq = document.querySelector('[data-framer-name="FAQ"]'); if (!faq || !faq.parentNode) return
    var mine = document.getElementById("sponsorship")
    if (!mine) {
      mine = build(); faq.parentNode.insertBefore(mine, faq.nextSibling)
      mine.querySelectorAll(".sp-r").forEach(function (n) { io ? io.observe(n) : n.classList.add("in") })
    } else if (mine.previousElementSibling !== faq) { faq.parentNode.insertBefore(mine, faq.nextSibling) }
  }
  function start() {
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st)
    var t; var mo = new MutationObserver(function () { clearTimeout(t); t = setTimeout(place, 150) })
    mo.observe(document.body, { childList: true, subtree: true })
    window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(place, 150) })
    place()
    try { if (sessionStorage.getItem("goSponsor") === "1" || location.hash === "#sponsorship") goSponsor() } catch (e) {}
  }
  var tracker = 0
  function goSponsor() {
    // The page can re-render after the menu closes, so keep checking until the section is on screen
    try { sessionStorage.removeItem("goSponsor") } catch (e) {}
    clearInterval(tracker)
    var ticks = 0, settled = 0, lastY = -1, lastCall = 0, armed = false
    function stop() { clearInterval(tracker); ["wheel", "touchstart", "keydown"].forEach(function (ev) { window.removeEventListener(ev, stop) }) }
    setTimeout(function () { armed = true; ["wheel", "touchstart", "keydown"].forEach(function (ev) { window.addEventListener(ev, stop, { passive: true }) }) }, 800)
    tracker = setInterval(function () {
      ticks++
      var t = document.getElementById("sponsorship"); var y = Math.round(window.scrollY)
      if (t) {
        var top = t.getBoundingClientRect().top
        if (Math.abs(top) < 160) { if (++settled >= 8) stop() }
        else { settled = 0; if (Date.now() - lastCall > 2200) { lastCall = Date.now(); t.scrollIntoView({ behavior: "smooth", block: "start" }) } }
      }
      lastY = y
      if (ticks > 120) stop()
    }, 250)
    return true
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a"); if (!a) return
    var row = a.closest("[data-framer-name='Sponsor']")
    if (!row && !/^\s*(?:sponsor\s*)+$/i.test(a.innerText || "")) return
    try { sessionStorage.setItem("goSponsor", "1") } catch (x) {}
  }, true)
  // wait until the page has hydrated so React never sees the extra node during hydration
  function ready() { setTimeout(start, 1200) }
  if (document.readyState === "complete") ready(); else window.addEventListener("load", ready)
})()
