/* Spillglow website: the only script. Used by buy.html and restore.html to pass the TV's device ID on. */
(function () {
  "use strict";

  // TODO-LICENCE-URL: the licence service's base address, no trailing slash (e.g. https://licence.example.com).
  var LICENCE_URL = "TODO-LICENCE-URL";

  // The TV's QR code adds ?device=<32 hex characters>. Anything else is ignored.
  function deviceFromQuery() {
    var match = /[?&]device=([^&#]*)/.exec(window.location.search);
    if (!match) return null;
    var value = decodeURIComponent(match[1].replace(/\+/g, " ")).trim().toLowerCase();
    return /^[0-9a-f]{32}$/.test(value) ? value : null;
  }

  var target = document.querySelector("[data-licence-path]");
  if (!target) return;

  var device = deviceFromQuery();
  var found = document.getElementById("device-found");
  var missing = document.getElementById("device-missing");

  if (device) {
    target.href = LICENCE_URL + target.getAttribute("data-licence-path") + "?device=" + encodeURIComponent(device);
    target.removeAttribute("aria-disabled");
    var shown = document.getElementById("device-id");
    if (shown) shown.textContent = device.slice(0, 4) + " " + device.slice(4, 8) + " ... " + device.slice(-4);
    if (found) found.hidden = false;
    if (missing) missing.hidden = true;
  } else {
    if (found) found.hidden = true;
    if (missing) missing.hidden = false;
  }
})();
