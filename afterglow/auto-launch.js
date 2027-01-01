(function () {
  "use strict";
  var state = document.getElementById("count"), cache = document.getElementById("cache");
  var retry = document.getElementById("retry"), started = false, key = "worldps4-1400-run";
  var match = navigator.userAgent.match(/PlayStation 4[ \/]([\d.]+)/i);
  retry.onclick = function () { location.replace("../index.html"); };
  if (!match || !/^(13\.52|14\.00)$/.test(match[1])) {
    state.textContent = "\u0627\u0641\u062A\u062D \u0631\u0627\u0628\u0637 \u0627\u0644\u0645\u062A\u062C\u0631 \u0645\u0646 \u062C\u0647\u0627\u0632 PS4 \u0628\u0625\u0635\u062F\u0627\u0631 \u0645\u062F\u0639\u0648\u0645."; return;
  }
  try {
    if (sessionStorage.getItem(key)) {
      state.textContent = "\u0627\u0646\u062A\u0647\u062A \u0645\u062D\u0627\u0648\u0644\u0629 \u0627\u0644\u062A\u0634\u063A\u064A\u0644. \u062A\u062D\u0642\u0642 \u0645\u0646 \u0625\u0634\u0639\u0627\u0631 GoldHEN \u0639\u0644\u0649 \u0627\u0644\u062C\u0647\u0627\u0632.";
      retry.hidden = false; return;
    }
  } catch (e) {}
  state.textContent = "\u062C\u0627\u0631\u0650 \u062A\u062C\u0647\u064A\u0632 GoldHEN \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627...";
  WorldPlayStationCache.wait({
    onProgress: function (event) {
      cache.textContent = "\u062C\u0627\u0631\u0650 \u062D\u0641\u0638 \u0645\u0644\u0641\u0627\u062A \u0625\u0635\u062F\u0627\u0631\u0643" + (event.total ? " \u2014 " + Math.round(event.loaded / event.total * 100) + "%" : "...");
    },
    onReady: function (result) {
      if (started) return; started = true;
      cache.textContent = result.fallback ? "\u062C\u0627\u0631\u0650 \u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0645\u0646 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0645\u062D\u0641\u0648\u0638\u0629\u061B \u062A\u0639\u0630\u0651\u0631 \u0641\u062D\u0635 \u0627\u0644\u062A\u062D\u062F\u064A\u062B \u0641\u0642\u0637." : result.cached ? "\u0627\u0643\u062A\u0645\u0644 \u062D\u0641\u0638 \u0627\u0644\u0645\u0644\u0641\u0627\u062A." : "\u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0639\u0628\u0631 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0627\u0644\u062D\u0627\u0644\u064A.";
      state.textContent = "\u062C\u0627\u0631\u0650 \u062A\u0634\u063A\u064A\u0644 GoldHEN \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627...";
      try { sessionStorage.setItem(key, "running"); } catch (e) {}
      location.href = "jb.html?log=1&afterglow=run&mode=goldhen";
    },
    onError: function () {
      cache.textContent = "\u062A\u0639\u0630\u0631 \u062D\u0641\u0638 \u0627\u0644\u0645\u0644\u0641\u0627\u062A. \u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.";
      state.textContent = "\u062A\u0648\u0642\u0641 \u0627\u0644\u062A\u062C\u0647\u064A\u0632"; retry.hidden = false;
    }
  });
})();
