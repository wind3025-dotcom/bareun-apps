// 뭐해? 그림: 마스코트 "쪽이"(접힌 쪽지 캐릭터), 포차 테이블 장면, 이모티콘
(function () {
  const INK = "#1a0d14", PINK = "#ff2e74";
  const BODY = { me: "#fff6e6", m: "#dff1ff", f: "#ffe1ee", x: "#e6ffe9" };
  const FOLD = { me: "#f0d9b8", m: "#b9dcf5", f: "#f6bcd2", x: "#bde8c6" };

  const heart = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -3C-2-7-8-6-8-1C-8 3-3 6 0 9C3 6 8 3 8-1C8-6 2-7 0-3Z" fill="${c || PINK}" stroke="${INK}" stroke-width="${1.6 / s}"/>`;
  const EYES = {
    smile: `<circle cx="48" cy="62" r="4.5" fill="${INK}"/><circle cx="72" cy="62" r="4.5" fill="${INK}"/><circle cx="49.5" cy="60.5" r="1.4" fill="#fff"/><circle cx="73.5" cy="60.5" r="1.4" fill="#fff"/>`,
    wink: `<circle cx="48" cy="62" r="4.5" fill="${INK}"/><circle cx="49.5" cy="60.5" r="1.4" fill="#fff"/><path d="M66 63Q72 57 78 63" stroke="${INK}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,
    lol: `<path d="M43 57L52 62L43 67M77 57L68 62L77 67" stroke="${INK}" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    flat: `<path d="M42 62H54M66 62H78" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>`,
    love: heart(48, 61, .75) + heart(72, 61, .75),
    sleep: `<path d="M42 61Q48 66 54 61M66 61Q72 66 78 61" stroke="${INK}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,
    happy: `<path d="M42 64Q48 57 54 64M66 64Q72 57 78 64" stroke="${INK}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
    sad: `<circle cx="48" cy="62" r="4.5" fill="${INK}"/><circle cx="72" cy="62" r="4.5" fill="${INK}"/><path d="M45 69Q43 75 46 77Q49 75 47 69Z" fill="#6cc8ff" stroke="${INK}" stroke-width="1.2"/>`,
    wow: `<circle cx="48" cy="61" r="6.5" fill="#fff" stroke="${INK}" stroke-width="2.6"/><circle cx="72" cy="61" r="6.5" fill="#fff" stroke="${INK}" stroke-width="2.6"/><circle cx="48" cy="62" r="3" fill="${INK}"/><circle cx="72" cy="62" r="3" fill="${INK}"/>`,
    side: `<circle cx="51" cy="62" r="4.5" fill="${INK}"/><circle cx="75" cy="62" r="4.5" fill="${INK}"/><path d="M43 54L55 56M67 56L79 54" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
  };
  const MOUTH = {
    smile: `<path d="M54 73Q60 80 66 73" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    open: `<path d="M52 72Q60 72 68 72Q66 83 60 83Q54 83 52 72Z" fill="${PINK}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`,
    big: `<path d="M49 71H71Q70 87 60 87Q50 87 49 71Z" fill="${PINK}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="M54 82Q60 78 66 82" fill="#ff8fb3"/>`,
    flat: `<path d="M55 76H65" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
    o: `<ellipse cx="60" cy="77" rx="3.5" ry="4.5" fill="${INK}"/>`,
    sad: `<path d="M54 79Q60 73 66 79" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    pout: `<path d="M56 75Q60 72 64 75Q60 78 56 75Z" fill="${PINK}" stroke="${INK}" stroke-width="2.4"/>`,
    cat: `<path d="M53 74Q56.5 78 60 74Q63.5 78 67 74" stroke="${INK}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`,
  };
  // 소품
  const bottle = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M-4-30h8v8c0 4 7 6 7 14v30c0 3-2 5-5 5h-12c-3 0-5-2-5-5v-30c0-8 7-10 7-14z" fill="#33b06a" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><rect x="-5" y="-34" width="10" height="6" rx="1.5" fill="#1f7a45" stroke="${INK}" stroke-width="2"/><rect x="-8" y="2" width="16" height="12" rx="2" fill="#f4fff6" stroke="${INK}" stroke-width="1.6"/><path d="M-6-12v18" stroke="#b7f2cf" stroke-width="2.4" stroke-linecap="round" opacity=".8"/></g>`;
  const glass = (x, y, s, tilt) => `<g transform="translate(${x} ${y}) rotate(${tilt || 0}) scale(${s || 1})"><path d="M-8-10h16l-2 18h-12z" fill="#fff" fill-opacity=".55" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M-7-3h14l-1.2 10h-11.6z" fill="#e9fff1"/></g>`;
  const beer = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><rect x="-9" y="-12" width="18" height="24" rx="2" fill="#ffc23a" stroke="${INK}" stroke-width="2.2"/><path d="M-10-12q3-6 7-3q3-5 7-1q5-3 6 4z" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M9-6h5v10h-5" fill="none" stroke="${INK}" stroke-width="2.2"/></g>`;
  const skewer = (x, y, s, r) => `<g transform="translate(${x} ${y}) rotate(${r || -20}) scale(${s || 1})"><path d="M0 14V-26" stroke="#c9945c" stroke-width="2.4" stroke-linecap="round"/><circle cy="-18" r="6" fill="#c8662a" stroke="${INK}" stroke-width="2"/><circle cy="-6" r="6" fill="#e48b3b" stroke="${INK}" stroke-width="2"/><rect x="-6" y="0" width="12" height="7" rx="2" fill="#3c8a3c" stroke="${INK}" stroke-width="1.8"/></g>`;
  const bowl = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><path d="M-16-2h32q-2 16-16 16t-16-16z" fill="#f2f2f2" stroke="${INK}" stroke-width="2.2"/><path d="M-12-2q4-7 9-2q4-6 9 0q4-5 6 2" fill="#ffcf5c" stroke="${INK}" stroke-width="1.6"/><path d="M-6-12q-3-4 0-7M2-13q-3-4 0-7M10-12q-3-4 0-7" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/></g>`;
  const phone = (x, y) => `<g transform="translate(${x} ${y}) rotate(12)"><rect x="-8" y="-14" width="16" height="28" rx="3" fill="#2b2140" stroke="${INK}" stroke-width="2.2"/><rect x="-5.5" y="-10" width="11" height="18" rx="1" fill="#7fe1ff"/></g>`;
  const zzz = `<text x="86" y="34" font-family="BHS, sans-serif" font-size="16" fill="#9fd8ff" stroke="${INK}" stroke-width=".6">z</text><text x="96" y="22" font-family="BHS, sans-serif" font-size="12" fill="#9fd8ff">z</text>`;
  const sweat = `<path d="M84 40q-5 8 0 11q5-3 0-11z" fill="#8fd8ff" stroke="${INK}" stroke-width="1.6"/>`;
  const sparks = `<path d="M22 30l3 6 6 3-6 3-3 6-3-6-6-3 6-3zM98 26l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#ffd84d" stroke="${INK}" stroke-width="1.2"/>`;
  const PROPS = { bottle: bottle(98, 88, .78), glass: glass(97, 76, 1.05, 12), cheers: glass(94, 64, 1.1, 22) + glass(106, 70, 1.1, -18), beer: beer(98, 80, 1), skewer: skewer(98, 84, 1), bowl: bowl(96, 92, .9), heart: heart(98, 36, 1.3), hearts: heart(96, 34, 1.1) + heart(24, 40, .8), zzz, sweat, sparks, phone: phone(98, 80) };

  // 쪽이: expr = 눈/입, props = 소품 목록, tint = me | m | f | x
  function mascot(o) {
    o = o || {};
    const tint = o.tint || "me", eyes = EYES[o.eyes || "smile"], mouth = MOUTH[o.mouth || "smile"];
    const blush = o.blush === false ? "" : `<ellipse cx="41" cy="72" rx="5.5" ry="3.6" fill="#ff9ab8" opacity="${o.blush === "big" ? .95 : .7}"/><ellipse cx="79" cy="72" rx="5.5" ry="3.6" fill="#ff9ab8" opacity="${o.blush === "big" ? .95 : .7}"/>`;
    const armL = o.armsUp ? `<path d="M29 66Q18 56 20 44" stroke="${INK}" stroke-width="3.4" fill="none" stroke-linecap="round"/>` : `<path d="M29 70Q20 74 20 82" stroke="${INK}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;
    const armR = o.armsUp ? `<path d="M91 66Q102 56 100 44" stroke="${INK}" stroke-width="3.4" fill="none" stroke-linecap="round"/>` : `<path d="M91 70Q98 74 94 80" stroke="${INK}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;
    const props = (o.props || []).map(p => PROPS[p] || "").join("");
    const flip = o.flip ? ` transform="translate(120 0) scale(-1 1)"` : "";
    return `<svg class="mascot" width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g${flip}>
      <ellipse cx="60" cy="108" rx="28" ry="5" fill="#000" opacity=".25"/>
      <path d="M48 99v7M72 99v7" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>
      ${armL}${armR}
      <path d="M38 32h34l18 18v40q0 10-10 10h-42q-10 0-10-10v-48q0-10 10-10z" fill="${BODY[tint] || BODY.me}" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M72 32v12q0 6 6 6h12z" fill="${FOLD[tint] || FOLD.me}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M40 44h22" stroke="${INK}" stroke-width="2" stroke-linecap="round" opacity=".18"/>
      ${blush}${eyes}${mouth}</g>${props}</svg>`;
  }

  // 이모티콘: 팩마다 4개. free 팩은 처음부터, 나머지는 광고 1번 보면 영구 해금
  const PACKS = [
    { id: "basic", free: true, items: [
      ["hi", { eyes: "smile", mouth: "open", armsUp: true }, "안녕!", "Hi!"],
      ["whatcha", { eyes: "wow", mouth: "o", props: ["phone"] }, "뭐해?", "Whatcha?"],
      ["lol", { eyes: "lol", mouth: "big", props: ["sparks"] }, "ㅋㅋㅋㅋ", "LOL"],
      ["night", { eyes: "sleep", mouth: "cat", props: ["zzz"] }, "굿밤", "Night"]] },
    { id: "pocha", items: [
      ["cheers", { eyes: "happy", mouth: "open", props: ["cheers"] }, "짠!", "Cheers!"],
      ["drink", { eyes: "wink", mouth: "smile", props: ["bottle"] }, "한잔 콜?", "Drink?"],
      ["snack", { eyes: "wow", mouth: "open", props: ["skewer"] }, "안주 뭐 먹지", "Snacks?"],
      ["round2", { eyes: "happy", mouth: "big", armsUp: true, props: ["beer"] }, "2차 가자!", "Round 2!"]] },
    { id: "flutter", items: [
      ["love", { eyes: "love", mouth: "cat", blush: "big", props: ["hearts"] }, "좋아", "Like you"],
      ["miss", { eyes: "smile", mouth: "pout", blush: "big", props: ["heart"] }, "보고싶다", "Miss you"],
      ["shy", { eyes: "happy", mouth: "cat", blush: "big" }, "부끄", "Shy"],
      ["wink", { eyes: "wink", mouth: "open", props: ["sparks"] }, "찡긋", "Wink"]] },
    { id: "bored", items: [
      ["bored", { eyes: "flat", mouth: "flat", props: ["sweat"] }, "심심해", "Bored"],
      ["hungry", { eyes: "wow", mouth: "o", props: ["bowl"] }, "배고파", "Hungry"],
      ["sorry", { eyes: "sad", mouth: "sad" }, "미안해", "Sorry"],
      ["sulk", { eyes: "side", mouth: "pout", blush: "big" }, "흥!", "Hmph"]] },
  ];
  const ALL = {}; PACKS.forEach(p => p.items.forEach(it => { ALL[it[0]] = { pack: p.id, o: it[1], ko: it[2], en: it[3] }; }));
  const ko = () => (window.I18N && I18N.lang === "ko");
  function sticker(key, tint) {
    const s = ALL[key]; if (!s) return "";
    return `<div class="stk">${mascot(Object.assign({ tint: tint || "me" }, s.o))}<span class="d">${ko() ? s.ko : s.en}</span></div>`;
  }
  const RE = /^::st:([a-z0-9]+)::$/;
  const parse = (body) => { const m = RE.exec(String(body || "").trim()); return m && ALL[m[1]] ? m[1] : null; };
  const code = (key) => `::st:${key}::`;
  const KEY = "mwohae.packs";
  const owned = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const has = (pid) => { const p = PACKS.find(x => x.id === pid); return !!(p && (p.free || owned().includes(pid))); };
  const unlock = (pid) => { const o = owned(); if (!o.includes(pid)) { o.push(pid); localStorage.setItem(KEY, JSON.stringify(o)); } };

  // 포차 테이블 장면 (첫 화면)
  function pochaScene() {
    const lamps = [40, 110, 180, 250, 320].map((x, i) => `<g class="lamp" style="animation-delay:${i * .4}s"><path d="M${x} ${14 + (i % 2) * 6}v10" stroke="#3a2a30" stroke-width="2"/><ellipse cx="${x}" cy="${36 + (i % 2) * 6}" rx="13" ry="15" fill="${i % 2 ? "#ff5a4f" : "#ff8a2a"}" stroke="${INK}" stroke-width="2.4"/><path d="M${x - 13} ${36 + (i % 2) * 6}h26" stroke="${INK}" stroke-width="1.6" opacity=".5"/><circle cx="${x}" cy="${36 + (i % 2) * 6}" r="22" fill="url(#lg)"/></g>`).join("");
    return `<svg class="scene" viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs><radialGradient id="lg"><stop offset="0" stop-color="#ffcf6b" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf6b" stop-opacity="0"/></radialGradient>
      <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8683a"/><stop offset="1" stop-color="#6e3f22"/></linearGradient></defs>
      <path d="M0 12Q180 40 360 12" stroke="#3a2a30" stroke-width="2.4" fill="none"/>
      ${lamps}
      <g transform="translate(48 70) scale(1.02)">${mascot({ tint: "m", eyes: "happy", mouth: "open", props: [] })}</g>
      <g transform="translate(192 70) scale(1.02)">${mascot({ tint: "f", eyes: "wink", mouth: "cat", blush: "big", flip: true })}</g>
      ${glass(166, 150, 1.4, 24)}${glass(196, 150, 1.4, -24)}
      <path d="M176 128l4-8M182 128l6-6M186 132l7-2" stroke="#ffd84d" stroke-width="2.6" stroke-linecap="round"/>
      <rect x="6" y="182" width="348" height="16" rx="4" fill="#b8763f" stroke="${INK}" stroke-width="3"/>
      <rect x="18" y="196" width="324" height="50" fill="url(#wood)" stroke="${INK}" stroke-width="3"/>
      <path d="M30 210h90M150 222h120M60 234h70M250 208h70" stroke="#5a321b" stroke-width="2" stroke-linecap="round" opacity=".6"/>
      ${bottle(64, 172, .95)}${bottle(88, 176, .8)}
      ${skewer(292, 176, 1, -30)}${skewer(304, 178, 1, -10)}
      <g transform="translate(126 182)"><ellipse rx="24" ry="7" fill="#f4f4f4" stroke="${INK}" stroke-width="2.4"/><rect x="-16" y="-10" width="10" height="9" rx="3" fill="#ffd34d" stroke="${INK}" stroke-width="1.8"/><rect x="-5" y="-11" width="10" height="10" rx="3" fill="#ffd34d" stroke="${INK}" stroke-width="1.8"/><rect x="6" y="-10" width="10" height="9" rx="3" fill="#ffd34d" stroke="${INK}" stroke-width="1.8"/></g>
      ${bowl(244, 178, 1.1)}
    </svg>`;
  }

  // 대화방 위 장면: 마주 앉은 테이블 (왼쪽 상대, 오른쪽 나)
  function tableScene(otherTint) {
    return `<svg class="tscene" viewBox="0 0 360 128" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs><linearGradient id="wood2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8683a"/><stop offset="1" stop-color="#6e3f22"/></linearGradient></defs>
      <g transform="translate(30 6) scale(.86)">${mascot({ tint: otherTint || "x", eyes: "smile", mouth: "smile" })}</g>
      <g transform="translate(227 6) scale(.86)">${mascot({ tint: "me", eyes: "smile", mouth: "smile", flip: true })}</g>
      <rect x="60" y="92" width="240" height="10" rx="3" fill="#b8763f" stroke="${INK}" stroke-width="2.4"/>
      <rect x="70" y="101" width="220" height="30" fill="url(#wood2)" stroke="${INK}" stroke-width="2.4"/>
      ${bottle(180, 84, .62)}${glass(138, 86, 1)}${glass(222, 86, 1)}
      ${skewer(158, 88, .7, -25)}${skewer(202, 88, .7, 15)}
    </svg>`;
  }

  const LOCK = `<svg viewBox="0 0 16 16" width="12" height="12" style="vertical-align:-1px;margin-left:3px"><rect x="3" y="7" width="10" height="8" rx="1.5" fill="currentColor"/><path d="M5 7V5a3 3 0 0 1 6 0v2" stroke="currentColor" stroke-width="2" fill="none"/></svg>`;
  window.Art = { LOCK, mascot, sticker, PACKS, ALL, parse, code, has, unlock, pochaScene, tableScene };
})();
