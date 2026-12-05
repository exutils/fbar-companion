// Three small interactions: linked hover between real values and tokens, the chat playing in
// when it scrolls into view, and the video cover. Without JavaScript the page shows everything
// in its final state and the video keeps its own controls.
(() => {
  const pairs = document.querySelectorAll(".pair[data-pair]");
  for (const pair of pairs) {
    pair.addEventListener("mouseenter", () => {
      for (const other of pairs) other.classList.toggle("hl", other.dataset.pair === pair.dataset.pair);
    });
  }

  const chat = document.querySelector(".chat-section");
  if (chat) {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            chat.classList.add("on");
            observer.disconnect();
          }
        },
        { threshold: 0.25 },
      );
      observer.observe(chat);
    } else {
      chat.classList.add("on");
    }
  }

  const frame = document.querySelector(".video-frame");
  const video = frame?.querySelector("video");
  const cover = frame?.querySelector(".video-cover");
  if (video && cover) {
    cover.addEventListener("click", () => {
      frame.classList.add("playing");
      video.play();
      video.focus();
    });
    video.addEventListener("play", () => frame.classList.add("playing"));
  }
})();
