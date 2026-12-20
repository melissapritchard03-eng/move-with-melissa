// EDIT THESE: paste your real links. Leave blank and buttons scroll to the enquiry form instead.
var CONFIG = {
  bookingUrl: "",   // your Fresha / Setmore / Calendly link
  payUrl: "",       // your SumUp / Stripe / PayPal payment link
  whatsapp: "",     // number with country code, no plus or spaces, e.g. 447700900123
  formspreeId: "mbgyzonr",  // your Formspree form ID, e.g. xyzabcd (enquiries then go straight to your email)
  email: "melissapritchardpt@gmail.com",
  instagram: ""     // e.g. https://instagram.com/movewithmelissa.coaching
};

(function () {
  var map = {
    book: CONFIG.bookingUrl,
    buy: CONFIG.payUrl,
    wa: CONFIG.whatsapp ? "https://wa.me/" + CONFIG.whatsapp : "",
    mail: CONFIG.email ? "mailto:" + CONFIG.email : ""
  };
  document.querySelectorAll("[data-link]").forEach(function (a) {
    var u = map[a.getAttribute("data-link")];
    if (u) {
      a.setAttribute("href", u);
      if (u.indexOf("http") === 0) { a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener"); }
    }
  });

  if (CONFIG.instagram) {
    var f = document.querySelector("footer .wrap");
    f.innerHTML = f.innerHTML.replace("Find me on Instagram.",
      '<a href="' + CONFIG.instagram + '" target="_blank" rel="noopener">Find me on Instagram.</a>');
  }

  var form = document.getElementById("enq");
  var status = document.getElementById("enq-status");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(e.target);
    if (CONFIG.formspreeId) {
      var btn = form.querySelector("button");
      btn.disabled = true; btn.textContent = "Sending...";
      d.append("_subject", "Sports massage enquiry from " + d.get("name"));
      fetch("https://formspree.io/f/" + CONFIG.formspreeId, { method: "POST", body: d, headers: { Accept: "application/json" } })
        .then(function (r) { if (!r.ok) throw new Error(); form.reset(); form.hidden = true; status.textContent = "Thanks, your enquiry has been sent. I'll be in touch soon."; })
        .catch(function () { status.textContent = "Sorry, that didn't send. Please try again, or use the email link below."; })
        .then(function () { btn.disabled = false; btn.textContent = "Send enquiry"; });
      return;
    }
    var body = "Name: " + d.get("name") + "\nContact: " + d.get("contact") + "\n\n" + d.get("msg");
    if (CONFIG.whatsapp) {
      window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(body), "_blank");
    } else if (CONFIG.email) {
      location.href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent("Sports massage enquiry") + "&body=" + encodeURIComponent(body);
    }
  });
})();
