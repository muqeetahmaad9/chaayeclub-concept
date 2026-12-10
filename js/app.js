(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (RM) document.documentElement.classList.add("rm");
  gsap.registerPlugin(ScrollTrigger);
  const rs = n => "Rs " + n.toLocaleString("en-US");
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const snapCfg = n => ({ snapTo: 1 / (n - 1), directional: true, inertia: false, duration: { min: 0.2, max: 0.6 }, delay: 0.08, ease: "power2.inOut" });

  /* ---------- items ---------- */
  const ITEMS = {};
  const keyOf = (tab, n, label) => `${tab}|${n}|${label || ""}`;
  MENU.forEach(g => g.items.forEach(it => {
    if (it.v) it.v.forEach(([l, p]) => ITEMS[keyOf(g.id, it.n, l)] = { name: it.n, label: l, price: p });
    else ITEMS[keyOf(g.id, it.n)] = { name: it.n, price: it.p };
  }));
  const orderName = it => it.label ? `${it.name} (${it.label.toLowerCase()})` : it.name;
  const priceBtn = (key, it, withLabel) =>
    `<button class="price" type="button" data-add="${key}" aria-label="Add ${orderName(it)}, ${rs(it.price)}">${withLabel && it.label ? `<span>${it.label}</span>` : ""}${rs(it.price)}<i aria-hidden="true">+</i></button>`;
  const tel = CAFE.phones[0][1];
  ["#h-call", "#v-call", "#d-call"].forEach(s => $(s).href = "tel:" + tel);

  /* ================= A. the chai pour ================= */
  const pour = $("#top"), canvas = $("#pour-canvas"), ctx = canvas.getContext("2d");
  const FR = 72, frames = [];
  let want = RM ? 40 : 0, zoom = 0, cw = 0, ch = 0, dpr = 1;
  for (let i = 0; i < FR; i++) frames.push(new Image());
  const order = [];
  [12, 6, 3, 1].forEach(s => { for (let i = 0; i < FR; i += s) if (!order.includes(i)) order.push(i); });
  order.forEach(i => {
    frames[i].decoding = "async";
    frames[i].onload = () => { if (Math.abs(i - want) < 6) draw(); };
    frames[i].src = `img/pour/${String(i + 1).padStart(3, "0")}.webp`;
  });
  function nearest(i) {
    for (let d = 0; d < FR; d++) for (const j of [i - d, i + d]) {
      if (j >= 0 && j < FR && frames[j].complete && frames[j].naturalWidth) return frames[j];
    }
    return null;
  }
  function sizeCanvas() {
    cw = pour.clientWidth; ch = pour.clientHeight;
    if (!cw || !ch) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr);
    draw();
  }
  function draw() {
    if (!cw) return;
    const im = nearest(want); if (!im) return;
    const W = canvas.width, H = canvas.height, iw = im.naturalWidth, ih = im.naturalHeight;
    ctx.globalAlpha = 1; ctx.fillStyle = "#170A10"; ctx.fillRect(0, 0, W, H);
    const wide = W / H > 0.9;
    let pw, ph, px, py;
    if (wide) {
      // ambient copy behind, the real frame as a tall panel on the right
      const s = Math.max(W / iw, H / ih);
      ctx.globalAlpha = 0.2; ctx.drawImage(im, (W - iw * s) / 2, (H - ih * s) / 2, iw * s, ih * s); ctx.globalAlpha = 1;
      ph = H; pw = H * iw / ih; px = Math.min(W * 0.68 - pw / 2, W - pw); py = 0;
    } else {
      const s = Math.max(W / iw, H / ih); pw = iw * s; ph = ih * s; px = (W - pw) / 2; py = (H - ph) / 2;
    }
    // push into the pot at the end
    const z = 1 + zoom * 2.6, fx = px + pw * 0.48, fy = py + ph * 0.6;
    const tx = fx + (W / 2 - fx) * zoom, ty = fy + (H / 2 - fy) * zoom;
    const dx = tx - (fx - px) * z, dy = ty - (fy - py) * z, dw = pw * z, dh = ph * z;
    ctx.drawImage(im, dx, dy, dw, dh);
    if (wide) {
      const f = 90 * dpr * z;
      ctx.globalAlpha = 1 - zoom;
      let g = ctx.createLinearGradient(dx, 0, dx + f, 0); g.addColorStop(0, "rgba(23,10,16,1)"); g.addColorStop(1, "rgba(23,10,16,0)");
      ctx.fillStyle = g; ctx.fillRect(dx - 1, 0, f + 1, H);
      g = ctx.createLinearGradient(dx + dw - f, 0, dx + dw, 0); g.addColorStop(0, "rgba(23,10,16,0)"); g.addColorStop(1, "rgba(23,10,16,1)");
      ctx.fillStyle = g; ctx.fillRect(dx + dw - f, 0, f + 1, H);
      ctx.globalAlpha = 1;
    }
  }
  sizeCanvas();
  new ResizeObserver(sizeCanvas).observe(pour);

  if (!RM) {
    const sign = $("#sign");
    gsap.set(sign, { opacity: 0 });
    gsap.set(canvas, { opacity: 0.15 });
    gsap.timeline({ delay: 0.25 })
      .to(sign, { opacity: 1, duration: 0.04 })
      .to(sign, { opacity: 0.1, duration: 0.05 }, "+=0.08")
      .to(sign, { opacity: 0.9, duration: 0.04 }, "+=0.12")
      .to(sign, { opacity: 0.25, duration: 0.05 }, "+=0.05")
      .to(sign, { opacity: 1, duration: 0.05 }, "+=0.18")
      .to(canvas, { opacity: 1, duration: 1.1, ease: "power2.out" }, "-=0.05")
      .from("#h-copy > *", { y: 24, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" }, "-=0.8");

    const st = { f: 0, z: 0 };
    gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: pour, start: "top top", end: () => "+=" + Math.round(innerHeight * 2.2), pin: true, scrub: 0.3, anticipatePin: 1 }
    })
      .to(st, { f: FR - 1, duration: 0.8, onUpdate: () => { const f = Math.round(st.f); if (f !== want) { want = f; draw(); } } }, 0)
      .to("#h-copy", { opacity: 0, y: 30, duration: 0.08 }, 0)
      .to("#sign", { opacity: 0, y: -50, duration: 0.12 }, 0.03)
      .fromTo("#pl1", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.06 }, 0.17).to("#pl1", { opacity: 0, y: -24, duration: 0.06 }, 0.33)
      .fromTo("#pl2", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.06 }, 0.38).to("#pl2", { opacity: 0, y: -24, duration: 0.06 }, 0.53)
      .fromTo("#pl3", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.06 }, 0.58).to("#pl3", { opacity: 0, y: -24, duration: 0.06 }, 0.74)
      .to(st, { z: 1, duration: 0.2, ease: "power2.in", onUpdate: () => { zoom = st.z; draw(); } }, 0.8)
      .fromTo("#p-fill", { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.88);
  }

  /* ================= D. fresh off the tawa ================= */
  const tawa = $("#tawa"), stackEl = $("#tw-stack"), steam = $("#tw-steam");
  stackEl.insertAdjacentHTML("afterbegin", STACK.map((c, i) => {
    const key = keyOf(c.tab, c.n), it = ITEMS[key];
    return `<figure class="card" style="z-index:${STACK.length - i}"><img src="img/stack/${c.img}.webp" alt="${c.n}" width="900" height="1125" ${i > 1 ? 'loading="lazy"' : ""}>
      <figcaption><b>${c.n}</b><span>${c.line}</span>${priceBtn(key, it)}</figcaption></figure>`;
  }).join(""));
  const cards = $$(".card", stackEl), M = cards.length, TILT = [0, -4, 3, -2.5, 3.5];
  function layStack(p) {
    cards.forEach((c, i) => {
      const d = i - p;
      let x = 0, y = 0, r, s, o = 1;
      if (d < 0) {                       // lifting off
        const t = clamp(-d, 0, 1.2), dir = i % 2 ? 1 : -1;
        x = dir * t * 120; y = -t * 90; r = dir * t * 24; s = 1 + t * 0.05; o = 1 - clamp((t - 0.55) / 0.45);
      } else {                           // waiting in the pile
        const k = Math.min(d, 3);
        y = k * 14; r = TILT[i] * Math.min(d, 1); s = 1 - k * 0.045; o = d > 3.5 ? 0 : 1;
      }
      c.style.transform = `translate(${x}%, ${y}px) rotate(${r}deg) scale(${s})`;
      c.style.opacity = o;
      const top = Math.abs(d) < 0.5;
      if (c.classList.contains("top") !== top) { c.classList.toggle("top", top); c.inert = !top; }
    });
    const frac = p - Math.floor(p);
    steam.style.opacity = p >= M - 1 ? 0 : Math.sin(Math.PI * frac) * 0.9;
    steam.style.transform = `translate(-50%, ${-frac * 70}px)`;
  }
  layStack(0);
  if (!RM) {
    ScrollTrigger.create({
      trigger: tawa, start: "top top", pin: true, anticipatePin: 1,
      end: () => "+=" + Math.round(innerHeight * (M - 1) * 0.6),
      snap: snapCfg(M),
      onUpdate: self => layStack(self.progress * (M - 1))
    });
  } else cards.forEach(c => { c.inert = false; c.style.transform = ""; c.style.opacity = ""; });

  /* ================= B. neon sign wall ================= */
  const ALL = { chaaye: "See all chaaye", burger: "See burgers and wings", bbq: "See all BBQ",
    karahi: "See karahi and handi", chinese: "See all Chinese", shakes: "See shakes and margaritas" };
  const N = SIGNS.length, wall = $("#signs"), track = $("#w-track");
  track.innerHTML = SIGNS.map((s, i) => `<article class="bay" style="--g:${s.glow}" aria-label="${s.word}">
    <div class="pool" aria-hidden="true"></div>
    <h3 class="sign">${s.word}</h3>
    <div class="bay-body">
      <div class="bay-photo"><img src="img/${s.id}.webp" alt="" width="1000" height="1250" ${i > 1 ? 'loading="lazy"' : ""}><i></i></div>
      <div class="bay-text">
        <p class="bay-line">${s.line}</p>
        <ul class="picks">${s.picks.map(([tab, n, l]) => { const key = keyOf(tab, n, l), it = ITEMS[key]; return `<li><span>${orderName(it)}</span>${priceBtn(key, it)}</li>`; }).join("")}</ul>
        <a class="see" href="#menu" data-tab="${s.tab}">${ALL[s.id]}</a>
      </div>
    </div>
  </article>`).join("");
  const bays = $$(".bay", track);
  $("#t-dots").innerHTML = SIGNS.map((s, i) => `<button type="button" role="tab" aria-label="${s.word}" data-i="${i}"><i></i></button>`).join("");
  const dots = $$("#t-dots button");
  let lit = -1, bayW = 0;
  function setLit(i) {
    if (i === lit) return; lit = i;
    for (let k = Math.max(0, i - 1); k <= Math.min(N - 1, i + 2); k++) { const im = bays[k].querySelector("img"); if (im.loading !== "eager") im.loading = "eager"; }
    wall.style.setProperty("--g", SIGNS[i].glow);
    bays.forEach((b, k) => { b.classList.toggle("on", k === i); b.inert = !RM && k !== i; });
    dots.forEach((d, k) => { d.classList.toggle("on", k === i); d.setAttribute("aria-selected", k === i); });
  }
  function measureWall() {
    bayW = bays[0].offsetWidth;
    const pad = Math.max(0, (wall.clientWidth - bayW) / 2);
    track.style.paddingLeft = track.style.paddingRight = pad + "px";
  }
  let wallST = null;
  const moveWall = p => { track.style.transform = `translate3d(${-p * bayW}px,0,0)`; setLit(Math.round(p)); };
  measureWall();
  if (!RM) {
    ScrollTrigger.addEventListener("refreshInit", measureWall);
    wallST = ScrollTrigger.create({
      trigger: wall, start: "top top", pin: true, anticipatePin: 1,
      end: () => "+=" + Math.round(Math.max(bayW, innerHeight * 0.6) * (N - 1) * 0.85),
      snap: snapCfg(N),
      onUpdate: self => moveWall(self.progress * (N - 1)),
      onRefresh: self => moveWall(self.progress * (N - 1))
    });
  }
  setLit(0);
  if (RM) bays.forEach(b => b.classList.add("on"));
  const proxy = { y: 0 };
  function goTo(i) {
    i = clamp(i, 0, N - 1);
    if (!wallST) { setLit(i); bays[i].scrollIntoView({ inline: "center", block: "nearest" }); return; }
    proxy.y = scrollY; gsap.killTweensOf(proxy);
    gsap.to(proxy, { y: wallST.start + (wallST.end - wallST.start) * i / (N - 1), duration: 0.7, ease: "power2.inOut", onUpdate: () => scrollTo(0, proxy.y) });
  }
  $("#t-dots").addEventListener("click", e => { const b = e.target.closest("button"); if (b) goTo(+b.dataset.i); });
  $("#t-dots").addEventListener("keydown", e => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault(); const i = clamp(lit + (e.key === "ArrowRight" ? 1 : -1), 0, N - 1);
    goTo(i); dots[i].focus();
  });

  /* ================= full menu ================= */
  $("#m-note").textContent = `Prices in rupees from the café's ${CAFE.menuDate} menu card. Tap a price to add it to your order.`;
  const tabs = $("#m-tabs"), panel = $("#m-panel");
  tabs.innerHTML = MENU.map(g => `<button type="button" role="tab" id="tab-${g.id}" aria-controls="m-panel" data-tab="${g.id}">${g.name}</button>`).join("");
  let curTab = null;
  function selectTab(id, focus) {
    const g = MENU.find(x => x.id === id); if (!g) return;
    $$("button", tabs).forEach(b => { const on = b.dataset.tab === id; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; });
    const btn = $(`#tab-${id}`);
    panel.setAttribute("aria-labelledby", btn.id);
    if (focus) btn.focus({ preventScroll: true });
    if (tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: btn.offsetLeft - (tabs.clientWidth - btn.offsetWidth) / 2, behavior: RM ? "auto" : "smooth" });
    if (curTab === id) return;
    curTab = id;
    panel.innerHTML = `<h3>${g.name}</h3><ul>${g.items.map(it => {
      const prices = it.v ? it.v.map(([l]) => { const k = keyOf(g.id, it.n, l); return priceBtn(k, ITEMS[k], true); }).join("")
                          : priceBtn(keyOf(g.id, it.n), ITEMS[keyOf(g.id, it.n)]);
      return `<li><span class="m-name">${it.n}</span><span class="m-prices">${prices}</span></li>`;
    }).join("")}</ul>`;
    if (!RM) gsap.from("#m-panel li", { opacity: 0, y: 10, duration: 0.35, stagger: 0.02, ease: "power2.out" });
  }
  tabs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) selectTab(b.dataset.tab); });
  tabs.addEventListener("keydown", e => {
    const i = MENU.findIndex(g => g.id === curTab);
    let j = null;
    if (e.key === "ArrowRight") j = (i + 1) % MENU.length;
    if (e.key === "ArrowLeft") j = (i - 1 + MENU.length) % MENU.length;
    if (e.key === "Home") j = 0;
    if (e.key === "End") j = MENU.length - 1;
    if (j !== null) { e.preventDefault(); selectTab(MENU[j].id, true); }
  });
  selectTab("chaaye");
  document.addEventListener("click", e => {
    const a = e.target.closest("a.see[data-tab]"); if (!a) return;
    e.preventDefault(); selectTab(a.dataset.tab);
    $("#menu").scrollIntoView({ behavior: RM ? "auto" : "smooth" });
  });

  /* ================= C. one evening, 12 to 12 ================= */
  const eve = $("#eve"), eimgs = $$(".e-img", eve), etime = $("#e-time"), caps = $$(".e-cap", eve), esign = $("#e-sign");
  const CAPS = [[0, 0.14], [0.2, 0.36], [0.42, 0.58], [0.64, 0.8], [0.86, 1.3]];
  let signOn = false;
  function setEve(p) {
    const k = p * (eimgs.length - 1);
    eimgs.forEach((im, i) => {
      const o = i === 0 ? 1 : clamp((k - (i - 1) - 0.2) / 0.6);
      im.style.opacity = o;
      im.style.transform = `scale(${1.1 - 0.1 * (i === 0 ? clamp(p * 3) : o)})`;
    });
    const mins = Math.round(p * 720 / 5) * 5, h24 = 12 + Math.floor(mins / 60), mm = mins % 60;
    etime.textContent = `${h24 % 12 || 12}:${String(mm).padStart(2, "0")} ${h24 >= 24 ? "am" : "pm"}`;
    caps.forEach((c, i) => {
      const [a, b] = CAPS[i];
      c.style.opacity = clamp(Math.min((p - a) / 0.05 + (i === 0 ? 1 : 0), (b - p) / 0.05));
    });
    const on = p >= 0.47;
    if (on !== signOn) { signOn = on; esign.classList.toggle("on", on); }
  }
  if (!RM) {
    setEve(0);
    ScrollTrigger.create({
      trigger: eve, start: "top top", pin: true, anticipatePin: 1,
      end: () => "+=" + Math.round(innerHeight * 2.6),
      onUpdate: self => setEve(self.progress)
    });
  } else setEve(1);

  /* ================= visit ================= */
  $("#v-address").innerHTML = CAFE.address.join("<br>");
  $("#v-hours").textContent = CAFE.hours;
  $("#v-phones").innerHTML = CAFE.phones.map(([t, n]) => `<a href="tel:${n}">${t}</a>`).join("<br>");
  $("#v-map").href = CAFE.map;

  /* ================= order ================= */
  const orderMap = new Map();
  const drawer = $("#drawer"), dItems = $("#d-items"), dEmpty = $("#d-empty"), dSend = $("#d-send"), toast = $("#toast"), orderBtn = $("#order-btn");
  $("#d-note").textContent = `Prices from the ${CAFE.menuDate} menu card. The café confirms the final bill when you order.`;
  let toastT;
  function add(key) {
    orderMap.set(key, (orderMap.get(key) || 0) + 1);
    paint();
    toast.textContent = `${orderName(ITEMS[key])} added`;
    toast.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove("show"), 1800);
    if (!RM) gsap.fromTo(orderBtn, { scale: 1.14 }, { scale: 1, duration: 0.45, ease: "back.out(3)" });
  }
  function paint() {
    let n = 0, total = 0;
    orderMap.forEach((q, k) => { n += q; total += q * ITEMS[k].price; });
    $("#order-count").textContent = n;
    $("#d-total").textContent = rs(total);
    dEmpty.hidden = n > 0;
    dItems.innerHTML = [...orderMap].map(([k, q]) => `<li><span>${orderName(ITEMS[k])}<small>${rs(ITEMS[k].price)} each</small></span>
      <span class="qty"><button class="round sm" type="button" data-dec="${k}" aria-label="One less ${orderName(ITEMS[k])}">−</button><b>${q}</b><button class="round sm" type="button" data-inc="${k}" aria-label="One more ${orderName(ITEMS[k])}">+</button></span></li>`).join("");
    const lines = [...orderMap].map(([k, q]) => `${q} x ${orderName(ITEMS[k])}: ${rs(q * ITEMS[k].price)}`);
    const text = `Hello Chaaye Club, I would like to order:\n\n${lines.join("\n")}\n\nTotal: ${rs(total)}`;
    const num = CAFE.live && CAFE.whatsapp ? CAFE.whatsapp : "";
    dSend.href = `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
    dSend.classList.toggle("off", n === 0); dSend.setAttribute("aria-disabled", n === 0);
  }
  dItems.addEventListener("click", e => {
    const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]");
    if (inc) orderMap.set(inc.dataset.inc, orderMap.get(inc.dataset.inc) + 1);
    if (dec) { const k = dec.dataset.dec, q = orderMap.get(k) - 1; q > 0 ? orderMap.set(k, q) : orderMap.delete(k); }
    if (inc || dec) paint();
  });
  dSend.addEventListener("click", e => { if (!orderMap.size) e.preventDefault(); });
  document.addEventListener("click", e => { const b = e.target.closest("[data-add]"); if (b) add(b.dataset.add); });
  let lastFocus;
  function openOrder() {
    lastFocus = document.activeElement; toast.classList.remove("show");
    drawer.hidden = false; requestAnimationFrame(() => drawer.classList.add("open"));
    document.body.style.overflow = "hidden"; $(".d-top .round").focus();
  }
  function closeOrder() {
    drawer.classList.remove("open"); document.body.style.overflow = "";
    setTimeout(() => { drawer.hidden = true; }, RM ? 0 : 300);
    lastFocus && lastFocus.focus();
  }
  orderBtn.addEventListener("click", openOrder);
  drawer.addEventListener("click", e => { if (e.target.closest("[data-close]")) closeOrder(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !drawer.hidden) closeOrder(); });
  paint();

  /* ================= nav ================= */
  ScrollTrigger.create({ trigger: "#tawa", start: "top 70px", onEnter: () => $("#nav").classList.add("solid"), onLeaveBack: () => $("#nav").classList.remove("solid") });
  addEventListener("load", () => ScrollTrigger.refresh());
})();
