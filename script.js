/* ======================================================
   Public Spare Parts Shop — site script
   ====================================================== */

/* ---------- Staff Data ---------- */
/* Fill "mail" with null if the staff member has no email.
   Fill "photo" with null to show a blank/initial avatar. */
const STAFF = [
  {
    name: "Muhammed Shihab",
    role: "Sales Executive",
    phone: "971521483700",
    phoneDisplay: "052 148 3700",
    mail: "shihabahlan@icloud.com",
    web: "https://shihabp-dot.github.io/shihabp",
    photo: "assets/images/staff/shihab.jpg"
  },
  {
    name: "Shaheem",
    role: "Sales Executive",
    phone: "971589371182",
    phoneDisplay: "058 937 1182",
    mail: null,
    web: null,
    photo: "assets/images/staff/shaheem.jpg"
  },
  {
    name: "Esmat",
    role: "Sales Executive",
    phone: "971563740709",
    phoneDisplay: "056 374 0709",
    mail: null,
    web: null,
    photo: "assets/images/staff/esmat.jpg"
  },
  {
    name: "Nasrudheen",
    role: "Sales Executive",
    phone: "971557906713",
    phoneDisplay: "055 790 6713",
    mail: null,
    web: null,
    photo: null
  },
  {
    name: "Anzar",
    role: "Sales Executive",
    phone: "971508243258",
    phoneDisplay: "050 824 3258",
    mail: null,
    web: null,
    photo: null
  },
  {
    name: "Sultan",
    role: "Sales Executive",
    phone: "971547982596",
    phoneDisplay: "054 798 2596",
    mail: null,
    web: null,
    photo: "assets/images/staff/sultan.jpg"
  }
];

/* ---------- Preloader ---------- */
window.addEventListener("load", () => {
  const pl = document.getElementById("preloader");
  setTimeout(() => pl.classList.add("hide"), 350);
});
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Navbar scroll + mobile toggle ---------- */
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
document.querySelectorAll(".nav-link").forEach(a => {
  a.addEventListener("click", () => navLinks.classList.remove("open"));
});

/* ---------- Hero Ken Burns slideshow ---------- */
const slides = document.querySelectorAll("#heroBg .slide");
let slideIndex = 0;
if (slides.length > 1) {
  setInterval(() => {
    slides[slideIndex].classList.remove("active");
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].classList.add("active");
  }, 6000);
}

/* ---------- Scroll reveal ---------- */
const revealEls = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

/* ---------- Product card spotlight hover ---------- */
document.querySelectorAll(".product-card").forEach(card => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
});

/* ---------- Team carousel ---------- */
const track = document.getElementById("teamTrack");
const dotsWrap = document.getElementById("teamDots");
let current = 0;

function initials(name) {
  return name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();
}

function buildCard(person, i) {
  const card = document.createElement("div");
  card.className = "staff-card";
  card.dataset.index = i;

  const photoHTML = person.photo
    ? `<img src="${person.photo}" alt="${person.name}">`
    : `<div class="avatar-fallback">${initials(person.name)}</div>`;

  const waLink = `https://wa.me/${person.phone}`;
  const callLink = `tel:+${person.phone}`;
  const mailLink = person.mail ? `mailto:${person.mail}` : null;
  const webLink = person.web || null;

  card.innerHTML = `
    <div class="staff-photo-wrap">
      <div class="staff-photo">${photoHTML}</div>
    </div>
    <div class="staff-name">${person.name}</div>
    <div class="staff-role">${person.role}</div>
    <div class="staff-actions">
      <a class="chip-btn call" href="${callLink}">📞 Call</a>
      <a class="chip-btn whatsapp" href="${waLink}" target="_blank" rel="noopener">🟢 WhatsApp</a>
      <a class="chip-btn mail ${mailLink ? "" : "disabled"}" ${mailLink ? `href="${mailLink}"` : "tabindex=-1"}>✉️ Email</a>
      ${webLink ? `<a class="chip-btn web" href="${webLink}" target="_blank" rel="noopener">🌐 Website</a>` : ""}
    </div>
    <div class="tap-hint">${person.phoneDisplay}</div>
  `;

  card.addEventListener("click", (e) => {
    // ignore if a link inside was clicked (let it navigate)
    if (e.target.closest("a")) return;
    goTo(i);
  });

  return card;
}

STAFF.forEach((p, i) => {
  track.appendChild(buildCard(p, i));
  const dot = document.createElement("span");
  dot.className = "d";
  dot.addEventListener("click", () => goTo(i));
  dotsWrap.appendChild(dot);
});

const cards = Array.from(track.children);
const dots = Array.from(dotsWrap.children);

function layout() {
  const isMobile = window.innerWidth <= 600;
  const spacing = isMobile ? 0 : 230;
  cards.forEach((card, i) => {
    let offset = i - current;
    // wrap-around shortest path
    if (offset > STAFF.length / 2) offset -= STAFF.length;
    if (offset < -STAFF.length / 2) offset += STAFF.length;

    const abs = Math.abs(offset);
    card.classList.remove("open");

    if (isMobile) {
      if (offset === 0) {
        card.style.transform = `translateX(0) scale(1)`;
        card.style.opacity = 1;
        card.style.zIndex = 5;
        card.style.filter = "none";
        card.style.pointerEvents = "auto";
      } else {
        card.style.transform = `translateX(${offset > 0 ? "120%" : "-120%"}) scale(.85)`;
        card.style.opacity = 0;
        card.style.zIndex = 1;
        card.style.pointerEvents = "none";
      }
    } else {
      if (abs > 2) {
        card.style.opacity = 0;
        card.style.pointerEvents = "none";
        card.style.transform = `translateX(${offset * spacing}px) scale(.6)`;
      } else {
        const scale = 1 - abs * 0.16;
        const rotate = offset * 8;
        card.style.opacity = 1 - abs * 0.28;
        card.style.pointerEvents = "auto";
        card.style.zIndex = 10 - abs;
        card.style.filter = abs === 0 ? "none" : "brightness(.65)";
        card.style.transform = `translateX(${offset * spacing}px) scale(${scale}) rotateY(${-rotate}deg)`;
      }
    }
  });
  dots.forEach((d, i) => d.classList.toggle("active", i === current));
}

function goTo(i) {
  if (i === current) {
    // toggle open state on active card
    cards[current].classList.toggle("open");
    return;
  }
  current = (i + STAFF.length) % STAFF.length;
  layout();
  setTimeout(() => cards[current].classList.add("open"), 350);
}

document.getElementById("prevBtn").addEventListener("click", () => goTo(current - 1));
document.getElementById("nextBtn").addEventListener("click", () => goTo(current + 1));
window.addEventListener("resize", layout);
layout();
setTimeout(() => cards[current].classList.add("open"), 500);

/* swipe support */
let touchStartX = 0;
const stage = document.querySelector(".team-stage");
stage.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
stage.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 40) {
    dx < 0 ? goTo(current + 1) : goTo(current - 1);
  }
}, { passive: true });

/* auto-rotate the spotlight gently */
let teamAuto = setInterval(() => goTo(current + 1), 6000);
stage.addEventListener("pointerdown", () => clearInterval(teamAuto));

/* ---------- WhatsApp FAB -> first staff member ---------- */
document.getElementById("waFab").addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("team").scrollIntoView({ behavior: "smooth" });
});

/* ---------- Background music ---------- */
const audio = document.getElementById("bgAudio");
const musicBtn = document.getElementById("musicBtn");
const musicLabel = document.getElementById("musicLabel");
let userPaused = false;

function playAudio() {
  audio.volume = 0.55;
  audio.play().then(() => {
    musicBtn.classList.remove("paused");
    musicLabel.textContent = "Playing 🎵 — tap to mute";
  }).catch(() => {
    musicBtn.classList.add("paused");
    musicLabel.textContent = "Tap for music 🎵";
  });
}

musicBtn.addEventListener("click", () => {
  if (audio.paused) {
    userPaused = false;
    playAudio();
  } else {
    audio.pause();
    userPaused = true;
    musicBtn.classList.add("paused");
    musicLabel.textContent = "Tap for music 🎵";
  }
});

/* Try autoplay; most mobile browsers block it, so also start
   on the very first user interaction anywhere on the page. */
playAudio();
["click", "touchstart", "keydown", "scroll"].forEach(evt => {
  window.addEventListener(evt, function once() {
    if (audio.paused && !userPaused) playAudio();
    window.removeEventListener(evt, once);
  }, { once: true, passive: true });
});
