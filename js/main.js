// EDIT THESE: paste your real links. Leave blank and buttons scroll to the enquiry form instead.
var CONFIG = {
  bookingUrl: "",   // your Fresha / Setmore / Calendly link
  payUrl: "",       // your SumUp / Stripe / PayPal payment link
  whatsapp: "",     // number with country code, no plus or spaces, e.g. 447700900123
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

  document.getElementById("enq").addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(e.target);
    var body = "Name: " + d.get("name") + "\nContact: " + d.get("contact") + "\n\n" + d.get("msg");
    if (CONFIG.whatsapp) {
      window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(body), "_blank");
    } else if (CONFIG.email) {
      location.href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent("Sports massage enquiry") + "&body=" + encodeURIComponent(body);
    }
  });
})();
