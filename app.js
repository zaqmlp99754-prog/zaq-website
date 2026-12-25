"use strict";

const translations = {
  fa: {
    navAbout: "درباره من", navInterests: "علاقه‌ها", navProjects: "پروژه‌ها", navCrypto: "کریپتو", navClock: "ساعت جهانی",
    clockTitle: "ساعت جهانی", clockText: "ساعت زنده‌ی ژاپن، آمریکا و ایران — هر ثانیه به‌روز می‌شه.",
    navGallery: "گالری", galleryTitle: "گالری عکس",
    clockJapan: "ژاپن (توکیو)", clockAmerica: "آمریکا (نیویورک)", clockIran: "ایران (تهران)", navContact: "تماس",
    rolePrefix: "من یک", statProjects: "پروژه آنلاین", statLangs: "دوزبانه", statOnline: "آنلاین",
    cryptoTitle: "قیمت لحظه‌ای کریپتو", cryptoText: "قیمت‌ها زنده از بازار جهانی گرفته می‌شن و هر ثانیه به‌روز می‌شن.",
    hello: "سلام، من",
    tagline: "با هوش مصنوعی صدا و موسیقی بازی می‌کنم، کریپتو رو دنبال می‌کنم و چیزهای جدید روی وب می‌سازم.",
    seeProjects: "دیدن پروژه‌ها",
    aboutTitle: "درباره من",
    aboutText: "من علیرضا علاییان هستم. عاشق ابزارهای هوش مصنوعی‌ام، مخصوصاً اون‌هایی که با صدا و موسیقی سروکار دارن. تازه شروع کردم پروژه‌های خودم رو روی وب بسازم و منتشر کنم — این سایت یکی از اون‌هاست.",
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
    navAbout: "About", navInterests: "Interests", navProjects: "Projects", navCrypto: "Crypto", navClock: "World Clock",
    clockTitle: "World Clock", clockText: "Live time in Japan, America and Iran — updated every second.",
    navGallery: "Gallery", galleryTitle: "Photo Gallery",
    clockJapan: "Japan (Tokyo)", clockAmerica: "America (New York)", clockIran: "Iran (Tehran)", navContact: "Contact",
    rolePrefix: "I am a", statProjects: "live projects", statLangs: "bilingual", statOnline: "online",
    cryptoTitle: "Live Crypto Prices", cryptoText: "Prices are fetched live from the global market and refresh every second.",
    hello: "Hi, I'm",
    tagline: "I play with AI voice and music tools, follow crypto, and build new things on the web.",
    seeProjects: "See my projects",
    aboutTitle: "About me",
    aboutText: "I'm Alireza Alaeian. I love AI tools, especially the ones that work with voice and music. I've just started building and publishing my own projects on the web — this site is one of them.",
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

/* Live crypto prices with fallbacks (CoinGecko -> Kraken -> Coinbase) */
let cryptoBusy = false;
function showPrice(id, price, change) {
  document.getElementById("price-" + id).textContent =
    "$" + price.toLocaleString("en-US", { maximumFractionDigits: price < 10 ? 4 : 0 });
  if (typeof change === "number" && isFinite(change)) {
    const changeEl = document.getElementById("change-" + id);
    changeEl.textContent = (change >= 0 ? "▲ " : "▼ ") + change.toFixed(2) + "% (24h)";
    changeEl.className = "change " + (change >= 0 ? "up" : "down");
  }
}
async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("bad response " + res.status);
  return res.json();
}
async function loadCrypto() {
  if (cryptoBusy) return;
  cryptoBusy = true;
  let ok = false;
  try {
    const data = await fetchJson("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,tether&vs_currencies=usd,irr&include_24hr_change=true");
    for (const id of ["bitcoin", "ethereum", "tether"]) {
      showPrice(id, data[id].usd, data[id].usd_24h_change);
    }
    if (data.tether && data.tether.irr) {
      const toman = Math.round(data.tether.irr / 10);
      document.getElementById("price-tether-toman").textContent =
        toman.toLocaleString(lang === "fa" ? "fa-IR" : "en-US") +
        (lang === "fa" ? " تومان" : " Toman");
    }
    ok = true;
  } catch (e) { /* fall through to Kraken */ }
  if (!ok) {
    try {
      const data = await fetchJson("https://api.kraken.com/0/public/Ticker?pair=XBTUSD,ETHUSD,USDTUSD");
      const pairs = { bitcoin: "XXBTZUSD", ethereum: "XETHZUSD", tether: "USDTZUSD" };
      for (const [id, pair] of Object.entries(pairs)) {
        const t = data.result[pair];
        const price = parseFloat(t.c[0]);
        const open = parseFloat(t.o);
        showPrice(id, price, ((price - open) / open) * 100);
      }
      ok = true;
    } catch (e) { /* fall through to Coinbase */ }
  }
  if (!ok) {
    try {
      const symbols = { bitcoin: "BTC", ethereum: "ETH", tether: "USDT" };
      for (const [id, sym] of Object.entries(symbols)) {
        const data = await fetchJson("https://api.coinbase.com/v2/prices/" + sym + "-USD/spot");
        showPrice(id, parseFloat(data.data.amount), null);
      }
      ok = true;
    } catch (e) { /* keep last shown prices */ }
  }
  /* USDT in Toman from Nobitex (Iranian exchange), if reachable */
  try {
    const data = await fetchJson("https://api.nobitex.ir/market/stats?srcCurrency=usdt&dstCurrency=rls");
    const latestRial = parseFloat(data.stats["usdt-rls"].latest);
    if (latestRial > 0) {
      const toman = Math.round(latestRial / 10);
      document.getElementById("price-tether-toman").textContent =
        toman.toLocaleString(lang === "fa" ? "fa-IR" : "en-US") +
        (lang === "fa" ? " تومان" : " Toman");
      ok = true;
    }
  } catch (e) { /* try CoinPaprika TMN below */ }
  if (!document.getElementById("price-tether-toman").textContent) {
    try {
      const data = await fetchJson("https://api.coinpaprika.com/v1/tickers/tmn-toman");
      const usdPerToman = data.quotes.USD.price;
      if (usdPerToman > 0) {
        const toman = Math.round(1 / usdPerToman);
        document.getElementById("price-tether-toman").textContent =
          toman.toLocaleString(lang === "fa" ? "fa-IR" : "en-US") +
          (lang === "fa" ? " تومان" : " Toman");
      }
    } catch (e) { /* keep previous Toman price */ }
  }
  document.getElementById("cryptoUpdated").textContent = ok
    ? (lang === "fa" ? "آخرین به‌روزرسانی: " : "Last updated: ") +
      new Date().toLocaleTimeString(lang === "fa" ? "fa-IR" : "en-US")
    : (lang === "fa" ? "قیمت‌ها فعلاً در دسترس نیستن." : "Prices are unavailable right now.");
  cryptoBusy = false;
}
loadCrypto();
setInterval(loadCrypto, 1000); // refresh every second

/* World clock: Japan, America (New York), Iran */
const clockZones = [
  ["japan", "Asia/Tokyo"],
  ["america", "America/New_York"],
  ["iran", "Asia/Tehran"],
];
function updateClocks() {
  const locale = lang === "fa" ? "fa-IR" : "en-US";
  for (const [id, timeZone] of clockZones) {
    document.getElementById("clock-" + id).textContent =
      new Intl.DateTimeFormat(locale, { timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date());
    document.getElementById("date-" + id).textContent =
      new Intl.DateTimeFormat(locale, { timeZone, weekday: "long", day: "numeric", month: "long" }).format(new Date());
  }
}
updateClocks();
setInterval(updateClocks, 1000);

/* ===== Beauty pack: particles, cursor glow, tilt, progress, to-top ===== */
(function () {
  const canvas = document.getElementById("particles");
  const ctx = canvas.getContext("2d");
  let W, H, dots = [];
  function resize() {
    W = canvas.width = innerWidth; H = canvas.height = innerHeight;
    const n = Math.min(90, Math.floor(W * H / 16000));
    dots = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 2 + .6,
      vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
      c: ["124,92,255", "0,212,255", "255,92,168"][Math.floor(Math.random() * 3)]
    }));
  }
  resize(); addEventListener("resize", resize);
  (function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const d of dots) {
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0 || d.x > W) d.vx *= -1;
      if (d.y < 0 || d.y > H) d.vy *= -1;
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(" + d.c + ",.75)"; ctx.fill();
    }
    for (let i = 0; i < dots.length; i++) for (let j = i + 1; j < dots.length; j++) {
      const a = dots[i], b = dots[j], dx = a.x - b.x, dy = a.y - b.y, dist = dx * dx + dy * dy;
      if (dist < 12000) {
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = "rgba(124,92,255," + (0.14 * (1 - dist / 12000)) + ")"; ctx.stroke();
      }
    }
    requestAnimationFrame(draw);
  })();

  const glow = document.getElementById("cursorGlow");
  addEventListener("pointermove", e => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; });

  const bar = document.getElementById("progressBar");
  const toTop = document.getElementById("toTop");
  addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
    toTop.classList.toggle("show", scrollY > 500);
  }, { passive: true });
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = "perspective(700px) rotateY(" + (x * 10) + "deg) rotateX(" + (-y * 10) + "deg) translateY(-4px)";
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
})();

/* ===== Login: Google (needs Client ID) + email (local) ===== */
const GOOGLE_CLIENT_ID = "776530009518-mhipl6o7k2gog9no5rl2v5q9017vao1q.apps.googleusercontent.com"; // <-- Google OAuth Client ID goes here
(function () {
  const modal = document.getElementById("loginModal");
  const btn = document.getElementById("loginBtn");
  const msg = document.getElementById("loginMsg");
  function currentUser() { try { return JSON.parse(localStorage.getItem("siteUser")); } catch { return null; } }
  function renderBtn() {
    const u = currentUser();
    btn.textContent = u ? ("👤 " + (u.name || u.email) + " · خروج") : "ورود";
  }
  renderBtn();
  btn.addEventListener("click", () => {
    if (currentUser()) { localStorage.removeItem("siteUser"); renderBtn(); return; }
    modal.hidden = false;
    let tries = 0;
    const waitGoogle = setInterval(() => {
      tries++;
      if (window.google && google.accounts) { clearInterval(waitGoogle); initGoogle(); }
      else if (tries > 20) { clearInterval(waitGoogle);
        document.getElementById("googleHint").textContent = "دکمه‌ی گوگل لود نشد؛ اینترنت یا فیلترشکن رو چک کن و دوباره تلاش کن."; }
    }, 300);
    function initGoogle() {
    if (GOOGLE_CLIENT_ID && window.google && google.accounts) {
      google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: (res) => {
          const payload = JSON.parse(atob(res.credential.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
          localStorage.setItem("siteUser", JSON.stringify({ name: payload.name, email: payload.email, via: "google" }));
          modal.hidden = true; renderBtn();
        }
      });
      google.accounts.id.renderButton(document.getElementById("googleBtn"),
        { theme: "filled_black", size: "large", text: "continue_with", locale: "fa" });
    }
    }
  });
  document.getElementById("loginClose").addEventListener("click", () => { modal.hidden = true; });
  modal.addEventListener("click", e => { if (e.target === modal) modal.hidden = true; });
  document.getElementById("emailLoginBtn").addEventListener("click", () => {
    const name = document.getElementById("loginName").value.trim();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const pass = document.getElementById("loginPass").value;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { msg.textContent = "یه ایمیل درست وارد کن."; return; }
    if (pass.length < 6) { msg.textContent = "رمز عبور باید حداقل ۶ حرف باشه."; return; }
    const users = JSON.parse(localStorage.getItem("siteUsers") || "{}");
    if (users[email]) {
      if (users[email].pass !== pass) { msg.textContent = "رمز عبور اشتباهه."; return; }
    } else {
      users[email] = { name: name || email.split("@")[0], pass };
      localStorage.setItem("siteUsers", JSON.stringify(users));
    }
    localStorage.setItem("siteUser", JSON.stringify({ name: users[email].name, email, via: "email" }));
    modal.hidden = true; renderBtn();
  });
})();

/* Login polish: tabs, eye toggle, open animation, shake on error */
(function () {
  const modal = document.getElementById("loginModal");
  const card = modal.querySelector(".modal-card");
  const nameInput = document.getElementById("loginName");
  const tabLogin = document.getElementById("tabLogin");
  const tabSignup = document.getElementById("tabSignup");
  const mainBtn = document.getElementById("emailLoginBtn");
  function setTab(signup) {
    tabLogin.classList.toggle("active", !signup);
    tabSignup.classList.toggle("active", signup);
    nameInput.style.display = signup ? "" : "none";
    mainBtn.textContent = signup ? "ساخت حساب ✨" : "ورود 🚀";
  }
  tabLogin.addEventListener("click", () => setTab(false));
  tabSignup.addEventListener("click", () => setTab(true));
  setTab(false);
  const pass = document.getElementById("loginPass");
  document.getElementById("eyeBtn").addEventListener("click", function () {
    pass.type = pass.type === "password" ? "text" : "password";
    this.textContent = pass.type === "password" ? "👁️" : "🙈";
  });
  new MutationObserver(() => {
    if (!modal.hidden) requestAnimationFrame(() => modal.classList.add("open"));
    else modal.classList.remove("open");
  }).observe(modal, { attributes: true, attributeFilter: ["hidden"] });
  const msg = document.getElementById("loginMsg");
  new MutationObserver(() => {
    if (msg.textContent) { card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake"); }
  }).observe(msg, { childList: true, characterData: true, subtree: true });
})();
