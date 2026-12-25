"use strict";

const translations = {
  fa: {
    navAbout: "درباره من", navInterests: "علاقه‌ها", navProjects: "پروژه‌ها", navCrypto: "کریپتو", navContact: "تماس",
    rolePrefix: "من یک", statProjects: "پروژه آنلاین", statLangs: "دوزبانه", statOnline: "آنلاین",
    cryptoTitle: "قیمت لحظه‌ای کریپتو", cryptoText: "قیمت‌ها زنده از بازار جهانی گرفته می‌شن و هر ثانیه به‌روز می‌شن.",
    hello: "سلام، من",
    tagline: "با هوش مصنوعی صدا و موسیقی بازی می‌کنم، کریپتو رو دنبال می‌کنم و چیزهای جدید روی وب می‌سازم.",
    seeProjects: "دیدن پروژه‌ها",
    aboutTitle: "درباره من",
    aboutText: "من علی هستم. عاشق ابزارهای هوش مصنوعی‌ام، مخصوصاً اون‌هایی که با صدا و موسیقی سروکار دارن. تازه شروع کردم پروژه‌های خودم رو روی وب بسازم و منتشر کنم — این سایت یکی از اون‌هاست.",
    interestsTitle: "علاقه‌ها",
    interest1Title: "صدا و موسیقی با هوش مصنوعی",
    interest1Text: "ابزارهای تبدیل متن به صدا، تغییر صدا و ساخت موسیقی با هوش مصنوعی.",
    interest2Title: "کریپتو",
    interest2Text: "دنبال کردن بازار ارزهای دیجیتال و صرافی‌ها.",
    interest3Title: "ساختن روی وب",
    interest3Text: "یاد گرفتن برنامه‌نویسی با ساختن پروژه‌های واقعی و منتشر کردنشون.",
    projectsTitle: "پروژه‌ها",
    project1Title: "استودیو صدا و موسیقی",
    project1Text: "تبدیل متن به صدا، ضبط و تغییر صدا، پیانو و بیت‌ساز — همه در یک وب‌اپ، به فارسی و انگلیسی.",
    liveDemo: "مشاهده آنلاین ←", sourceCode: "کد منبع ←",
    project2Title: "پروژه بعدی",
    project2Text: "به‌زودی... ایده بعدی در راهه.",
    contactTitle: "تماس",
    contactText: "برای دیدن کارهام یا ارتباط، توی گیت‌هاب پیدام کن:",
    footerText: "ساخته‌شده با ❤️",
  },
  en: {
    navAbout: "About", navInterests: "Interests", navProjects: "Projects", navCrypto: "Crypto", navContact: "Contact",
    rolePrefix: "I am a", statProjects: "live projects", statLangs: "bilingual", statOnline: "online",
    cryptoTitle: "Live Crypto Prices", cryptoText: "Prices are fetched live from the global market and refresh every second.",
    hello: "Hi, I'm",
    tagline: "I play with AI voice and music tools, follow crypto, and build new things on the web.",
    seeProjects: "See my projects",
    aboutTitle: "About me",
    aboutText: "I'm Ali. I love AI tools, especially the ones that work with voice and music. I've just started building and publishing my own projects on the web — this site is one of them.",
    interestsTitle: "Interests",
    interest1Title: "AI Voice & Music",
    interest1Text: "Text-to-speech, voice changing, and AI music-making tools.",
    interest2Title: "Crypto",
    interest2Text: "Following the crypto market and exchanges.",
    interest3Title: "Building on the Web",
    interest3Text: "Learning to code by building real projects and publishing them.",
    projectsTitle: "Projects",
    project1Title: "Voice & Music Studio",
    project1Text: "Text-to-speech, voice recording and effects, piano and beat maker — all in one web app, in Persian and English.",
    liveDemo: "Live demo →", sourceCode: "Source code →",
    project2Title: "Next project",
    project2Text: "Coming soon... the next idea is on its way.",
    contactTitle: "Contact",
    contactText: "Find me on GitHub to see my work or get in touch:",
    footerText: "Made with ❤️",
  },
};

let lang = "fa";
const langBtn = document.getElementById("langBtn");

function setLang(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });
  langBtn.textContent = lang === "fa" ? "EN" : "فا";
}

langBtn.addEventListener("click", () => setLang(lang === "fa" ? "en" : "fa"));

document.getElementById("year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      observer.unobserve(e.target);
    }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));


/* Typing roles */
const roles = {
  fa: ["سازنده وب", "علاقه‌مند به هوش مصنوعی صدا", "دنبال‌کننده کریپتو", "سازنده موسیقی"],
  en: ["web builder", "AI voice enthusiast", "crypto follower", "music maker"],
};
let roleIndex = 0, charIndex = 0, deleting = false;
const typedEl = document.getElementById("typed");
function typeTick() {
  const word = roles[lang][roleIndex % roles[lang].length];
  charIndex += deleting ? -1 : 1;
  typedEl.textContent = word.slice(0, charIndex);
  let delay = deleting ? 45 : 95;
  if (!deleting && charIndex === word.length) { delay = 1500; deleting = true; }
  else if (deleting && charIndex === 0) { deleting = false; roleIndex++; delay = 350; }
  setTimeout(typeTick, delay);
}
typeTick();

/* Live crypto prices (CoinGecko public API, no key needed) */
async function loadCrypto() {
  try {
    const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,tether&vs_currencies=usd,irr&include_24hr_change=true");
    if (!res.ok) throw new Error("bad response");
    const data = await res.json();
    for (const id of ["bitcoin", "ethereum", "tether"]) {
      const price = data[id].usd;
      const change = data[id].usd_24h_change;
      document.getElementById("price-" + id).textContent =
        "$" + price.toLocaleString("en-US", { maximumFractionDigits: price < 10 ? 4 : 0 });
      const changeEl = document.getElementById("change-" + id);
      changeEl.textContent = (change >= 0 ? "▲ " : "▼ ") + change.toFixed(2) + "% (24h)";
      changeEl.className = "change " + (change >= 0 ? "up" : "down");
    }
    if (data.tether && data.tether.irr) {
      const toman = Math.round(data.tether.irr / 10);
      document.getElementById("price-tether-toman").textContent =
        toman.toLocaleString(lang === "fa" ? "fa-IR" : "en-US") +
        (lang === "fa" ? " تومان" : " Toman");
    }
    document.getElementById("cryptoUpdated").textContent =
      (lang === "fa" ? "آخرین به‌روزرسانی: " : "Last updated: ") +
      new Date().toLocaleTimeString(lang === "fa" ? "fa-IR" : "en-US");
  } catch (e) {
    document.getElementById("cryptoUpdated").textContent =
      lang === "fa" ? "قیمت‌ها فعلاً در دسترس نیستن." : "Prices are unavailable right now.";
  }
}
loadCrypto();
setInterval(loadCrypto, 3600000); // refresh every second
