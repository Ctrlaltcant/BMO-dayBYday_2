//MOVE LOGIC

document.addEventListener("DOMContentLoaded", () => {
  const upDiv = document.querySelector(".r12c4");
  const downDiv = document.querySelector(".r14c4");
  const leftDiv = document.querySelector(".r13c3");
  const rightDiv = document.querySelector(".r13c5");
  const bigSquare = document.querySelector(".big-square");

  // Initialize coordinates and position
  let posX = null;
  let posY = null;
  let isFixed = false;

  // Helper to set fixed position with update
  function setFixedPosition(x, y) {
    bigSquare.style.position = "fixed";
    if (x !== null) bigSquare.style.left = x + "px";
    if (y !== null) bigSquare.style.top = y + "px";
    bigSquare.style.right = "auto";
    bigSquare.style.bottom = "auto";
    bigSquare.style.transform = "none";
    bigSquare.style.transition = "top 0.3s ease, left 0.3s ease";
  }

  // Initialize starting position if not fixed
  function ensureFixed() {
    if (!isFixed) {
      const rect = bigSquare.getBoundingClientRect();
      posX = rect.left;
      posY = rect.top;
      setFixedPosition(posX, posY);
      isFixed = true;
    }
  }

  upDiv.style.cursor = "pointer";
  downDiv.style.cursor = "pointer";
  leftDiv.style.cursor = "pointer";
  rightDiv.style.cursor = "pointer";

  upDiv.addEventListener("click", () => {
    ensureFixed();
    if (posY > 0) {
      posY = Math.max(0, posY - 20);
      setFixedPosition(posX, posY);
    }
  });

  downDiv.addEventListener("click", () => {
    ensureFixed();
    const viewportHeight = window.innerHeight;
    const rect = bigSquare.getBoundingClientRect();
    const elementHeight = rect.height;
    if (posY + elementHeight < viewportHeight) {
      posY = Math.min(viewportHeight - elementHeight, posY + 20);
      setFixedPosition(posX, posY);
    }
  });

  leftDiv.addEventListener("click", () => {
    ensureFixed();
    if (posX > 0) {
      posX = Math.max(0, posX - 20);
      setFixedPosition(posX, posY);
    }
  });

  rightDiv.addEventListener("click", () => {
    ensureFixed();
    const viewportWidth = window.innerWidth;
    const rect = bigSquare.getBoundingClientRect();
    const elementWidth = rect.width;
    if (posX + elementWidth < viewportWidth) {
      posX = Math.min(viewportWidth - elementWidth, posX + 20);
      setFixedPosition(posX, posY);
    }
  });

  //FADE TO BLACK + TEXT LOGIC

  const triggerDiv = document.querySelector(".r10c12");
  const blackOverlay = document.getElementById("black-overlay");
  const text1 = document.getElementById("text1");
  const text2 = document.getElementById("text2");
  const typewriterSpan = text2.querySelector(".typewriter-text");

  if (triggerDiv && blackOverlay && text1 && text2 && typewriterSpan) {
    triggerDiv.style.cursor = "pointer";

    triggerDiv.addEventListener("click", () => {
      blackOverlay.style.pointerEvents = "auto";
      blackOverlay.style.opacity = "1";

      setTimeout(() => {
        text1.classList.add("visible");
        text2.classList.remove("visible");

        // Start fading out text1 after 4 seconds
        setTimeout(() => {
          text1.style.transition = "opacity 1.5s ease";
          text1.style.opacity = "0";
        }, 4000);

        // Switch visible texts after fade out
        setTimeout(() => {
          text1.classList.remove("visible");
          text2.classList.add("visible");
          typewriterSpan.textContent = "";
          typeWriter(typewriterSpan, "it's adventure time...", 0);
        }, 5500);
      }, 3000);
    });

    // New logic: click text2 to fade out blackOverlay and show bigSquare
    text2.addEventListener("click", () => {
      blackOverlay.style.opacity = "0";
      blackOverlay.style.pointerEvents = "none";

      // Show bigSquare again
      bigSquare.style.display = "grid";

      // Also hide text2
      text2.classList.remove("visible");
    });
  }

  function typeWriter(element, text, i) {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      setTimeout(() => typeWriter(element, text, i + 1), 100);
    }
  }
});

//BMO INTERACTIONS

const r7c8 = document.querySelector(".r7c8");
const r7c9 = document.querySelector(".r7c9");
const r6c8 = document.querySelector(".r6c8");
const r6c9 = document.querySelector(".r6c9");

const clickableDivs = [
  document.querySelector(".r6c7"),
  document.querySelector(".r6c8"),
  document.querySelector(".r6c9"),
  document.querySelector(".r6c10"),
];

clickableDivs.forEach((div) => {
  div.addEventListener("click", () => {
    r7c8.classList.add("temp-color-235840");
    r7c9.classList.add("temp-color-235840");
    r6c8.classList.add("temp-color-e7f3ff");
    r6c9.classList.add("temp-color-e7f3ff");

    setTimeout(() => {
      r7c8.classList.remove("temp-color-235840");
      r7c9.classList.remove("temp-color-235840");
      r6c8.classList.remove("temp-color-e7f3ff");
      r6c9.classList.remove("temp-color-e7f3ff");
    }, 1000);
  });
});

//DO NOT TOUCH

const r13c10 = document.querySelector(".r13c10");
const r5c5 = document.querySelector(".r5c5");
const r5c12 = document.querySelector(".r5c12");
const r7c7 = document.querySelector(".r7c7");
const r7c10 = document.querySelector(".r7c10");
const bigSquare = document.querySelector(".big-square");

// Create the text cloud element
const textCloud = document.createElement("div");
textCloud.id = "text-cloud";
textCloud.textContent = "Do not touch me there please!! It tickles!";
bigSquare.style.position = "relative"; // Ensure bigSquare is positioned for absolute child
bigSquare.appendChild(textCloud);

r13c10.addEventListener("click", () => {
  textCloud.style.opacity = "1";

  // Hide after 3 seconds
  setTimeout(() => {
    textCloud.style.opacity = "0";
  }, 3000);
  r5c5.classList.add("temp-color-235840");
  r5c12.classList.add("temp-color-235840");
  r7c7.classList.add("temp-color-235840");
  r7c10.classList.add("temp-color-235840");
  setTimeout(() => {
    r5c5.classList.remove("temp-color-235840");
    r5c12.classList.remove("temp-color-235840");
    r7c7.classList.remove("temp-color-235840");
    r7c10.classList.remove("temp-color-235840");
  }, 3000);
});
