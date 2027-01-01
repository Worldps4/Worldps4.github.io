(function () {
  "use strict";
  var state = document.getElementById("count"), cache = document.getElementById("cache");
  var bar = document.getElementById("bar"), retry = document.getElementById("retry");
  var started = false, key = "worldps4-1402-run";
  var match = navigator.userAgent.match(/PlayStation 4[ \/]([\d.]+)/i);
  retry.onclick = function () { location.replace("../index.html"); };
  if (!match || match[1] !== "14.02") {
    state.textContent = "\u0647\u0630\u0627 \u0627\u0644\u0645\u0633\u0627\u0631 \u0645\u062E\u0635\u0635 \u0644\u062C\u0647\u0627\u0632 PS4 \u0628\u0625\u0635\u062F\u0627\u0631 14.02."; return;
  }
  try {
    if (sessionStorage.getItem(key)) {
      state.textContent = "\u0627\u0646\u062A\u0647\u062A \u0645\u062D\u0627\u0648\u0644\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644. \u062A\u062D\u0642\u0642 \u0645\u0646 \u0625\u0634\u0639\u0627\u0631 GoldHEN \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632.";
      cache.textContent = "\u0644\u0644\u0645\u062D\u0627\u0648\u0644\u0629 \u0645\u062C\u062F\u062F\u064B\u0627\u060C \u0627\u0641\u062A\u062D \u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0644\u0644\u0645\u062A\u062C\u0631.";
      retry.hidden = false; return;
    }
  } catch (e) {}
  WorldPlayStationCache.wait({
    onProgress: function (event) {
      var value = event.total ? Math.round(event.loaded / event.total * 100) : 0;
      state.textContent = "\u062C\u0627\u0631\u0650 \u062D\u0641\u0638 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627...";
      cache.textContent = value ? value + "% \u2014 \u0633\u064A\u0628\u062F\u0623 GoldHEN \u0639\u0646\u062F \u0627\u0644\u0627\u0643\u062A\u0645\u0627\u0644" : "\u0633\u064A\u0628\u062F\u0623 GoldHEN \u0639\u0646\u062F \u0627\u0643\u062A\u0645\u0627\u0644 \u062D\u0641\u0638 \u0627\u0644\u0645\u0644\u0641\u0627\u062A.";
      if (value) bar.style.width = value + "%";
    },
    onReady: function (result) {
      if (started) return; started = true;
      try {
        sessionStorage.setItem("payload_path", "./includes/payloads/HEN/goldhen_v2.4b18.14.bin");
        sessionStorage.setItem(key, "running");
      } catch (e) {
        state.textContent = "\u062A\u0639\u0630\u0631 \u062A\u062C\u0647\u064A\u0632 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0641\u064A \u0627\u0644\u0645\u062A\u0635\u0641\u062D.";
        cache.textContent = "\u0623\u0639\u062F \u0641\u062A\u062D \u0645\u062A\u0635\u0641\u062D PS4 \u062B\u0645 \u0627\u0641\u062A\u062D \u0631\u0627\u0628\u0637 \u0627\u0644\u0645\u062A\u062C\u0631."; retry.hidden = false; return;
      }
      bar.style.width = "100%";
      state.textContent = "\u062C\u0627\u0631\u0650 \u062A\u0634\u063A\u064A\u0644 GoldHEN \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627...";
      cache.textContent = result.fallback ? "\u0645\u0644\u0641\u0627\u062A 14.02 \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629 \u062C\u0627\u0647\u0632\u0629\u061B \u062A\u0639\u0630\u0651\u0631 \u0641\u062D\u0635 \u062A\u062D\u062F\u064A\u062B\u0627\u062A \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A \u0641\u0642\u0637." : result.cached ? "\u0627\u0643\u062A\u0645\u0644 \u062D\u0641\u0638 \u0645\u0644\u0641\u0627\u062A 14.02." : "\u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0639\u0628\u0631 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0627\u0644\u062D\u0627\u0644\u064A\u061B \u0627\u0644\u062A\u062E\u0632\u064A\u0646 \u062F\u0648\u0646 \u0627\u062A\u0635\u0627\u0644 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D.";
      location.href = "exploit.html";
    },
    onError: function () {
      state.textContent = "\u062A\u0639\u0630\u0631 \u062D\u0641\u0638 \u0645\u0644\u0641\u0627\u062A 14.02.";
      cache.textContent = "\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u062A\u0635\u0627\u0644 \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629."; retry.hidden = false;
    }
  });
})();
