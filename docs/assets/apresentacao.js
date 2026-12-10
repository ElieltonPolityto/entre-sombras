"use strict";

const presentation = document.querySelector(".presentation");
const chapters = [...presentation.querySelectorAll(".chapter")];
const dots = [...presentation.querySelectorAll(".track i")];
const previous = presentation.querySelector('[data-action="previous"]');
const nextClue = document.querySelector("#next-clue");
const restart = presentation.querySelector('[data-action="restart"]');
const fullscreen = document.querySelector("#fullscreen");
const fullscreenIcon = fullscreen.querySelector("use");
const revealImages = [...presentation.querySelectorAll("[data-reveal-images] picture")];

const revealIndex = chapters.length - 1;
const guessIndex = revealIndex - 1;
let currentIndex = 0;
let revealTimer;

function showRevealImage(index) {
  for (const [position, image] of revealImages.entries()) {
    image.setAttribute("aria-hidden", String(position !== index));
  }
}

function startRevealAnimation() {
  let imageIndex = 0;
  showRevealImage(imageIndex);
  revealTimer = window.setInterval(() => {
    imageIndex = (imageIndex + 1) % revealImages.length;
    showRevealImage(imageIndex);
  }, 3000);
}

function showChapter(index) {
  if (index < 0 || index > revealIndex || index === currentIndex) return;

  if (currentIndex === revealIndex) window.clearInterval(revealTimer);
  chapters[currentIndex].hidden = true;
  dots[currentIndex].removeAttribute("data-current");
  currentIndex = index;

  const chapter = chapters[index];
  chapter.hidden = false;
  dots[index].setAttribute("data-current", "");
  previous.hidden = index === 0;
  nextClue.hidden = index === 0 || index >= guessIndex;
  nextClue.querySelector("span").textContent = index === guessIndex - 1 ? "Palpites" : "Próxima pista";
  restart.hidden = index !== revealIndex;

  if (index === revealIndex) startRevealAnimation();
  chapter.querySelector("[tabindex]").focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

for (const button of presentation.querySelectorAll('[data-action="next"]')) {
  button.addEventListener("click", () => showChapter(currentIndex + 1));
}

previous.addEventListener("click", () => showChapter(currentIndex - 1));
restart.addEventListener("click", () => showChapter(0));

function updateFullscreen() {
  const isActive = Boolean(document.fullscreenElement);
  fullscreen.setAttribute("aria-label", isActive ? "Sair da tela cheia" : "Entrar em tela cheia");
  fullscreenIcon.setAttribute("href", isActive ? "#contract" : "#expand");
}

async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await document.documentElement.requestFullscreen();
    }
  } catch {
    // The browser can reserve fullscreen for its own controls.
  }
}

if (document.fullscreenEnabled) {
  fullscreen.hidden = false;
  fullscreen.addEventListener("click", toggleFullscreen);
  document.addEventListener("fullscreenchange", updateFullscreen);
}

document.addEventListener("keydown", (event) => {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
  const isButton = event.target instanceof Element && event.target.closest("button");

  if (event.key === "ArrowLeft") {
    event.preventDefault();
    if (!event.repeat) showChapter(currentIndex - 1);
  } else if (event.key === "ArrowRight" || (event.key === " " && !isButton)) {
    event.preventDefault();
    if (!event.repeat) showChapter(currentIndex + 1);
  } else if (event.key === "Enter" && !isButton && currentIndex === guessIndex && !event.repeat) {
    showChapter(revealIndex);
  } else if (event.key.toLowerCase() === "f" && !fullscreen.hidden && !event.repeat) {
    toggleFullscreen();
  }
});
