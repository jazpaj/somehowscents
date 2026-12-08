/* Order tracking on the Contact page.
   There's no order database behind this static site, so it hands the
   customer's tracking number to the carrier's own tracking page. */
(function () {
  var form = document.getElementById("track-form");
  if (!form) return;
  var input = document.getElementById("track-tn");
  var select = document.getElementById("track-carrier");
  var note = document.getElementById("track-note");

  var CARRIERS = {
    usps:  { name: "USPS",        url: "https://tools.usps.com/go/TrackConfirmAction?tLabels=" },
    ups:   { name: "UPS",         url: "https://www.ups.com/track?loc=en_US&tracknum=" },
    fedex: { name: "FedEx",       url: "https://www.fedex.com/fedextrack/?trknbr=" },
    dhl:   { name: "DHL Express", url: "https://www.dhl.com/us-en/home/tracking/tracking-express.html?submit=1&tracking-id=" }
  };

  // Common US formats. Ambiguous numbers fall through to "choose a carrier".
  function detect(n) {
    if (/^1Z[0-9A-Z]{16}$/.test(n)) return "ups";
    if (/^(9[1-5]\d{18,24}|82\d{8}|[A-Z]{2}\d{9}US)$/.test(n)) return "usps";
    if (/^(\d{12}|\d{15}|96\d{20})$/.test(n)) return "fedex";
    if (/^\d{10}$/.test(n) || /^JJD\d{10,}$/.test(n)) return "dhl";
    return null;
  }

  function say(html, isError) {
    note.innerHTML = html;
    note.classList.add("show");
    note.classList.toggle("notice--error", !!isError);
  }

  input.addEventListener("input", function () {
    input.removeAttribute("aria-invalid");
    note.classList.remove("show");
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var n = input.value.toUpperCase().replace(/[\s-]+/g, "");
    input.removeAttribute("aria-invalid");
    if (!n) {
      input.setAttribute("aria-invalid", "true");
      say("Enter the tracking number from your shipping email.", true);
      input.focus();
      return;
    }
    if (!/^[0-9A-Z]{8,34}$/.test(n)) {
      input.setAttribute("aria-invalid", "true");
      say("That doesn’t look like a tracking number. It should be letters and numbers only. Check your shipping email and try again.", true);
      input.focus();
      return;
    }
    var key = select.value === "auto" ? detect(n) : select.value;
    if (!key) {
      say("We couldn’t tell which carrier this number belongs to. Choose the carrier from the list and press Track again. It’s named in your shipping email.", true);
      select.focus();
      return;
    }
    var c = CARRIERS[key];
    var url = c.url + encodeURIComponent(n);
    window.open(url, "_blank", "noopener");
    // If a popup blocker stops the new tab, the link in this message still works
    say("Opening " + c.name + " tracking for <strong>" + n + "</strong> in a new tab. If it didn’t open, <a href=\"" + url + "\" target=\"_blank\" rel=\"noopener\">view it on " + c.name + "</a>.");
  });
})();
