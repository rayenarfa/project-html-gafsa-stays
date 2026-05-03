(function () {
  const slides = [
    { 
      title: "Gafsa Palace", 
      tagline: "A spacious stay with pools, gardens, and easy access to central Gafsa.", 
      image: "gafsapalace/gafsa-palace.jpg", 
      href: "gafsapalace/" 
    },
    { 
      title: "76", 
      tagline: "Contemporary comfort in a central, no-fuss city setting.", 
      image: "76/76.jpg", 
      href: "76/" 
    },
    { 
      title: "Capsa Thermal", 
      tagline: "Thermal waters and spa treatments in a calm, restorative environment.", 
      image: "capsathermal/capsathermal.jpg", 
      href: "capsathermal/" 
    },
    { 
      title: "Hassan Bakir Hotel & Restaurant", 
      tagline: "Simple lodging paired with traditional cuisine and a local touch.", 
      image: "bakir/bakir1.jpg", 
      href: "bakir/" 
    },
    { 
      title: "Jugurtha Palace Hotel", 
      tagline: "A palm-lined retreat offering space, quiet, and resort-style comfort.", 
      image: "jugurtha/jugurtha.avif", 
      href: "jugurtha/" 
    },
    { 
      title: "Maison d'Hôte Dar Yamma", 
      tagline: "An intimate guesthouse with a peaceful setting and authentic charm.", 
      image: "yamma/daryamma1.jpg", 
      href: "yamma/" 
    },
  ];

  const box = document.getElementById("slides");
  const dots = document.getElementById("dots");
  const overlay = document.querySelector(".carousel .overlay");
  const titleEl = document.getElementById("title");
  const tagEl = document.getElementById("tag");
  const btn = document.getElementById("cta");
  const wrap = document.querySelector(".carousel");
  if (!box || !dots || !slides.length) return;

  let i = 0;
  let timer;

  slides.forEach((s, n) => {
    const slide = document.createElement("div");
    slide.className = "slide" + (n === 0 ? " active" : "");
    slide.style.backgroundImage = 'url("' + s.image + '")';
    slide.setAttribute("aria-hidden", n !== 0);
    box.appendChild(slide);
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot" + (n === 0 ? " active" : "");
    dot.setAttribute("aria-label", "Go to " + s.title);
    dot.addEventListener("click", () => go(n));
    dots.appendChild(dot);
  });

  function sync() {
    box.querySelectorAll(".slide").forEach((el, n) => {
      el.classList.toggle("active", n === i);
      el.setAttribute("aria-hidden", n !== i);
    });
    dots.querySelectorAll(".dot").forEach((el, n) => el.classList.toggle("active", n === i));
    const s = slides[i];
    if (overlay) overlay.classList.remove("visible");
    requestAnimationFrame(() => {
      if (titleEl) titleEl.textContent = s.title;
      if (tagEl) tagEl.textContent = s.tagline || "Gafsa — discover your stay.";
      if (btn) btn.dataset.href = s.href;
      if (overlay) requestAnimationFrame(() => overlay.classList.add("visible"));
    });
  }

  function go(n) {
    i = (n + slides.length) % slides.length;
    sync();
    clearInterval(timer);
    timer = setInterval(() => go(i + 1), 7000);
  }

  if (btn) {
    btn.addEventListener("click", () => {
      const h = btn.dataset.href || slides[i].href;
      if (h) location.href = h;
    });
  }
  const prev = document.querySelector(".arrow.prev");
  const next = document.querySelector(".arrow.next");
  if (prev) prev.addEventListener("click", () => go(i - 1));
  if (next) next.addEventListener("click", () => go(i + 1));
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") go(i - 1);
    if (e.key === "ArrowRight") go(i + 1);
  });

  let tx = 0;
  if (wrap) {
    wrap.addEventListener("touchstart", (e) => { tx = e.changedTouches[0].screenX; }, { passive: true });
    wrap.addEventListener("touchend", (e) => {
      const d = tx - e.changedTouches[0].screenX;
      if (Math.abs(d) > 48) go(d > 0 ? i + 1 : i - 1);
    }, { passive: true });
  }

  sync();
  timer = setInterval(() => go(i + 1), 7000);
})();
