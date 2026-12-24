(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, m => `&#${m.charCodeAt(0)};`);
  const money = n => SHOP.currency + n.toLocaleString("en-IN");
  const byId = id => PRODUCTS.find(p => p.id === id);

  /* ---------- catalogue ---------- */
  const state = { cat: "all", q: "", sort: "featured" };
  const RUN = { indoor: "indoors", field: "open field" };
  const url = p => `product.html?id=${encodeURIComponent(p.id)}`;
  const wa = text => `https://wa.me/${SHOP.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
  const pic = p => p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">` : ART(p.art, p.color);
  const stage = p => `<div class="stage${p.image ? " photo" : ""}" style="--len:${+p.size}">${pic(p)}</div>`;

  const list = (title, items) => items?.length ? `<section><h2>${title}</h2><ul>${items.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>` : "";
  const credit = c => c ? `<p class="credit">Photo for reference: <a href="${esc(c.source)}" target="_blank" rel="noopener">${esc(c.by)}</a>, <a href="${esc(c.licenseUrl)}" target="_blank" rel="noopener">${esc(c.license)}</a>, cropped</p>` : "";

  const WA = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 2.500a9.500 9.500 0 0 0-8.200 14.300L2.500 21.500l4.800-1.250A9.500 9.500 0 1 0 12 2.500zm0 1.700a7.800 7.800 0 1 1-4 14.500l-.3-.2-2.850.75.76-2.780-.2-.3A7.800 7.800 0 0 1 12 4.200z"/><path fill="currentColor" d="M8.700 7.300c-.2 0-.5.1-.75.35-.25.27-.95.93-.95 2.260 0 1.330.97 2.620 1.100 2.800.14.18 1.900 3 4.680 4.100 2.310.92 2.780.74 3.280.69.500-.05 1.620-.66 1.850-1.300.23-.64.23-1.190.16-1.300-.07-.11-.25-.18-.52-.32-.27-.14-1.620-.8-1.870-.89-.25-.09-.43-.14-.61.14-.18.27-.7.89-.86 1.070-.16.18-.32.2-.59.07-.27-.14-1.150-.43-2.200-1.360-.81-.72-1.360-1.620-1.520-1.890-.16-.27-.02-.42.12-.56.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.6-1.480-.84-2.020-.22-.5-.45-.43-.61-.44z"/></svg>`;
  const ask = (p, n = 1) => wa(`Hello RC Hub, I want to order:\n${n} x ${p.name}\nPrice: ${money(p.price * n)}\n${new URL(url(p), location.href).href}`);
  const buttons = p => p.stock
    ? `<button type="button" class="btn" data-buy="${esc(p.id)}">Buy now</button>${SHOP.whatsapp ? `<a class="btn ghost" data-order="${esc(p.id)}" href="${esc(ask(p))}" target="_blank" rel="noopener">${WA}<span>Order on WhatsApp</span></a>` : ""}`
    : `<span class="sold">Out of stock</span>`;
  const KIND = { camera: "Camera drone", fpv: "FPV drone", parts: "Part" };
  const card = p => `<li class="item${p.stock ? "" : " out"}">
    ${stage(p)}
    <h3><a href="${url(p)}">${esc(p.name)}</a></h3>
    <p class="meta">${esc([KIND[p.category], p.level].filter(Boolean).join(", "))}</p>
    <p class="price">${money(p.price)}</p>
    <div class="acts">${p.stock ? `<button type="button" class="btn" data-buy="${esc(p.id)}">Buy now</button>${SHOP.whatsapp ? `<a class="round" data-order="${esc(p.id)}" href="${esc(ask(p))}" target="_blank" rel="noopener" aria-label="Order ${esc(p.name)} on WhatsApp" title="Order on WhatsApp">${WA}</a>` : ""}` : `<span class="sold">Out of stock</span>`}</div></li>`;

  function shown() {
    const q = state.q.trim().toLowerCase();
    const list = PRODUCTS.filter(p => (state.cat === "all" || p.category === state.cat) && 
      (!q || [p.name, p.about, p.level, ...Object.values(p.specs)].join(" ").toLowerCase().includes(q)));
    if (state.sort === "low") list.sort((a, b) => a.price - b.price);
    if (state.sort === "high") list.sort((a, b) => b.price - a.price);
    return list;
  }
  function render() {
    const list = shown();
    $("#grid").innerHTML = list.map(card).join("");
    $("#empty").hidden = list.length > 0;
    $("#count").textContent = `${list.length} ${list.length === 1 ? "product" : "products"}`;
    $("#clear").hidden = !(state.q || state.cat !== "all");
    $$("[data-cat]").forEach(b => b.setAttribute("aria-pressed", b.dataset.cat === state.cat));
  }
  function slider() {
    const box = $("#slides"), dots = $("#dots"), items = HERO.map(s => ({ ...s, p: byId(s.id) })).filter(s => s.p);
    box.innerHTML = items.map((s, i) => `<article class="slide"><img src="${esc(s.image)}" alt="${esc(s.p.name)}"${i ? ' loading="lazy"' : ' fetchpriority="high"'}>
      <div class="slide-text"><p class="big">${esc(s.p.name)}</p><p class="line">${esc(s.line)}</p><p class="price">${money(s.p.price)}</p>
      <div class="actions">${s.p.stock ? `<button type="button" class="btn" data-buy="${esc(s.id)}">Buy now</button>` : ""}<a class="btn quiet" href="${url(s.p)}">See details</a></div></div></article>`).join("");
    dots.innerHTML = items.map((s, i) => `<button type="button" aria-label="Show ${esc(s.p.name)}"${i ? "" : ' aria-current="true"'}><i></i></button>`).join("");
    const at = () => Math.round(box.scrollLeft / box.clientWidth), go = i => box.scrollTo({ left: i * box.clientWidth, behavior: "smooth" });
    box.addEventListener("scroll", () => $$("button", dots).forEach((b, i) => i === at() ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")), { passive: true });
    $$("button", dots).forEach((b, i) => b.addEventListener("click", () => go(i)));
    // Moves by itself until the visitor touches it, and never when motion is reduced.
    if (items.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => { if (!document.hidden && !$("dialog[open]") && scrollY < box.clientHeight / 2) go((at() + 1) % items.length); }, 5000);
    for (const e of ["pointerdown", "wheel", "keydown", "focusin", "click"]) $("#top").addEventListener(e, () => clearInterval(t), { passive: true });
  }
  if ($("#grid")) {
    $$("[data-cat]").forEach(b => b.addEventListener("click", () => { state.cat = b.dataset.cat; render(); }));
    $$("[data-go]").forEach(b => b.addEventListener("click", () => { Object.assign(state, { cat: b.dataset.go, q: "" }); $("#q").value = ""; render(); }));
    $("#tab-search").addEventListener("click", () => { $("#shop").scrollIntoView(); $("#q").focus({ preventScroll: true }); });
    $("#q").addEventListener("input", e => { state.q = e.target.value; render(); });
    $("#sort").addEventListener("change", e => { state.sort = e.target.value; render(); });
    $$("[data-clear]").forEach(b => b.addEventListener("click", () => { Object.assign(state, { cat: "all", q: "" }); $("#q").value = ""; render(); }));
    $$("[data-count]").forEach(s => { const n = PRODUCTS.filter(p => p.category === s.dataset.count).length; s.textContent = `${n} ${n === 1 ? "product" : "products"}`; });
    $("#build").innerHTML = BUILD.map(byId).filter(Boolean).map(card).join("");
    slider();
    // Links shared before products had their own page.
    const old = location.hash.match(/^#p\/(.+)$/);
    if (old) location.replace(url({ id: decodeURIComponent(old[1]) }));
    render();
  }

  /* ---------- product page ---------- */
  const page = $("#product-page"), CATS = { camera: "Camera drones", fpv: "FPV drones", parts: "Parts" };
  function renderProduct() {
    const p = byId(new URLSearchParams(location.search).get("id"));
    if (!p) {
      page.innerHTML = `<div class="missing"><h1>Product not found</h1><p>It may have been removed, or the link is wrong.</p><a class="btn dark" href="index.html#shop">See all products</a></div>`;
      return;
    }
    document.title = `${p.name} | RC Hub`;
    $("meta[name=description]").content = p.about;
    const specs = { ...(p.level && { Level: p.level }), ...(p.fly.length && { "Where to fly": p.fly.map(r => RUN[r]).join(", ").replace(/^./, c => c.toUpperCase()) }), ...p.specs, "Longest side": p.size + " mm" };
    const more = [...PRODUCTS.filter(x => x.category === p.category), ...PRODUCTS.filter(x => x.category !== p.category)].filter(x => x.id !== p.id && x.stock).slice(0, 4);
    page.innerHTML = `<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="index.html#shop">Shop</a><span>/</span><span>${CATS[p.category] || "Products"}</span></nav>
      <div class="detail">
        <div class="visual">${stage(p)}${credit(p.image && p.credit)}</div>
        <div class="info">
          <h1>${esc(p.name)}</h1>
          <p class="price">${money(p.price)}</p>
          <p class="avail ${p.stock ? "yes" : "no"}">${p.stock ? "In stock" : "Out of stock"}</p>
          <p>${esc(p.about)}</p>
          ${p.stock ? `<div class="howmany"><span id="qty-label">Quantity</span><div class="qty" role="group" aria-labelledby="qty-label"><button type="button" data-step="-1" aria-label="Decrease quantity">−</button><output id="qty">1</output><button type="button" data-step="1" aria-label="Increase quantity">+</button></div></div>
          <div class="buybar">${buttons(p)}</div>` : ""}
          <button type="button" id="share" class="link">Share this product</button>
          ${list("Highlights", p.features)}
        </div>
      </div>
      <div class="facts">
        <section><h2>Specifications</h2><dl>${Object.entries(specs).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></section>
        <div>${list("In the box", p.box)}${list("You will also need", p.need)}</div>
        ${p.image ? `<section><h2>Real size</h2><figure><div class="stage" style="--len:${+p.size}">${ART(p.art, p.color)}</div><figcaption><b>${p.size} mm on its longest side</b>Each square is 5 cm. The drawing shows size, not exact looks.</figcaption></figure></section>` : ""}
      </div>
      <section class="more"><h2>More from the shop</h2><ul class="grid">${more.map(card).join("")}</ul></section>`;
    $$("[data-step]", page).forEach(b => b.addEventListener("click", () => { const o = $("#qty"); o.textContent = Math.max(1, Math.min(99, +o.textContent + +b.dataset.step)); const l = $(".buybar [data-order]"); if (l) l.href = ask(p, +o.textContent); }));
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
  if (page) renderProduct();
})();
