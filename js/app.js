(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, m => `&#${m.charCodeAt(0)};`);
  const money = n => SHOP.currency + n.toLocaleString("en-IN");
  const byId = id => PRODUCTS.find(p => p.id === id);

  /* ---------- catalogue ---------- */
  const state = { cat: "all", q: "", sort: "featured" };
  const RUN = { indoor: "Indoors", field: "Open field" };
  const url = p => `product.html?id=${encodeURIComponent(p.id)}`;
  const wa = text => `https://wa.me/${SHOP.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
  const isCut = src => /\.(png|webp)$/i.test(src);
  // Phones get the small copy of a photo when there is one.
  const sized = (x, s, l, sizes) => `src="${esc(x.image)}"${x.small ? ` srcset="${esc(x.small)} ${s}w, ${esc(x.image)} ${l}w" sizes="${sizes}"` : ""}`;
  const pic = p => p.image ? `<img ${sized(p, 440, 900, "(max-width:900px) 46vw, 320px")} alt="${esc(p.name)}" loading="lazy" decoding="async">` : "<span>Photo coming soon</span>";
  const stage = p => `<div class="stage${isCut(p.image) ? " cut" : ""}">${pic(p)}</div>`;
  const by = c => `<a href="${esc(c.source)}" target="_blank" rel="noopener">${esc(c.by)}</a>, <a href="${esc(c.licenseUrl)}" target="_blank" rel="noopener">${esc(c.license)}</a>`;
  const credit = p => p.image && p.credit ? `<p class="credit">Photo for reference: ${by(p.credit)}${isCut(p.image) ? (p.photo ? ", background removed in the second photo" : ", background removed") : ""}</p>` : "";
  const list = (title, items) => items?.length ? `<section><h2>${title}</h2><ul>${items.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>` : "";

  const starRow = n => `<span class="stars" role="img" aria-label="${n} out of 5 stars"><span style="width:${n * 20}%"></span></span>`;
  const rating = p => { const r = p.reviews || []; return r.length ? { n: r.length, avg: Math.round(r.reduce((t, x) => t + x.stars, 0) / r.length * 10) / 10 } : null; };
  const score = p => { const r = rating(p); return r ? `${starRow(r.avg)} ${r.avg} (${r.n})` : ""; };

  // Turns a YouTube, Facebook or file link into something the page can play.
  function videoOf(link) {
    const yt = link.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/);
    if (yt) return { yt: yt[1], tall: /\/shorts\//.test(link) };
    if (/^https:\/\/([\w-]+\.)?(facebook\.com|fb\.watch)\//.test(link)) return { frame: `https://www.facebook.com/plugins/video.php?show_text=false&href=${encodeURIComponent(link)}`, tall: /\/reel\//.test(link) };
    if (/\.(mp4|webm)$/i.test(link)) return { file: link };
    return null;
  }
  const player = (v, name) => `<div class="video${v.tall ? " tall" : ""}">${v.file
    ? `<video controls playsinline preload="metadata" src="${esc(v.file)}"></video>`
    : v.frame ? `<iframe src="${esc(v.frame)}" title="Video of ${esc(name)}" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>`
    : `<button type="button" data-yt="${v.yt}" aria-label="Play video of ${esc(name)}"><img src="https://i.ytimg.com/vi/${v.yt}/hqdefault.jpg" alt="" loading="lazy"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path fill="currentColor" d="M7 4.500v15l13-7.500z"/></svg></button>`}</div>`;
  function videoSection(p) {
    const list = [].concat(p.video || []).map(videoOf).filter(Boolean);
    if (!list.length && !SHOP.whatsapp) return "";
    return `<section id="video"><h2>Video</h2>${list.length ? `<div class="videos">${list.map(v => player(v, p.name)).join("")}</div>`
      : `<div><p class="quiet">There is no video of this product yet. You can ask us for one on WhatsApp.</p><a class="btn ghost" href="${esc(wa(`Hello RC Hub, can you send me a video of ${p.name}?\n${new URL(url(p), location.href).href}`))}" target="_blank" rel="noopener">${WA}<span>Ask for a video</span></a></div>`}</section>`;
  }
  const day = d => { const x = new Date(`${d}T00:00`); return isNaN(x) ? "" : x.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); };
  const WORDS = ["", "Bad", "Not good", "OK", "Good", "Very good"];
  function reviewSection(p) {
    const r = rating(p), many = n => p.reviews.filter(x => x.stars === n).length;
    if (!r && !SHOP.whatsapp) return "";
    return `<section id="reviews" class="reviews"><div class="sum-up"><h2>Customer reviews</h2>
      ${r ? `<p class="total"><b>${r.avg}</b><span>${starRow(r.avg)}<br>${r.n} ${r.n === 1 ? "review" : "reviews"}</span></p>
      <ul class="bars">${[5, 4, 3, 2, 1].map(n => `<li><span>${n} star</span><i><i style="width:${many(n) / r.n * 100}%"></i></i><span>${many(n)}</span></li>`).join("")}</ul>`
      : `<p>No reviews yet for the ${esc(p.name)}.</p>`}</div>
      <div>${r ? `<ul class="said">${p.reviews.map(x => `<li>${starRow(x.stars)}<p>${esc(x.text)}</p>${x.photo ? `<img src="${esc(x.photo)}" alt="Photo from ${esc(x.name)}" loading="lazy">` : ""}<p class="who"><b>${esc(x.name)}</b>${x.date ? day(x.date) : ""}</p></li>`).join("")}</ul>` : ""}
      ${SHOP.whatsapp ? `<form id="review"><div class="ask">${p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy">` : ""}<div><h3>Did you buy this from us?</h3><p>Tap a star to rate it.</p></div></div>
        <fieldset><legend class="sr">Your rating</legend><div class="pick">${[5, 4, 3, 2, 1].map(n => `<input type="radio" name="stars" id="s${n}" value="${n}" required><label for="s${n}" title="${WORDS[n]}"><span class="sr">${n} out of 5, ${WORDS[n]}</span></label>`).join("")}</div><output id="word"></output></fieldset>
        <div id="rest" hidden><label>Name<input name="name" autocomplete="name" required></label>
        <label>How was it?<textarea name="text" rows="4" required></textarea></label>
        <button class="btn">Send review on WhatsApp</button>
        <p class="small">We check your order, then add your review to this page.</p></div></form>` : ""}</div></section>`;
  }

  const WA = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 2.500a9.500 9.500 0 0 0-8.200 14.300L2.500 21.500l4.800-1.250A9.500 9.500 0 1 0 12 2.500zm0 1.700a7.800 7.800 0 1 1-4 14.500l-.3-.2-2.850.75.76-2.780-.2-.3A7.800 7.800 0 0 1 12 4.200z"/><path fill="currentColor" d="M8.700 7.300c-.2 0-.5.1-.75.35-.25.27-.95.93-.95 2.260 0 1.330.97 2.620 1.100 2.800.14.18 1.900 3 4.680 4.100 2.310.92 2.780.74 3.280.69.500-.05 1.620-.66 1.850-1.300.23-.64.23-1.190.16-1.300-.07-.11-.25-.18-.52-.32-.27-.14-1.620-.8-1.870-.89-.25-.09-.43-.14-.61.14-.18.27-.7.89-.86 1.070-.16.18-.32.2-.59.07-.27-.14-1.150-.43-2.200-1.360-.81-.72-1.360-1.620-1.520-1.890-.16-.27-.02-.42.12-.56.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.6-1.480-.84-2.020-.22-.5-.45-.43-.61-.44z"/></svg>`;
  const ask = (p, n = 1) => wa(`Hello RC Hub, I want to order:\n${n} x ${p.name}\nPrice: ${money(p.price * n)}\n${new URL(url(p), location.href).href}`);
  const buttons = p => p.stock
    ? `<button type="button" class="btn" data-buy="${esc(p.id)}">Buy now</button>${SHOP.whatsapp ? `<a class="btn ghost" data-order="${esc(p.id)}" href="${esc(ask(p))}" target="_blank" rel="noopener">${WA}<span>Order on WhatsApp</span></a>` : ""}`
    : `<span class="sold">Out of stock</span>`;
  const cat = p => CATEGORIES.find(c => c.id === p.category) || { name: "Products", one: "" };
  const card = p => `<li class="item${p.stock ? "" : " out"}">
    ${stage(p)}
    <div class="body"><h3><a href="${url(p)}">${esc(p.name)}</a></h3>
    <p class="meta">${esc(cat(p).one)}${p.level ? `<span>, ${esc(p.level)}</span>` : ""}</p>
    ${rating(p) ? `<p class="rate">${score(p)}</p>` : ""}
    <p class="price">${money(p.price)}</p>
    <div class="acts">${p.stock ? `<button type="button" class="btn" data-buy="${esc(p.id)}">Buy now</button>${SHOP.whatsapp ? `<a class="round" data-order="${esc(p.id)}" href="${esc(ask(p))}" target="_blank" rel="noopener" aria-label="Order ${esc(p.name)} on WhatsApp" title="Order on WhatsApp">${WA}</a>` : ""}` : `<span class="sold">Out of stock</span>`}</div></div></li>`;

  function shown() {
    const q = state.q.trim().toLowerCase();
    const list = PRODUCTS.filter(p => (state.cat === "all" || p.category === state.cat) && 
      (!q || [p.name, p.about, p.level, ...Object.values(p.specs)].join(" ").toLowerCase().includes(q)));
    if (state.sort === "low") list.sort((a, b) => a.price - b.price);
    if (state.sort === "high") list.sort((a, b) => b.price - a.price);
    return list;
  }
  /* ---------- motion ---------- */
  const calm = matchMedia("(prefers-reduced-motion: reduce)"), EASE = "cubic-bezier(.2,.8,.2,1)";
  const move = (el, frames, ms, delay = 0) => calm.matches ? null : el.animate(frames, { duration: ms, easing: EASE, delay, fill: "backwards" });
  // Things rise into place the first time they scroll into view. They are never hidden if this does not run.
  const seen = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => {
    seen.unobserve(e.target);
    if (e.boundingClientRect.top > innerHeight * .6) move(e.target, [{ opacity: 0, transform: "translateY(28px)" }, { opacity: 1, transform: "none" }], 550, Math.min(i, 5) * 60);
  }));
  const MOVING = ".item,.kinds button,.block h2,.fpv .shot,.how li,.talk>*,.facts section,.reviews>*";
  const watch = s => $$(s).forEach(e => seen.observe(e));

  const cards = new Map();
  function arrange(list) {
    const grid = $("#grid"), was = new Map([...grid.children].map(e => [e, e.getBoundingClientRect()]));
    grid.replaceChildren(...list.map(p => {
      if (!cards.has(p.id)) { const t = document.createElement("template"); t.innerHTML = card(p); cards.set(p.id, t.content.firstElementChild); }
      return cards.get(p.id);
    }));
    if (!was.size) return;
    [...grid.children].forEach(e => {
      const a = was.get(e), b = e.getBoundingClientRect();
      if (b.top > innerHeight || b.bottom < 0) return;
      if (!a) move(e, [{ opacity: 0, transform: "scale(.96)" }, { opacity: 1, transform: "none" }], 320);
      else if (a.left !== b.left || a.top !== b.top) move(e, [{ transform: `translate(${a.left - b.left}px,${Math.max(-innerHeight, Math.min(innerHeight, a.top - b.top))}px)` }, { transform: "none" }], 420);
    });
  }

  function render() {
    const list = shown();
    arrange(list);
    $("#empty").hidden = list.length > 0;
    $("#count").textContent = `${list.length} ${list.length === 1 ? "product" : "products"}`;
    $("#clear").hidden = !(state.q || state.cat !== "all");
    $$("[data-cat]").forEach(b => b.setAttribute("aria-pressed", b.dataset.cat === state.cat));
    $$("#kinds [data-go]").forEach(b => b.setAttribute("aria-pressed", b.dataset.go === state.cat));
    const row = $("#cats"), on = $("[aria-pressed=true]", row);
    if (on && (row.scrollLeft || state.cat !== "all")) row.scrollTo({ left: on.offsetLeft - (row.clientWidth - on.offsetWidth) / 2 });
  }
  if ($("#grid")) {
    $("#kinds").innerHTML = CATEGORIES.map(c => `<button type="button" data-go="${esc(c.id)}" aria-label="${esc(c.name)}"><i><img src="${esc(byId(c.pic)?.small || byId(c.pic)?.image || "")}" alt="" loading="lazy" decoding="async"></i><span class="full">${esc(c.name)}</span><span class="short">${esc(c.short)}</span></button>`).join("");
    $("#cats").innerHTML = [{ id: "all", name: "All" }, ...CATEGORIES].map(c => `<button type="button" data-cat="${esc(c.id)}">${esc(c.name)}</button>`).join("");
    const heroes = HERO.map(x => ({ ...x, p: byId(x.id) })).filter(x => x.p);
    let now = 0;
    const show = n => {
      const h = heroes[n], { p } = h;
      now = n;
      $("#spot").innerHTML = `<p class="name" aria-hidden="true">${esc(p.name).split(" ").map(x => `<span>${x}</span>`).join(" ")}</p>
        <a class="fly" href="${url(p)}"><img ${sized(h, 860, 1700, "(max-width:900px) 100vw, 1300px")} alt="${esc(p.name)}" fetchpriority="high"></a>
        <div class="pitch"><p><b>${money(p.price)}</b>${esc(p.about)}</p><div class="actions">${p.stock ? `<button type="button" class="btn" data-buy="${esc(p.id)}">Buy now</button>` : ""}<a class="btn ghost" href="${url(p)}">See details</a></div></div>
        ${p.credit ? `<p class="by">Photo: ${by(p.credit)}, background removed</p>` : ""}`;
      $$("#picks button").forEach((b, i) => b.setAttribute("aria-pressed", i === n));
    };
    if (heroes.length) {
      $("#picks").innerHTML = heroes.map(({ p }, i) => `<button type="button" data-pick="${i}"><img src="${esc(p.small || p.image)}" alt="" fetchpriority="low"><span><b>${esc(p.name)}</b>${money(p.price)}</span></button>`).join("");
      $$("[data-pick]").forEach(b => b.addEventListener("click", () => show(+b.dataset.pick)));
      show(0);
      const spot = $("#spot"); let x0 = null;
      spot.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
      spot.addEventListener("touchend", e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 60) show((now + (d < 0 ? 1 : heroes.length - 1)) % heroes.length); }, { passive: true });
      // Fetch the other drones once the page has settled, so switching is instant.
      addEventListener("load", () => setTimeout(() => heroes.slice(1).forEach(x => { new Image().src = x.small && innerWidth <= 900 ? x.small : x.image; }), 1500));
    }
    $$("[data-credit]").forEach(e => { const c = byId(e.dataset.credit)?.credit; if (c) e.innerHTML = `Photo: ${by(c)}`; else e.remove(); });
    $$("[data-cat]").forEach(b => b.addEventListener("click", () => { state.cat = b.dataset.cat; render(); if ($("#cats").getBoundingClientRect().top <= $("header").offsetHeight + 1) $(".status").scrollIntoView(); }));
    $$("#kinds [data-go]").forEach(b => b.addEventListener("click", () => { Object.assign(state, { cat: b.dataset.go, q: "" }); $("#q").value = ""; render(); $("#shop").scrollIntoView(); }));
    // Highlight Home or Shop in the bottom menu as the page scrolls.
    const tabs = $$(".tabs a").slice(0, 2);
    new IntersectionObserver(([e]) => { const inShop = e.isIntersecting; tabs[0].classList.toggle("here", !inShop); tabs[1].classList.toggle("here", inShop); }, { rootMargin: "-45% 0px -45% 0px" }).observe($("#shop"));
    $("#tab-search").addEventListener("click", () => { $("#shop").scrollIntoView(); $("#q").focus({ preventScroll: true }); });
    $("#q").addEventListener("input", e => { state.q = e.target.value; render(); });
    $("#sort").addEventListener("change", e => { state.sort = e.target.value; render(); });
    $$("[data-clear]").forEach(b => b.addEventListener("click", () => { Object.assign(state, { cat: "all", q: "" }); $("#q").value = ""; render(); }));
    // Links shared before products had their own page.
    const old = location.hash.match(/^#p\/(.+)$/);
    if (old) location.replace(url({ id: decodeURIComponent(old[1]) }));
    // The hero is painted first; the product cards further down follow right after.
    const rest = () => { render(); $("#parts").innerHTML = BUILD.map(byId).filter(Boolean).map(card).join(""); watch(MOVING); };
    if (location.hash || scrollY || document.visibilityState === "hidden") rest(); else requestAnimationFrame(() => setTimeout(rest));
  }

  /* ---------- product page ---------- */
  const page = $("#product-page");
  function renderProduct() {
    const p = byId(new URLSearchParams(location.search).get("id"));
    if (!p) {
      page.innerHTML = `<div class="missing"><h1>Product not found</h1><p>It may have been removed, or the link is wrong.</p><a class="btn dark" href="index.html#shop">See all products</a></div>`;
      return;
    }
    document.title = `${p.name} | RC Hub`;
    $("meta[name=description]").content = p.about;
    const specs = Object.entries(p.specs);
    if (p.size) specs.push(["Longest side", `${p.size} mm`]);
    if (p.fly.length) specs.push(["Where to fly", p.fly.map(r => RUN[r]).join(", ")]);
    const shots = [p.photo, p.image].filter(Boolean);
    const more = [...PRODUCTS.filter(x => x.category === p.category), ...PRODUCTS.filter(x => x.category !== p.category)].filter(x => x.id !== p.id && x.stock).slice(0, 4);
    page.innerHTML = `<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="index.html#shop">Shop</a><span>/</span><span>${esc(cat(p).name)}</span></nav>
      <div class="detail">
        <div class="visual"><div class="gallery"${shots.length > 1 ? ` tabindex="0" role="group" aria-label="Photos of ${esc(p.name)}"` : ""}>${(shots.length ? shots : [""]).map(s => stage({ ...p, image: s, small: "" })).join("")}</div>${shots.length > 1 ? `<div class="thumbs" role="group" aria-label="Photos">${shots.map((s, i) => `<button type="button" class="${isCut(s) ? "cut" : ""}" data-shot="${esc(s)}" aria-pressed="${!i}" aria-label="Photo ${i + 1}"><img src="${esc(s)}" alt=""></button>`).join("")}</div>` : ""}${credit(p)}</div>
        <div class="info">
          <p class="kind">${esc(cat(p).one)}${p.level ? `, ${esc(p.level.toLowerCase())} level` : ""}</p>
          <h1>${esc(p.name)}</h1>
          ${rating(p) ? `<a class="rate" href="#reviews">${score(p)}</a>` : ""}
          <p class="price">${money(p.price)}</p>
          <p class="avail ${p.stock ? "yes" : "no"}">${p.stock ? "In stock" : "Out of stock"}</p>
          <p>${esc(p.about)}</p>
          ${p.stock ? `<div class="howmany"><span id="qty-label">Quantity</span><div class="qty" role="group" aria-labelledby="qty-label"><button type="button" data-step="-1" aria-label="Decrease quantity">−</button><output id="qty">1</output><button type="button" data-step="1" aria-label="Increase quantity">+</button></div></div>
          <div class="buybar">${buttons(p)}</div>` : ""}
          <p class="terms">We confirm stock, delivery charge and payment with you before we ship.</p>
          <button type="button" id="share" class="link">Share this product</button>
        </div>
      </div>
      <div class="facts">
        ${p.video?.length ? videoSection(p) : ""}
        ${list("Features", p.features)}
        <section><h2>Specifications</h2><dl>${specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></section>
        ${list("In the box", p.box)}
        ${list("You will also need", p.need)}
        ${p.video?.length ? "" : videoSection(p)}
      </div>
      ${reviewSection(p)}
      <section class="more"><h2>Other products</h2><ul class="grid">${more.map(card).join("")}</ul></section>`;
    const gallery = $(".gallery"), thumbs = $$("[data-shot]", page);
    thumbs.forEach((b, i) => b.addEventListener("click", () => gallery.scrollTo({ left: i * gallery.clientWidth })));
    gallery.addEventListener("scroll", () => { const n = Math.round(gallery.scrollLeft / gallery.clientWidth); thumbs.forEach((x, i) => x.setAttribute("aria-pressed", i === n)); }, { passive: true });
    $$("[data-step]", page).forEach(b => b.addEventListener("click", () => { const o = $("#qty"); o.textContent = Math.max(1, Math.min(99, +o.textContent + +b.dataset.step)); const l = $(".buybar [data-order]"); if (l) l.href = ask(p, +o.textContent); }));
    $$("[data-yt]", page).forEach(b => b.addEventListener("click", () => {
      b.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&playsinline=1&rel=0" title="Video of ${esc(p.name)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    }));
    $("#review")?.addEventListener("change", e => { if (e.target.name === "stars") { if ($("#rest").hidden) { $("#rest").hidden = false; move($("#rest"), [{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "none" }], 300); } $("#word").textContent = WORDS[e.target.value]; } });
    $("#review")?.addEventListener("submit", e => {
      e.preventDefault();
      const f = new FormData(e.target);
      open(wa(`Review for ${p.name}\n\nRating: ${f.get("stars")} out of 5\nName: ${f.get("name")}\nReview: ${f.get("text")}`), "_blank", "noopener");
    });
    $("#share").addEventListener("click", async () => {
      try {
        if (navigator.share) await navigator.share({ title: p.name, url: location.href });
        else { await navigator.clipboard.writeText(location.href); toast("Link copied"); }
      } catch (e) { if (e.name !== "AbortError") toast("Could not copy. Copy the link from the address bar."); }
    });
  }

  /* ---------- checkout ---------- */
  const sheet = $("#checkout"), form = $("#order"), NOTE = $("#send-note").textContent;
  let buying = null, count = 1, timer;
  function showLine() {
    const p = buying;
    $("#line").innerHTML = `<div class="thumb">${pic(p)}</div><div><b>${esc(p.name)}</b><span>${money(p.price)}</span></div>
      <div class="qty" role="group" aria-label="Quantity"><button type="button" data-q="-1" aria-label="Decrease quantity">−</button><output>${count}</output><button type="button" data-q="1" aria-label="Increase quantity">+</button></div>`;
    $("#total").textContent = money(p.price * count);
  }
  function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(timer); timer = setTimeout(() => el.classList.remove("on"), 2600); }

  document.addEventListener("click", e => {
    const buy = e.target.closest("[data-buy]"), q = e.target.closest("[data-q]");
    if (buy) {
      buying = byId(buy.dataset.buy); count = buy.closest(".buybar") ? +$("#qty").textContent : 1;
      showLine(); $("#order-text").hidden = true; if (SHOP.whatsapp) $("#send-note").textContent = NOTE;
      sheet.showModal(); sheet.scrollTop = 0;
    }
    if (q) { count = Math.max(1, Math.min(99, count + +q.dataset.q)); showLine(); $(`[data-q="${q.dataset.q}"]`).focus(); }
    if (e.target.closest("[data-close]") || e.target === sheet) sheet.close();
  });

  if (!SHOP.whatsapp) { $("#send").textContent = "Copy order"; $("#send-note").textContent = "Copies the order as text, ready to paste into a message."; }
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const f = new FormData(form), text = ["New order, RC Hub", "", `${count} x ${buying.name}: ${money(buying.price * count)}`, "", `Total: ${money(buying.price * count)} (without delivery)`, "",
      `Name: ${f.get("name")}`, `Phone: ${f.get("phone")}`, `Address: ${f.get("address")}`].join("\n");
    if (SHOP.whatsapp) { open(wa(text), "_blank", "noopener"); return; }
    try { await navigator.clipboard.writeText(text); $("#send-note").textContent = "Order copied. Paste it into a message to us."; }
    catch { $("#send-note").textContent = "Your browser blocked copying. Select the text below."; const pre = $("#order-text"); pre.textContent = text; pre.hidden = false; }
  });

  /* ---------- contact ---------- */
  const links = [SHOP.whatsapp && [`https://wa.me/${SHOP.whatsapp.replace(/\D/g, "")}`, "WhatsApp"], SHOP.phone && [`tel:${SHOP.phone.replace(/[^\d+]/g, "")}`, SHOP.phone], SHOP.facebook && [SHOP.facebook, "Facebook"]].filter(Boolean);
  $("#contact").innerHTML = links.map(([h, t]) => `<a href="${esc(h)}">${esc(t)}</a>`).join("") + (SHOP.address ? `<span>${esc(SHOP.address)}</span>` : "");

  $$("[data-fb]").forEach(l => SHOP.facebook ? l.href = SHOP.facebook : l.hidden = true);
  $$("[data-wa]").forEach(l => SHOP.whatsapp ? l.href = wa(l.dataset.wa) : l.hidden = true);
  if (page) { renderProduct(); watch(MOVING); }
})();
