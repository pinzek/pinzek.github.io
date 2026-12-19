document.documentElement.classList.add("js");

const menuButton = document.querySelector(".menu-toggle");
const menu = document.querySelector("#primary-menu");

function setMenuState(isOpen) {
  if (!menuButton || !menu) return;

  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuButton.classList.toggle("is-open", isOpen);
  menu.classList.toggle("is-open", isOpen);
}

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") !== "true";
  setMenuState(isOpen);
});

menu?.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setMenuState(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton?.getAttribute("aria-expanded") === "true") {
    setMenuState(false);
    menuButton?.focus();
  }
});

document.addEventListener("click", (event) => {
  if (
    menuButton?.getAttribute("aria-expanded") === "true" &&
    !event.target.closest(".site-nav")
  ) {
    setMenuState(false);
  }
});

window.addEventListener(
  "resize",
  () => {
    if (window.innerWidth > 760) {
      setMenuState(false);
    }
  },
  { passive: true }
);

document.querySelectorAll("[data-contact]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    window.location.href = `mailto:${atob(link.dataset.contact)}`;
  });
});

// Closing on focus departure prevents an expanded menu from obscuring the page.
document.addEventListener("focusin", (event) => {
  if (menuButton?.getAttribute("aria-expanded") === "true" &&
      !event.target.closest(".site-nav")) {
    setMenuState(false);
  }
});

// The caption button doubles as the photo target. Keep vertical scrolling native.
const portrait = document.querySelector(".hero-portrait");
if (portrait) {
  const turn = portrait.querySelector(".photo-turn");
  const coast = portrait.querySelector("picture");
  const lecture = portrait.querySelector(".portrait-frame > img");
  const label = portrait.querySelector(".photo-label");
  const count = turn.querySelector(".photo-count");
  coast.hidden = false;
  coast.setAttribute("aria-hidden", "true");
  turn.hidden = false;

  function turnPhoto() {
    const atSea = portrait.classList.toggle("is-coast");
    lecture.setAttribute("aria-hidden", String(atSea));
    coast.setAttribute("aria-hidden", String(!atSea));
    count.textContent = atSea ? "02 / 02" : "01 / 02";
    label.textContent = atSea ? "By the lighthouse" : "At the lectern";
    turn.setAttribute("aria-label", atSea ? "Show lecture portrait" : "Show lighthouse portrait");
  }

  let start;
  let swiped = false;
  turn.addEventListener("pointerdown", (event) => {
    swiped = false;
    start = event.isPrimary ? [event.clientX, event.clientY] : null;
  });
  turn.addEventListener("pointercancel", () => { start = null; });
  turn.addEventListener("pointerup", (event) => {
    if (!start || !event.isPrimary) return;
    const dx = Math.abs(event.clientX - start[0]);
    const dy = Math.abs(event.clientY - start[1]);
    start = null;
    if (dx > 42 && dx > dy * 1.5) {
      swiped = true;
      turnPhoto();
    }
  });
  turn.addEventListener("click", (event) => {
    if (!swiped || event.detail === 0) turnPhoto();
  });
  turn.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      turnPhoto();
    }
  });
}
