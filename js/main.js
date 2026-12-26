
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

const face = document.getElementById("honeyFace");
const state = document.getElementById("honeyState");
const message = document.getElementById("honeyMessage");

if (face && state && message) {
  const states = [
    ["( ^_^ )", "CALM", "Network is quiet."],
    ["( o_o )", "WATCHING", "Something caught my attention."],
    ["( O_o )", "CURIOUS", "Hmm... that's interesting."],
    ["( >_< )", "NERVOUS", "I'm seeing unusual activity."],
    ["( @_@ )", "LEARNING", "Studying what I observed."]
  ];
  let i = 1;
  setInterval(() => {
    const [f, s, m] = states[i % states.length];
    face.textContent = f;
    state.textContent = s;
    message.textContent = m;
    i += 1;
  }, 3500);
}

// Mark the current standalone page in navigation when possible.
document.querySelectorAll('.site-nav a').forEach((link) => {
  try {
    const linkUrl = new URL(link.href, window.location.href);
    if (linkUrl.pathname === window.location.pathname && !linkUrl.hash) {
      link.setAttribute('aria-current', 'page');
    }
  } catch (_) {}
});

// Keep the anchor still for touch, keyboard and pointer navigation.
const brand = document.querySelector(".brand");
if (brand) {
  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  let frames;
  const begin = () => {
    if (motion.matches) brand.classList.add("is-spinning");
  };
  const spin = () => {
    if (!motion.matches) return;
    if (!frames) {
      frames = new Image();
      frames.src = "assets/byte-spin.webp";
    }
    if (frames.complete && frames.naturalWidth) begin();
    else frames.addEventListener("load", begin, { once: true });
  };
  const stop = () => brand.classList.remove("is-spinning");
  brand.addEventListener("animationend", stop);
  brand.addEventListener("animationcancel", stop);
  brand.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse") spin();
  });
  brand.addEventListener("focus", () => {
    if (brand.matches(":focus-visible")) spin();
  });
  if (brand.classList.contains("brand-intro")) spin();
}
