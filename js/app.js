(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, m => `&#${m.charCodeAt(0)};`);
  const money = n => SHOP.currency + n.toLocaleString("en-IN");
  const byId = id => PRODUCTS.find(p => p.id === id);

  /* ---------- catalogue ---------- */
  const state = { cat: "all", q: "", sort: "featured" };
  const RUN = { indoor: "indoors", road: "road", rough: "rough ground", water: "calm water", field: "open field" };
  const url = p => `product.html?id=${encodeURIComponent(p.id)}`;
  const wa = text => `https://wa.me/${SHOP.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
  const pic = p => p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">` : ART(p.art, p.color);
  const stage = p => `<div class="stage${p.image ? " photo" : ""}" style="--len:${+p.size}">${pic(p)}</div>`;

  const list = (title, items) => items?.length ? `<section><h2>${title}</h2><ul>${items.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>` : "";
  const credit = c => c ? `<p class="credit">Photo for reference: <a href="${esc(c.source)}" target="_blank" rel="noopener">${esc(c.by)}</a>, <a href="${esc(c.licenseUrl)}" target="_blank" rel="noopener">${esc(c.license)}</a>, cropped</p>` : "";

  const card = p => `<li class="item${p.stock ? "" : " out"}">
    ${stage(p)}
    <h3><a href="${url(p)}">${esc(p.name)}</a></h3>
    <p class="meta">${esc([p.level, p.size + " mm"].filter(Boolean).join(", "))}</p>
    <div class="buy"><strong>${money(p.price)}</strong>${p.stock ? `<button class="add" data-add="${esc(p.id)}" aria-label="Add ${esc(p.name)} to cart">Add to cart</button>` : `<span class="sold">Out of stock</span>`}</div></li>`;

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
  if ($("#grid")) {
    $$("[data-cat]").forEach(b => b.addEventListener("click", () => { state.cat = b.dataset.cat; render(); }));
    $$("[data-go]").forEach(b => b.addEventListener("click", () => { Object.assign(state, { cat: b.dataset.go, q: "" }); $("#q").value = ""; render(); }));
    $("#tab-search").addEventListener("click", () => { $("#shop").scrollIntoView(); $("#q").focus({ preventScroll: true }); });
    $("#q").addEventListener("input", e => { state.q = e.target.value; render(); });
    $("#sort").addEventListener("change", e => { state.sort = e.target.value; render(); });
    $$("[data-clear]").forEach(b => b.addEventListener("click", () => { Object.assign(state, { cat: "all", q: "" }); $("#q").value = ""; render(); }));
    // Links shared before products had their own page.
    const old = location.hash.match(/^#p\/(.+)$/);
    if (old) location.replace(url({ id: decodeURIComponent(old[1]) }));
    render();
  }

  /* ---------- product page ---------- */
  const page = $("#product-page"), CATS = { cars: "Cars", air: "Drones and planes", water: "Boats", parts: "Parts" };
  function renderProduct() {
    const p = byId(new URLSearchParams(location.search).get("id"));
    if (!p) {
      page.innerHTML = `<div class="missing"><h1>Product not found</h1><p>It may have been removed, or the link is wrong.</p><a class="btn dark" href="index.html#shop">See all products</a></div>`;
      return;
    }
    document.title = `${p.name} | RC Hub`;
    $("meta[name=description]").content = p.about;
    const specs = { ...(p.level && { Level: p.level }), ...(p.runs.length && { "Best on": p.runs.map(r => RUN[r]).join(", ").replace(/^./, c => c.toUpperCase()) }), ...p.specs, "Longest side": p.size + " mm" };
    const more = [...PRODUCTS.filter(x => x.category === p.category), ...PRODUCTS.filter(x => x.category !== p.category)].filter(x => x.id !== p.id && x.stock).slice(0, 4);
    const ask = `Hello RC Hub, I have a question about ${p.name} (${money(p.price)}).`;
    page.innerHTML = `<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="index.html#shop">Shop</a><span>/</span><span>${CATS[p.category] || "Products"}</span></nav>
      <div class="detail">
        <div class="visual">${stage(p)}${credit(p.image && p.credit)}</div>
        <div class="info">
          <h1>${esc(p.name)}</h1>
          <p class="price">${money(p.price)}</p>
          <p class="avail ${p.stock ? "yes" : "no"}">${p.stock ? "In stock" : "Out of stock"}</p>
          <p>${esc(p.about)}</p>
          ${p.stock ? `<div class="buybar"><div class="qty" role="group" aria-label="Quantity"><button type="button" data-step="-1" aria-label="Decrease quantity">−</button><output id="qty">1</output><button type="button" data-step="1" aria-label="Increase quantity">+</button></div>
            <button class="btn" data-add="${esc(p.id)}">Add to cart</button></div>` : ""}
          <div class="extra">${SHOP.whatsapp ? `<a href="${esc(wa(ask))}" target="_blank" rel="noopener">Ask on WhatsApp</a>` : ""}<button type="button" id="share" class="link">Share this product</button></div>
          ${list("Highlights", p.features)}
        </div>
      </div>
      <div class="facts">
        <section><h2>Specifications</h2><dl>${Object.entries(specs).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></section>
        <div>${list("In the box", p.box)}${list("You will also need", p.need)}</div>
        ${p.image ? `<section><h2>Real size</h2><figure><div class="stage" style="--len:${+p.size}">${ART(p.art, p.color)}</div><figcaption><b>${p.size} mm on its longest side</b>Each square is 5 cm. The drawing shows size, not exact looks.</figcaption></figure></section>` : ""}
      </div>
      <section class="more"><h2>More from the shop</h2><ul class="grid">${more.map(card).join("")}</ul></section>`;
    $$("[data-step]", page).forEach(b => b.addEventListener("click", () => { const o = $("#qty"); o.textContent = Math.max(1, Math.min(99, +o.textContent + +b.dataset.step)); }));
    $("#share").addEventListener("click", async () => {
      try {
        if (navigator.share) await navigator.share({ title: p.name, url: location.href });
        else { await navigator.clipboard.writeText(location.href); toast("Link copied"); }
      } catch (e) { if (e.name !== "AbortError") toast("Could not copy. Copy the link from the address bar."); }
    });
  }

  /* ---------- cart ---------- */
  const KEY = "rchub-cart";
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { }
  for (const id in cart) if (!byId(id)?.stock || !(cart[id] > 0)) delete cart[id];
  const cd = $("#cart"), form = $("#order");
  const lines = () => Object.entries(cart).map(([id, n]) => ({ p: byId(id), n }));
  const total = () => lines().reduce((s, l) => s + l.p.price * l.n, 0);

  function saveCart() {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { }
    const n = lines().reduce((s, l) => s + l.n, 0);
    $("#cart-n").textContent = n; $$("[data-n]").forEach(b => { b.textContent = n; b.hidden = !n; }); $("#open-cart").setAttribute("aria-label", `Open cart, ${n} ${n === 1 ? "item" : "items"}`);
    $("#lines").innerHTML = lines().map(({ p, n }) => `<li><div class="thumb">${pic(p)}</div><div><b>${esc(p.name)}</b><span>${money(p.price * n)}</span></div>
      <div class="qty"><button data-q="-1" data-id="${esc(p.id)}" aria-label="One less ${esc(p.name)}">−</button><output>${n}</output><button data-q="1" data-id="${esc(p.id)}" aria-label="One more ${esc(p.name)}">+</button></div></li>`).join("");
    $("#total").textContent = money(total()); form.hidden = !n; $("#cart-empty").hidden = n > 0;
  }
  let timer;
  function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(timer); timer = setTimeout(() => el.classList.remove("on"), 2600); }

  document.addEventListener("click", e => {
    const add = e.target.closest("[data-add]"), q = e.target.closest("[data-q]");
    if (add) {
      const p = byId(add.dataset.add), main = add.closest(".buybar"), n = main ? +$("#qty").textContent : 1;
      cart[p.id] = Math.min(99, (cart[p.id] || 0) + n); saveCart();
      if (main) cd.showModal(); else toast(`${p.name} added to cart`);
    }
    if (q) {
      const { id } = q.dataset; cart[id] = Math.min(99, cart[id] + +q.dataset.q); if (cart[id] < 1) delete cart[id]; saveCart();
      ($$("[data-q]").find(b => b.dataset.id === id && b.dataset.q === q.dataset.q) || $("[data-close]", cd)).focus();
    }
    if (e.target.closest("[data-close]") || e.target.matches("dialog")) e.target.closest("dialog").close();
  });
  $("#open-cart").addEventListener("click", () => cd.showModal()); $("[data-cart]")?.addEventListener("click", () => cd.showModal());
  $("#browse").addEventListener("click", () => { cd.close(); page ? location.assign("index.html#shop") : $("#shop").scrollIntoView(); });

  if (!SHOP.whatsapp) { $("#send").textContent = "Copy order"; $("#send-note").textContent = "Copies the order as text, ready to paste into a message."; }
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const f = new FormData(form), text = ["New order, RC Hub", "", ...lines().map(({ p, n }) => `${n} x ${p.name}: ${money(p.price * n)}`), "", `Total: ${money(total())} (without delivery)`, "",
      `Name: ${f.get("name")}`, `Phone: ${f.get("phone")}`, `Address: ${f.get("address")}`].join("\n");
    if (SHOP.whatsapp) { open(wa(text), "_blank", "noopener"); return; }
    try { await navigator.clipboard.writeText(text); $("#send-note").textContent = "Order copied. Paste it into a message to us."; }
    catch { $("#send-note").textContent = "Your browser blocked copying. Select the text below."; const pre = $("#order-text"); pre.textContent = text; pre.hidden = false; }
  });

  /* ---------- contact ---------- */
  const links = [SHOP.whatsapp && [`https://wa.me/${SHOP.whatsapp.replace(/\D/g, "")}`, "WhatsApp"], SHOP.phone && [`tel:${SHOP.phone.replace(/[^\d+]/g, "")}`, SHOP.phone], SHOP.facebook && [SHOP.facebook, "Facebook"]].filter(Boolean);
  $("#contact").innerHTML = links.map(([h, t]) => `<a href="${esc(h)}">${esc(t)}</a>`).join("") + (SHOP.address ? `<span>${esc(SHOP.address)}</span>` : "");

  if (page) renderProduct();
  saveCart();
})();
