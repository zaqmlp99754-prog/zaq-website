"use strict";

const translations = {
  fa: {
    navAbout: "درباره من", navInterests: "علاقه‌ها", navProjects: "پروژه‌ها", navCrypto: "کریپتو", navClock: "ساعت جهانی",
    clockTitle: "ساعت جهانی", clockText: "ساعت زنده‌ی ژاپن، آمریکا و ایران — هر ثانیه به‌روز می‌شه.",
    navGallery: "گالری", galleryTitle: "گالری عکس",
    clockJapan: "ژاپن (توکیو)", clockAmerica: "آمریکا (نیویورک)", clockIran: "ایران (تهران)", navContact: "تماس",
    rolePrefix: "من یک", statProjects: "پروژه آنلاین", statLangs: "زبان", statOnline: "آنلاین",
    cryptoTitle: "قیمت لحظه‌ای کریپتو", cryptoText: "قیمت‌ها زنده از بازار جهانی گرفته می‌شن و هر ثانیه به‌روز می‌شن.",
    hello: "سلام، من",
    tagline: "با هوش مصنوعی صدا و موسیقی بازی می‌کنم، کریپتو رو دنبال می‌کنم و چیزهای جدید روی وب می‌سازم.",
    seeProjects: "دیدن پروژه‌ها",
    aboutTitle: "درباره من",
    aboutText: "",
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
    rolePrefix: "I am a", statProjects: "live projects", statLangs: "languages", statOnline: "online",
    cryptoTitle: "Live Crypto Prices", cryptoText: "Prices are fetched live from the global market and refresh every second.",
    hello: "Hi, I'm",
    tagline: "I play with AI voice and music tools, follow crypto, and build new things on the web.",
    seeProjects: "See my projects",
    aboutTitle: "About me",
    aboutText: "",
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


translations.zh = {
  navAbout:"关于我", navInterests:"兴趣", navProjects:"项目", navCrypto:"加密货币", navClock:"世界时钟",
  clockTitle:"世界时钟", clockText:"日本、美国和伊朗的实时时间——每秒更新。",
  navGallery:"相册", galleryTitle:"照片相册",
  clockJapan:"日本（东京）", clockAmerica:"美国（纽约）", clockIran:"伊朗（德黑兰）", navContact:"联系",
  rolePrefix:"我是一名", statProjects:"在线项目", statLangs:"种语言", statOnline:"在线",
  cryptoTitle:"加密货币实时价格", cryptoText:"价格实时来自全球市场，每秒更新。",
  hello:"你好，我是", tagline:"我玩 AI 语音和音乐工具，关注加密货币，并在网上创造新东西。",
  seeProjects:"查看项目", aboutTitle:"关于我",
  aboutText: "",
  interestsTitle:"兴趣", interest1Title:"AI 语音与音乐", interest1Text:"文字转语音、变声和 AI 音乐制作工具。",
  interest2Title:"加密货币", interest2Text:"关注加密货币市场和交易所。",
  interest3Title:"网络开发", interest3Text:"通过构建真实项目并发布它们来学习编程。",
  projectsTitle:"项目", project1Title:"语音与音乐工作室",
  project1Text:"文字转语音、录音与音效、钢琴和节拍制作——都在一个网络应用里，有波斯语和英语版本。",
  liveDemo:"在线查看 ←", sourceCode:"源代码 ←", project2Title:"下一个项目", project2Text:"敬请期待……下一个想法正在路上。",
  contactTitle:"联系", contactText:"在 GitHub 上找到我，查看我的作品或与我联系：", footerText:"用 ❤️ 制作",
};
translations.ko = {
  navAbout:"소개", navInterests:"관심사", navProjects:"프로젝트", navCrypto:"암호화폐", navClock:"세계 시간",
  clockTitle:"세계 시간", clockText:"일본, 미국, 이란의 실시간 시간 — 매초 업데이트됩니다.",
  navGallery:"갤러리", galleryTitle:"사진 갤러리",
  clockJapan:"일본 (도쿄)", clockAmerica:"미국 (뉴욕)", clockIran:"이란 (테헤란)", navContact:"연락처",
  rolePrefix:"저는", statProjects:"온라인 프로젝트", statLangs:"개 언어", statOnline:"온라인",
  cryptoTitle:"암호화폐 실시간 가격", cryptoText:"가격은 글로벌 시장에서 실시간으로 가져오며 매초 업데이트됩니다.",
  hello:"안녕하세요, 저는", tagline:"AI 음성·음악 도구를 즐기고, 암호화폐를 팔로우하며, 웹에서 새로운 것을 만듭니다.",
  seeProjects:"프로젝트 보기", aboutTitle:"소개",
  aboutText: "",
  interestsTitle:"관심사", interest1Title:"AI 음성 & 음악", interest1Text:"텍스트 음성 변환, 음성 변조, AI 음악 제작 도구.",
  interest2Title:"암호화폐", interest2Text:"암호화폐 시장과 거래소를 팔로우합니다.",
  interest3Title:"웹 개발", interest3Text:"실제 프로젝트를 만들고 공개하며 프로그래밍을 배웁니다.",
  projectsTitle:"프로젝트", project1Title:"음성 & 음악 스튜디오",
  project1Text:"텍스트 음성 변환, 녹음과 효과, 피아노와 비트 메이커 — 하나의 웹 앱에 페르시아어와 영어로.",
  liveDemo:"라이브 보기 ←", sourceCode:"소스 코드 ←", project2Title:"다음 프로젝트", project2Text:"곧 공개됩니다... 다음 아이디어가 오고 있어요.",
  contactTitle:"연락처", contactText:"GitHub에서 제 작업을 보거나 연락하세요:", footerText:"❤️ 로 만들었습니다",
};
translations.ja = {
  navAbout:"自己紹介", navInterests:"興味", navProjects:"プロジェクト", navCrypto:"暗号資産", navClock:"世界時計",
  clockTitle:"世界時計", clockText:"日本、アメリカ、イランの現在時刻 — 毎秒更新されます。",
  navGallery:"ギャラリー", galleryTitle:"フォトギャラリー",
  clockJapan:"日本（東京）", clockAmerica:"アメリカ（ニューヨーク）", clockIran:"イラン（テヘラン）", navContact:"連絡先",
  rolePrefix:"私は", statProjects:"公開プロジェクト", statLangs:"言語", statOnline:"オンライン",
  cryptoTitle:"暗号資産リアルタイム価格", cryptoText:"価格は世界市場からリアルタイムで取得し、毎秒更新されます。",
  hello:"こんにちは、私は", tagline:"AI音声・音楽ツールで遊び、暗号資産を追い、ウェブで新しいものを作っています。",
  seeProjects:"プロジェクトを見る", aboutTitle:"自己紹介",
  aboutText: "",
  interestsTitle:"興味", interest1Title:"AI音声＆音楽", interest1Text:"テキスト読み上げ、ボイスチェンジ、AI音楽制作ツール。",
  interest2Title:"暗号資産", interest2Text:"暗号資産市場と取引所をフォローしています。",
  interest3Title:"ウェブ開発", interest3Text:"実際のプロジェクトを作って公開しながらプログラミングを学んでいます。",
  projectsTitle:"プロジェクト", project1Title:"音声＆音楽スタジオ",
  project1Text:"テキスト読み上げ、録音とエフェクト、ピアノとビートメーカー — すべて1つのウェブアプリで、ペルシャ語と英語対応。",
  liveDemo:"オンラインで見る ←", sourceCode:"ソースコード ←", project2Title:"次のプロジェクト", project2Text:"近日公開…次のアイデアが進行中です。",
  contactTitle:"連絡先", contactText:"GitHubで作品を見たり連絡したりしてください：", footerText:"❤️ で作りました",
};
const heroNames = {
  fa: "علیرضا علاییان", en: "Alireza Alaeian",
  zh: "阿里雷扎·阿拉埃扬", ko: "알리레자 알라에이안", ja: "アリレザ・アラエイアン",
};

let lang = "fa";
const langSelect = document.getElementById("langSelect");

function setLang(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  document.getElementById("heroName").textContent = heroNames[lang];
  document.title = heroNames[lang] + " | علیرضا علاییان";
  langSelect.value = lang;
  roleIndex = 0; charIndex = 0; deleting = false;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });
}

langSelect.addEventListener("change", () => setLang(langSelect.value));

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
  zh: ["网络开发者", "AI 语音爱好者", "加密货币关注者", "音乐制作者"],
  ko: ["웹 개발자", "AI 음성 애호가", "암호화폐 팔로워", "음악 메이커"],
  ja: ["ウェブ開発者", "AI音声愛好家", "暗号資産フォロワー", "音楽メーカー"],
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
  const locale = { fa:"fa-IR", en:"en-US", zh:"zh-CN", ko:"ko-KR", ja:"ja-JP" }[lang];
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

/* Localized login texts */
const loginTexts = {
  fa:{title:"ورود",sub:"برای ادامه وارد حسابت شو",login:"ورود",signup:"ثبت‌نام",name:"نام کاربری",email:"ایمیل",pass:"رمز عبور",phone:"شماره تلفن",btn:"ورود",btnSignup:"ساخت حساب",or:"یا با ایمیل"},
  en:{title:"Login",sub:"Sign in to continue",login:"Login",signup:"Sign up",name:"User Name",email:"Email",pass:"Password",phone:"Phone Number",btn:"Login",btnSignup:"Create account",or:"or with email"},
  zh:{title:"登录",sub:"登录以继续",login:"登录",signup:"注册",name:"用户名",email:"电子邮箱",pass:"密码",phone:"电话号码",btn:"登录",btnSignup:"创建账户",or:"或使用邮箱"},
  ko:{title:"로그인",sub:"계속하려면 로그인하세요",login:"로그인",signup:"회원가입",name:"사용자 이름",email:"이메일",pass:"비밀번호",phone:"전화번호",btn:"로그인",btnSignup:"계정 만들기",or:"또는 이메일로"},
  ja:{title:"ログイン",sub:"続けるにはログインしてください",login:"ログイン",signup:"新規登録",name:"ユーザー名",email:"メールアドレス",pass:"パスワード",phone:"電話番号",btn:"ログイン",btnSignup:"アカウント作成",or:"またはメールで"},
};
function applyLoginTexts() {
  const t = loginTexts.en;
  const isSignup = document.getElementById("tabSignup").classList.contains("active");
  document.getElementById("loginTitle").textContent = isSignup ? t.signup : t.title;
  document.querySelector("#loginModal .hint").textContent = isSignup ? "Create your account" : t.sub;
  document.getElementById("tabLogin").textContent = t.login;
  document.getElementById("tabSignup").textContent = t.signup;
  document.getElementById("loginName").placeholder = t.name;
  document.getElementById("loginEmail").placeholder = t.email;
  document.getElementById("loginPass").placeholder = t.pass;
  document.getElementById("loginPhone").placeholder = t.phone;
  document.querySelector("#loginModal .divider span").textContent = t.or;
  const signup = document.getElementById("tabSignup").classList.contains("active");
  document.getElementById("emailLoginBtn").textContent = signup ? t.btnSignup : t.btn;
  const u = (() => { try { return JSON.parse(localStorage.getItem("siteUser")); } catch { return null; } })();
  if (!u) document.getElementById("loginBtn").textContent = t.login;
}
document.getElementById("langSelect").addEventListener("change", applyLoginTexts);
document.getElementById("tabLogin").addEventListener("click", applyLoginTexts);
document.getElementById("tabSignup").addEventListener("click", applyLoginTexts);
applyLoginTexts();

/* Gate: content visible only after login */
(function () {
  function checkGate() {
    let u = null;
    try { u = JSON.parse(localStorage.getItem("siteUser")); } catch {}
    document.body.classList.toggle("locked", !u);
    if (!u) {
      const modal = document.getElementById("loginModal");
      if (modal.hidden) document.getElementById("loginBtn").click();
    }
  }
  checkGate();
  setInterval(checkGate, 800);
})();

/* ===== Firebase Auth (real accounts) ===== */
(function () {
  if (typeof firebase === "undefined") return;
  firebase.initializeApp({
    apiKey: "AIzaSyA9qmbiAYAC5XQTqes0EU1BYSv5ayq8tnU",
    authDomain: "zaq-website-59582.firebaseapp.com",
    projectId: "zaq-website-59582",
    storageBucket: "zaq-website-59582.firebasestorage.app",
    messagingSenderId: "200141606319",
    appId: "1:200141606319:web:b1ae8857fa167b3ded735a",
  });
  const auth = firebase.auth();
  const err = (m) => { const e = document.getElementById("loginError"); e.textContent = m; e.hidden = false; };
  auth.onAuthStateChanged((user) => {
    if (user) {
      const label = user.displayName || (user.email ? user.email.split("@")[0] : user.phoneNumber || "User");
      localStorage.setItem("siteUser", JSON.stringify({
        name: label, email: user.email || null, phone: user.phoneNumber || null, via: "firebase",
      }));
      document.getElementById("loginModal").hidden = true;
      document.body.classList.remove("locked");
      const b = document.getElementById("loginBtn");
      b.textContent = "👋 " + label;
    }
  });
  // Intercept email login/signup before the old local handler
  document.addEventListener("click", async (ev) => {
    if (ev.target.id !== "emailLoginBtn") return;
    ev.stopPropagation(); ev.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const pass = document.getElementById("loginPass").value;
    const name = document.getElementById("loginName").value.trim();
    const signup = document.getElementById("tabSignup").classList.contains("active");
    if (!email || pass.length < 6) { err("ایمیل و رمز حداقل ۶ کاراکتری وارد کن."); return; }
    try {
      if (signup) {
        const cred = await auth.createUserWithEmailAndPassword(email, pass);
        if (name) await cred.user.updateProfile({ displayName: name });
      } else {
        await auth.signInWithEmailAndPassword(email, pass);
      }
    } catch (e) {
      err(e.code === "auth/email-already-in-use" ? "این ایمیل قبلاً ثبت‌نام کرده، وارد شو." :
          e.code === "auth/invalid-credential" || e.code === "auth/wrong-password" ? "ایمیل یا رمز اشتباهه." :
          "خطا: " + e.message);
    }
  }, true);
  // Firebase Google button replaces GIS button
  const gWrap = document.getElementById("googleBtn");
  if (gWrap) {
    gWrap.innerHTML = '<button type="button" id="fbGoogle" class="modal-btn" style="background:#fff;color:#333;width:100%">G&nbsp;&nbsp;Continue with Google</button>';
    document.getElementById("fbGoogle").addEventListener("click", async () => {
      try { await auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()); }
      catch (e) { err("ورود با گوگل انجام نشد: " + e.message); }
    });
  }
  // Logout also signs out of Firebase
  document.getElementById("loginBtn").addEventListener("click", () => {
    if (auth.currentUser) auth.signOut();
  }, true);
})();

/* ===== Security hardening ===== */
(function () {
  if (typeof firebase === "undefined" || !firebase.apps.length) return;
  const auth = firebase.auth();
  const err = (m) => { const e = document.getElementById("loginError"); e.textContent = m; e.hidden = false; };
  // Email verification gate: unverified email users stay locked
  auth.onAuthStateChanged(async (user) => {
    const isEmailUser = user && user.providerData && user.providerData.some((p) => p.providerId === "password");
    if (isEmailUser && !user.emailVerified) {
      localStorage.removeItem("siteUser");
      document.body.classList.add("locked");
      document.getElementById("loginModal").hidden = false;
      err("ایمیلت رو تأیید کن؛ لینک تأیید به ایمیلت فرستاده شد. بعد از تأیید، صفحه رو رفرش کن.");
    }
  });
  // Strong password + send verification on signup (capture before other handlers)
  document.addEventListener("click", async (ev) => {
    if (ev.target.id !== "emailLoginBtn") return;
    const signup = document.getElementById("tabSignup").classList.contains("active");
    if (!signup) return;
    const pass = document.getElementById("loginPass").value;
    if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(pass)) {
      ev.stopImmediatePropagation(); ev.preventDefault();
      err("رمز باید حداقل ۸ کاراکتر و شامل حرف و عدد باشه.");
      return;
    }
    setTimeout(async () => {
      if (auth.currentUser && !auth.currentUser.emailVerified) {
        try { await auth.currentUser.sendEmailVerification(); } catch {}
      }
    }, 1500);
  }, true);
  // Forgot password
  document.getElementById("forgotPass").addEventListener("click", async () => {
    const email = document.getElementById("loginEmail").value.trim();
    if (!email) { err("اول ایمیلت رو وارد کن، بعد روی «رمز رو فراموش کردم» بزن."); return; }
    try {
      await auth.sendPasswordResetEmail(email);
      err("ایمیل بازیابی رمز فرستاده شد؛ صندوق ورودی رو چک کن.");
    } catch (e) { err("خطا: " + e.message); }
  });
})();

/* reCAPTCHA required on signup */
document.addEventListener("click", (ev) => {
  if (ev.target.id !== "emailLoginBtn") return;
  const signup = document.getElementById("tabSignup").classList.contains("active");
  if (!signup) return;
  if (typeof grecaptcha !== "undefined" && !grecaptcha.getResponse()) {
    ev.stopImmediatePropagation(); ev.preventDefault();
    const e = document.getElementById("loginError");
    e.textContent = "اول تیک «من ربات نیستم» رو بزن."; e.hidden = false;
  }
}, true);

/* ===== Phone OTP login ===== */
(function () {
  if (typeof firebase === "undefined" || !firebase.apps.length) return;
  const auth = firebase.auth();
  const err = (m) => { const e = document.getElementById("loginError"); e.textContent = m; e.hidden = false; };
  let confirmation = null;
  document.getElementById("sendCodeBtn").addEventListener("click", async () => {
    let phone = document.getElementById("loginPhone").value.trim().replace(/[\s-]/g, "");
    if (phone.startsWith("0")) phone = "+98" + phone.slice(1);
    if (!phone.startsWith("+")) { err("Enter phone with country code, e.g. +98912..."); return; }
    err("Sending code...");
    try {
      if (!window._recaptchaVerifier) {
        window._recaptchaVerifier = new firebase.auth.RecaptchaVerifier("recaptchaBox", { size: "invisible" });
        await window._recaptchaVerifier.render();
      }
      confirmation = await auth.signInWithPhoneNumber(phone, window._recaptchaVerifier);
      document.getElementById("smsCode").hidden = false;
      document.getElementById("verifyCodeBtn").hidden = false;
      err("Code sent by SMS. Enter it below.");
    } catch (e) { err("SMS failed: " + e.message); if (window._recaptchaVerifier) { try { window._recaptchaVerifier.clear(); } catch (_) {} window._recaptchaVerifier = null; } }
  });
  document.getElementById("verifyCodeBtn").addEventListener("click", async () => {
    const code = document.getElementById("smsCode").value.trim();
    if (!confirmation || !code) { err("Enter the SMS code."); return; }
    try { await confirmation.confirm(code); }
    catch (e) { err("Wrong code: " + e.message); }
  });
})();

/* Forgot password (robust) */
(function () {
  const btn = document.getElementById("forgotPass");
  if (!btn) return;
  btn.addEventListener("click", async () => {
    const email = document.getElementById("loginEmail").value.trim();
    const show = (m) => {
      ["loginError", "loginMsg"].forEach((id) => {
        const e = document.getElementById(id);
        if (e) { e.textContent = m; e.hidden = false; }
      });
    };
    if (!email) { show("Enter your email first, then tap Forgot password."); return; }
    try {
      await firebase.auth().sendPasswordResetEmail(email);
      show("Password reset email sent. Check your inbox.");
    } catch (e) { show("Error: " + e.message); }
  });
})();

/* ===== Relaxing ambient music (infinite loop, generated) ===== */
(function () {
  let ctx = null, master = null, timer = null, playing = false;
  const chords = [
    [261.63, 329.63, 392.00, 493.88], // Cmaj7
    [220.00, 261.63, 329.63, 392.00], // Am7
    [174.61, 220.00, 261.63, 329.63], // Fmaj7
    [196.00, 246.94, 293.66, 392.00], // G
  ];
  let step = 0;
  function pad(freq, t, dur) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine"; o.frequency.value = freq;
    o2.type = "triangle"; o2.frequency.value = freq * 2;
    const g2 = ctx.createGain(); g2.gain.value = 0.35;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.22, t + 1.2);
    g.gain.linearRampToValueAtTime(0, t + dur);
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(master);
    o.start(t); o2.start(t); o.stop(t + dur); o2.stop(t + dur);
  }
  function playChord() {
    const t = ctx.currentTime + 0.1;
    chords[step % chords.length].forEach((f) => pad(f, t, 9));
    step++;
  }
  function start() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0.9;
      const delay = ctx.createDelay(); delay.delayTime.value = 0.45;
      const fb = ctx.createGain(); fb.gain.value = 0.35;
      master.connect(ctx.destination);
      master.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(ctx.destination);
    }
    ctx.resume();
    playChord();
    timer = setInterval(playChord, 7000);
    playing = true;
    document.getElementById("musicBtn").classList.add("playing");
    document.getElementById("musicBtn").textContent = "🎶";
  }
  function stop() {
    clearInterval(timer); if (ctx) ctx.suspend();
    playing = false;
    document.getElementById("musicBtn").classList.remove("playing");
    document.getElementById("musicBtn").textContent = "🎵";
  }
  document.getElementById("musicBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    playing ? stop() : start();
  });
  // Browsers block sound before interaction: start on first tap/click anywhere
})();

/* ===== Music player: separate tracks, no loop ===== */
(function () {
  const wave = document.getElementById("wave");
  if (!wave) return;
  for (let i = 0; i < 56; i++) {
    const s = document.createElement("span");
    s.style.height = (8 + Math.abs(Math.sin(i * 0.55)) * 42 + Math.random() * 8) + "px";
    s.style.animationDelay = (i * 0.045) + "s";
    wave.appendChild(s);
  }
  const tracks = [
    { title: "City of Lights", src: window.AMBIENT_MUSIC },
    { title: "Relaxing Piano", src: window.PIANO_MUSIC },
    { title: "Stop the Clock (English)", src: window.ENGLISH_MUSIC, lyrics: "Train ride through the city night\nBlurred in the glass, every shadow holds a memory\nEmpty seat, riding solo\nFeelings I keep hidden, quiet in the street\nEchoes of your voice, waves of light passing\nSearching for tomorrow tonight\n\nLet's dance tonight, just wait to stop the clock\nMoment is forever, like a record spinning round\nDon't ever stop, City of Lights\n\nEven when the sun comes up\nI won't forget the time\nThe neon streets tonight\nI won't forget the time" },
    { title: "My Snowman", src: window.MY_SONG }
  ];
  const playBtn = document.getElementById("playBtn");
  const player = document.querySelector(".player");
  const cur = document.getElementById("curTime");
  const dur = document.getElementById("durTime");
  const titleEl = document.querySelector(".player-title");
  const audio = new Audio();
  audio.loop = false;
  let current = 0;
  const fmt = (s) => isFinite(s) ? String(Math.floor(s/60)).padStart(2,"0")+":"+String(Math.floor(s%60)).padStart(2,"0") : "--:--";
  function select(i, autoplay) {
    current = i;
    audio.src = tracks[i].src;
    if (titleEl) titleEl.textContent = tracks[i].title;
    document.querySelectorAll(".track").forEach((b,j)=>b.classList.toggle("active", j===i));
    cur.textContent = "00:00"; dur.textContent = "--:--";
    const ly = document.getElementById("lyrics");
    if (ly) { ly.hidden = !tracks[i].lyrics; ly.textContent = tracks[i].lyrics || ""; }
    playBtn.textContent = "▶"; player.classList.remove("playing");
    if (autoplay) audio.play().catch(()=>{});
  }
  document.querySelectorAll(".track").forEach((b) => {
    b.addEventListener("click", () => select(Number(b.dataset.track), true));
  });
  playBtn.addEventListener("click", () => {
    if (audio.paused) audio.play().catch(()=>{}); else audio.pause();
  });
  audio.addEventListener("play", () => { playBtn.textContent = "⏸"; player.classList.add("playing"); });
  audio.addEventListener("pause", () => { playBtn.textContent = "▶"; player.classList.remove("playing"); });
  audio.addEventListener("ended", () => { playBtn.textContent = "▶"; player.classList.remove("playing"); cur.textContent = "00:00"; });
  audio.addEventListener("loadedmetadata", () => { dur.textContent = fmt(audio.duration); });
  audio.addEventListener("timeupdate", () => { cur.textContent = fmt(audio.currentTime); });
  select(0, false);
})();

/* ===== Code typing animation ===== */
(function () {
  const el = document.getElementById("typedCode");
  if (!el) return;
  const lines = [
    [["async ","tok-kw"],["function ","tok-kw"],["forever","tok-fn"],["(you) {","tok-punc"]],
    [["  i","tok-pink"],[".","tok-punc"],["want","tok-fn"],["(you)","tok-var"],[".","tok-punc"],["toKnow","tok-fn"],["({","tok-punc"]],
    [["    that: ","tok-kw"],["\"my music never leaves\"","tok-str"]],
    [["  });","tok-punc"]],
    [["  cause","tok-kw"],[".","tok-punc"],["im","tok-pink"],["(","tok-punc"],["\"Alireza\"","tok-str"],[")","tok-punc"]],
    [["    .","tok-punc"],["till","tok-fn"],["(death)","tok-pink"]],
    [["    .","tok-punc"],["we","tok-kw"],[".","tok-punc"],["beFreezing","tok-teal"],["();","tok-punc"]],
    [["  you","tok-var"],[".","tok-punc"],["are","tok-fn"],["(","tok-punc"],["my","tok-pink"],[".","tok-punc"],["home","tok-var"],[");","tok-punc"]],
    [["  my","tok-kw"],[".","tok-punc"],["home","tok-var"],["(forAllSeasons);","tok-fn"]],
    [["  so","tok-kw"],[".","tok-punc"],["comeOn","tok-fn"],["(","tok-punc"]],
    [["    lets","tok-pink"],[".","tok-punc"],["go","tok-var"],["()","tok-punc"],[");","tok-punc"]],
    [["  lets","tok-pink"],[".","tok-punc"],["go","tok-fn"],["(","tok-punc"]],
    [["    belowZero","tok-teal"],["()","tok-punc"],[");","tok-punc"]],
    [["  and","tok-kw"],[".","tok-punc"],["hideFrom","tok-fn"],["(","tok-punc"],["the","tok-var"],[".","tok-punc"],["sun","tok-var"],[");","tok-punc"]],
    [["  i","tok-pink"],[".","tok-punc"],["love","tok-fn"],["(you, ","tok-var"],["\"forever\"","tok-str"],[");","tok-punc"]],
    [["  where","tok-kw"],["(","tok-punc"],["we","tok-pink"],[".","tok-punc"],["have","tok-fn"],["(","tok-punc"],["\"some fun\"","tok-str"],[");","tok-punc"]],
    [["  return ","tok-kw"],["my","tok-pink"],[".","tok-punc"],["snowman","tok-teal"],[" + ","tok-punc"],["me","tok-var"],[";","tok-punc"]],
    [["}","tok-punc"]]
  ];
  let li = 0, ti = 0, ci = 0, started = false;
  function type() {
    if (li >= lines.length) { setTimeout(() => { el.innerHTML = ""; li = ti = ci = 0; type(); }, 6000); return; }
    const [text, cls] = lines[li][ti];
    let span = el.querySelector(`span[data-l="${li}-${ti}"]`);
    if (!span) { span = document.createElement("span"); span.className = cls; span.dataset.l = li + "-" + ti; el.appendChild(span); }
    span.textContent += text[ci++];
    if (ci >= text.length) { ci = 0; ti++; if (ti >= lines[li].length) { el.appendChild(document.createTextNode("\n")); li++; ti = 0; } }
    setTimeout(type, 42 + Math.random() * 55);
  }
  new IntersectionObserver((e) => { if (e[0].isIntersecting && !started) { started = true; type(); } }).observe(el);
  /* snow */
  const cv = document.getElementById("snowCanvas"), ctx = cv.getContext("2d");
  let flakes = [];
  function resize(){ cv.width = cv.offsetWidth; cv.height = cv.offsetHeight;
    flakes = Array.from({length:90},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,r:Math.random()*2+.6,s:Math.random()*1.1+.4})); }
  resize(); addEventListener("resize", resize);
  (function snow(){ ctx.clearRect(0,0,cv.width,cv.height); ctx.fillStyle="rgba(255,255,255,.85)";
    flakes.forEach(f=>{ ctx.beginPath(); ctx.arc(f.x,f.y,f.r,0,7); ctx.fill(); f.y+=f.s; f.x+=Math.sin(f.y/40)*.4; if(f.y>cv.height){f.y=-4;f.x=Math.random()*cv.width;} });
    requestAnimationFrame(snow); })();
})();

/* Code section play: music + typing restart together */
(function () {
  const btn = document.getElementById("codePlay");
  if (!btn || !window.WINTER_MUSIC) return;
  const audio = new Audio(window.MY_SONG);
  btn.addEventListener("click", () => {
    if (audio.paused) { audio.play().catch(()=>{}); btn.textContent = "⏸ Pause"; }
    else { audio.pause(); btn.textContent = "▶ Play My Snowman"; }
  });
  audio.addEventListener("ended", () => { btn.textContent = "▶ Play My Snowman"; });
})();

/* ===== Email link (passwordless) login ===== */
(function () {
  if (typeof firebase === "undefined" || !firebase.apps.length) return;
  const auth = firebase.auth();
  const err = (m) => { const e = document.getElementById("loginError"); e.textContent = m; e.hidden = false; };
  const btn = document.getElementById("emailLinkBtn");
  if (btn) btn.addEventListener("click", async () => {
    const email = document.getElementById("loginEmail").value.trim();
    if (!email) { err("Enter your email first."); return; }
    try {
      await auth.sendSignInLinkToEmail(email, { url: location.origin + location.pathname, handleCodeInApp: true });
      localStorage.setItem("emailForSignIn", email);
      err("Sign-in link sent. Open your email and tap the link.");
    } catch (e) { err("Email link failed: " + e.message); }
  });
  if (auth.isSignInWithEmailLink(location.href)) {
    let email = localStorage.getItem("emailForSignIn");
    if (!email) email = prompt("Enter your email to finish sign-in");
    if (email) auth.signInWithEmailLink(email, location.href)
      .then(() => { localStorage.removeItem("emailForSignIn"); history.replaceState(null, "", location.pathname); })
      .catch((e) => err("Email sign-in failed: " + e.message));
  }
})();
