(function () {
  "use strict";
  var group = document.body.getAttribute("data-cache-group");
  var msgs = document.getElementById("msgs"), bar = document.getElementById("bar");
  var percent = document.getElementById("percent"), retry = document.getElementById("go");
  retry.onclick = function () { location.reload(); };
  WorldPlayStationCache.wait({
    onProgress: function (event) {
      if (event.total) {
        var value = Math.round(event.loaded / event.total * 100);
        bar.style.width = value + "%"; percent.textContent = value + "%";
      }
      msgs.textContent = "\u062C\u0627\u0631\u0650 \u062D\u0641\u0638 \u0627\u0644\u0645\u0644\u0641\u0627\u062A... \u0633\u064A\u0628\u062F\u0623 GoldHEN \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627 \u0628\u0639\u062F \u0627\u0644\u0627\u0643\u062A\u0645\u0627\u0644.";
    },
    onReady: function (result) {
      WorldPlayStationCache.remember(group, result.cached && !result.fallback);
      bar.style.width = "100%"; percent.textContent = result.cached ? "100%" : "ONLINE";
      msgs.textContent = result.fallback ? "\u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629 \u062C\u0627\u0647\u0632\u0629 \u2014 \u062C\u0627\u0631\u0650 \u0628\u062F\u0621 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627" : result.cached ? "\u0627\u0643\u062A\u0645\u0644 \u0627\u0644\u062D\u0641\u0638 \u2014 \u062C\u0627\u0631\u0650 \u0628\u062F\u0621 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627" : "\u062C\u0627\u0631\u0650 \u0628\u062F\u0621 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0639\u0628\u0631 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0627\u0644\u062D\u0627\u0644\u064A";
      msgs.className = "ok";
      setTimeout(function () { location.replace("index.html" + WorldPlayStationCache.marker(group)); }, 500);
    },
    onError: function () {
      msgs.textContent = "\u062A\u0639\u0630\u0631 \u062D\u0641\u0638 \u0627\u0644\u0645\u0644\u0641\u0627\u062A. \u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u062A\u0635\u0627\u0644 \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.";
      msgs.className = "bad"; retry.hidden = false; retry.disabled = false; retry.textContent = "\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629";
    }
  });
})();
