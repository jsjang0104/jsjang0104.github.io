const year = document.querySelector("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-links a")];

const setActiveLink = (id) => {
  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
  });
};

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visible) {
        setActiveLink(visible.target.id);
      }
    },
    {
      rootMargin: "-25% 0px -60% 0px",
      threshold: [0.1, 0.25, 0.5],
    }
  );

  sections.forEach((section) => observer.observe(section));
} else if (sections[0]) {
  setActiveLink(sections[0].id);
}

const CHAMELEON_QUOTE =
  '"It is not the strongest of the species that survives, nor the most intelligent; it is the one that is most adaptable to change."';
const CHAMELEON_AUTHOR = "- Charls Robert Darwin";
const BUBBLE_MS = 16000;
const IDLE_MS = 45000;

const createPixelChameleon = () => {
  const chameleon = document.createElement("button");
  chameleon.type = "button";
  chameleon.className = "pixel-chameleon";
  chameleon.setAttribute("aria-label", "Chameleon's quote");
  chameleon.setAttribute("aria-expanded", "false");
  chameleon.setAttribute("aria-controls", "chameleon-quote");

  const sprite = document.createElement("span");
  sprite.className = "pixel-chameleon__sprite";
  sprite.setAttribute("aria-hidden", "true");

  const zzz = document.createElement("span");
  zzz.className = "pixel-chameleon__zzz";
  zzz.setAttribute("aria-hidden", "true");
  zzz.textContent = "z z";
  zzz.hidden = true;
  chameleon.append(sprite, zzz);
  document.body.appendChild(chameleon);

  const bubbleEl = document.createElement("div");
  bubbleEl.id = "chameleon-quote";
  bubbleEl.className = "pixel-chameleon__bubble";
  bubbleEl.setAttribute("role", "status");
  bubbleEl.hidden = true;
  document.body.appendChild(bubbleEl);

  let bubbleTimeout = null;
  let idleTimeout = null;

  const markActivity = () => {
    zzz.hidden = true;
    clearTimeout(idleTimeout);
    idleTimeout = setTimeout(() => {
      zzz.hidden = false;
    }, IDLE_MS);
  };

  const positionBubble = () => {
    if (bubbleEl.hidden) {
      return;
    }

    const mascotRect = chameleon.getBoundingClientRect();
    const centerX = mascotRect.left + mascotRect.width / 2;
    const maxLeft = Math.max(16, document.documentElement.clientWidth - bubbleEl.offsetWidth - 16);
    const left = Math.min(Math.max(16, centerX - bubbleEl.offsetWidth / 2), maxLeft);
    const top = Math.max(16, mascotRect.top - bubbleEl.offsetHeight - 12);

    bubbleEl.style.left = `${left}px`;
    bubbleEl.style.top = `${top}px`;
    bubbleEl.style.setProperty(
      "--bubble-tail-x",
      `${Math.min(Math.max(16, centerX - left), bubbleEl.offsetWidth - 28)}px`
    );
  };

  const hideBubble = () => {
    clearTimeout(bubbleTimeout);
    bubbleTimeout = null;
    bubbleEl.hidden = true;
    chameleon.setAttribute("aria-expanded", "false");
  };

  const showBubble = () => {
    clearTimeout(bubbleTimeout);
    markActivity();
    bubbleEl.replaceChildren();

    const quote = document.createElement("p");
    quote.textContent = CHAMELEON_QUOTE;
    const author = document.createElement("p");
    author.className = "pixel-chameleon__author";
    author.textContent = CHAMELEON_AUTHOR;
    bubbleEl.append(quote, author);
    bubbleEl.hidden = false;
    chameleon.setAttribute("aria-expanded", "true");
    positionBubble();
    bubbleTimeout = setTimeout(hideBubble, BUBBLE_MS);
  };

  chameleon.addEventListener("click", () => {
    if (bubbleEl.hidden) {
      showBubble();
    } else {
      hideBubble();
    }
  });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      hideBubble();
    }
  });

  ["mousemove", "mousedown", "keydown", "scroll", "touchstart"].forEach((eventName) => {
    window.addEventListener(eventName, markActivity, { passive: true });
  });

  window.addEventListener("resize", positionBubble);
  markActivity();
};

createPixelChameleon();

