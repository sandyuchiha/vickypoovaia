// Sends the contact form to vickypoovai3@gmail.com (replaces Framer's hosted form endpoint)
(function () {
  var TO = "vickypoovai3@gmail.com"
  var ENDPOINT = "https://formsubmit.co/ajax/" + TO
  function labelEl(btn) { return btn.querySelector("p") || btn }
  document.addEventListener("submit", function (e) {
    var form = e.target
    if (!form || !form.matches || !form.matches("form[data-framer-form]")) return
    e.preventDefault()
    e.stopImmediatePropagation()
    var fd = new FormData(form)
    // hidden spam-trap fields: bots fill them, people never see them
    if (fd.get("website") || fd.get("company") || fd.get("message") || fd.get("subject")) return
    var name = fd.getAll("Name").map(function (v) { return String(v).trim() }).filter(Boolean).join(" ")
    var email = String(fd.get("Email") || "").trim()
    var message = String(fd.get("Description") || "").trim()
    var btn = form.querySelector('button[type="submit"]')
    var label = btn && labelEl(btn)
    var original = label ? label.textContent : ""
    function say(t) { if (label) label.textContent = t }
    say("SENDING...")
    if (btn) btn.disabled = true
    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name: name, email: email, message: message, _replyto: email, _subject: "New enquiry from Vicky Poovai portfolio", _template: "table", _captcha: "false" }),
    })
      .then(function (r) { if (!r.ok) throw new Error("bad status " + r.status); return r.json() })
      .then(function () {
        say("SENT - THANK YOU")
        form.reset()
        setTimeout(function () { say(original); if (btn) btn.disabled = false }, 4000)
      })
      .catch(function () {
        say("TRY AGAIN")
        if (btn) btn.disabled = false
        setTimeout(function () { say(original) }, 4000)
        var body = "Name: " + name + "\nEmail: " + email + "\n\n" + message
        window.location.href = "mailto:" + TO + "?subject=" + encodeURIComponent("New enquiry from portfolio") + "&body=" + encodeURIComponent(body)
      })
  }, true)
})()
