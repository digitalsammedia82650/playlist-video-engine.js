/* =========================================================
   Digital Sam Media – Video Playlist Engine
   https://www.digitalsammedia.com
   ========================================================= */

(function () {
  "use strict";

  const state = {
    currentIndex: 0,
    iframes: []
  };

  function initPlayer() {
    const listContainer = document.querySelector("#dsm-playlist");
    const canvas = document.querySelector("#dsm-player-canvas");

    if (!listContainer || !canvas) return;

    state.iframes = Array.from(
      document.querySelectorAll(".dsm-video-source iframe")
    );

    state.iframes.forEach((iframe, index) => {
      const item = document.createElement("div");
      item.className = "dsm-playlist-item";
      item.textContent = iframe.getAttribute("title") || `Video ${index + 1}`;
      item.dataset.index = index;

      item.addEventListener("click", () => playVideo(index));
      listContainer.appendChild(item);

      if (index === 0) item.classList.add("active");
    });

    playVideo(0);
  }

  function playVideo(index) {
    const canvas = document.querySelector("#dsm-player-canvas");
    const items = document.querySelectorAll(".dsm-playlist-item");

    items.forEach(i => i.classList.remove("active"));
    items[index].classList.add("active");

    canvas.innerHTML = "";
    canvas.appendChild(state.iframes[index].cloneNode(true));

    state.currentIndex = index;
  }

  document.addEventListener("DOMContentLoaded", initPlayer);
})();
