(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, m => `&#${m.charCodeAt(0)};`);
  const money = n => SHOP.currency + n.toLocaleString("en-IN");
  const byId = id => PRODUCTS.find(p => p.id === id);

  /* ---------- catalogue ---------- */
  const state = { cat: "all", q: "", sort: "featured" };
  const RUN = { indoor: "indoors", road: "road", rough: "rough ground", water: "calm water", field: "open field" };
  const pic = p => p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">` : ART(p.art, p.color);
  const stage = p => `<div class="stage${p.image ? " photo" : ""}" style="--len:${+p.size}">${pic(p)}</div>`;

  const list = (title, items) => items?.length ? `<section><h3>${title}</h3><ul>${items.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>` : "";
  const credit = c => c ? `<p class="credit">Photo for reference: <a href="${esc(c.source)}" target="_blank" rel="noopener">${esc(c.by)}</a>, <a href="${esc(c.licenseUrl)}" target="_blank" rel="noopener">${esc(c.license)}</a>, cropped</p>` : "";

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
    $("#grid").innerHTML = list.map(p => `<li class="item${p.stock ? "" : " out"}">
      ${stage(p)}
      <h3><a href="#p/${esc(p.id)}">${esc(p.name)}</a></h3>
      <p class="meta">${esc([p.level, p.size + " mm"].filter(Boolean).join(", "))}</p>
      <div class="buy"><strong>${money(p.price)}</strong>${p.stock ? `<button class="add" data-add="${esc(p.id)}" aria-label="Add ${esc(p.name)} to cart">Add to cart</button>` : `<span class="sold">Out of stock</span>`}</div></li>`).join("");
    $("#empty").hidden = list.length > 0;
    $("#count").textContent = `${list.length} ${list.length === 1 ? "product" : "products"}`;
    $("#clear").hidden = !(state.q || state.cat !== "all");
    $$("[data-cat]").forEach(b => b.setAttribute("aria-pressed", b.dataset.cat === state.cat));
  }
  $$("[data-cat]").forEach(b => b.addEventListener("click", () => { state.cat = b.dataset.cat; render(); }));
  $$("[data-go]").forEach(b => b.addEventListener("click", () => { Object.assign(state, { cat: b.dataset.go, q: "" }); $("#q").value = ""; render(); }));
  $("#tab-search").addEventListener("click", () => { $("#shop").scrollIntoView(); $("#q").focus({ preventScroll: true }); });
  $("#q").addEventListener("input", e => { state.q = e.target.value; render(); });
  $("#sort").addEventListener("change", e => { state.sort = e.target.value; render(); });
  $$("[data-clear]").forEach(b => b.addEventListener("click", () => { Object.assign(state, { cat: "all", q: "" }); $("#q").value = ""; render(); }));

  /* ---------- product ---------- */
  const pd = $("#product");
  function route() {
    const m = location.hash.match(/^#p\/(.+)$/), p = m && byId(decodeURIComponent(m[1]));
    if (!p) { if (pd.open) pd.close(); return; }
    $("#product-body").innerHTML = `<div class="visual">${stage(p)}${credit(p.image && p.credit)}
      ${p.image ? `<figure><div class="stage" style="--len:${+p.size}">${ART(p.art, p.color)}</div><figcaption><b>${p.size} mm on its longest side</b>Each square is 5 cm. The drawing shows size, not exact looks.</figcaption></figure>` : ""}</div><div class="info"><h2 id="product-name">${esc(p.name)}</h2><p>${esc(p.about)}</p>
      <div class="buy"><strong>${money(p.price)}</strong>${p.stock ? `<button class="btn" data-add="${esc(p.id)}">Add to cart</button>` : `<span class="sold">Out of stock</span>`}</div>
      ${list("Highlights", p.features)}<h3>Specifications</h3><dl>${Object.entries({ ...(p.level && { Level: p.level }), ...(p.runs.length && { "Best on": p.runs.map(r => RUN[r]).join(", ") }), ...p.specs, "Longest side": p.size + " mm" }).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>${list("In the box", p.box)}${list("You will also need", p.need)}</div>`;
    if (!pd.open) pd.showModal(); pd.scrollTop = 0;
  }
  pd.addEventListener("close", () => { if (location.hash.startsWith("#p/")) history.replaceState(null, "", location.pathname + location.search); });
  addEventListener("hashchange", route);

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
    $("#cart-n").textContent = n; $("[data-n]").textContent = n; $("[data-n]").hidden = !n; $("#open-cart").setAttribute("aria-label", `Open cart, ${n} ${n === 1 ? "item" : "items"}`);
    $("#lines").innerHTML = lines().map(({ p, n }) => `<li><div class="thumb">${pic(p)}</div><div><b>${esc(p.name)}</b><span>${money(p.price * n)}</span></div>
      <div class="qty"><button data-q="-1" data-id="${esc(p.id)}" aria-label="One less ${esc(p.name)}">−</button><output>${n}</output><button data-q="1" data-id="${esc(p.id)}" aria-label="One more ${esc(p.name)}">+</button></div></li>`).join("");
    $("#total").textContent = money(total()); form.hidden = !n; $("#cart-empty").hidden = n > 0;
  }
  let timer;
  function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(timer); timer = setTimeout(() => el.classList.remove("on"), 2600); }

  document.addEventListener("click", e => {
    const add = e.target.closest("[data-add]"), q = e.target.closest("[data-q]");
    if (add) {
      const p = byId(add.dataset.add); cart[p.id] = Math.min(99, (cart[p.id] || 0) + 1); saveCart();
      if (pd.open) { pd.close(); cd.showModal(); } else toast(`${p.name} added to cart`);
    }
    if (q) {
      const { id } = q.dataset; cart[id] = Math.min(99, cart[id] + +q.dataset.q); if (cart[id] < 1) delete cart[id]; saveCart();
      ($$("[data-q]").find(b => b.dataset.id === id && b.dataset.q === q.dataset.q) || $("[data-close]", cd)).focus();
    }
    if (e.target.closest("[data-close]") || e.target.matches("dialog")) e.target.closest("dialog").close();
  });
  $("#open-cart").addEventListener("click", () => cd.showModal()); $("[data-cart]").addEventListener("click", () => cd.showModal());
  $("#browse").addEventListener("click", () => { cd.close(); $("#shop").scrollIntoView(); });

  if (!SHOP.whatsapp) { $("#send").textContent = "Copy order"; $("#send-note").textContent = "Copies the order as text, ready to paste into a message."; }
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const f = new FormData(form), text = ["New order, RC Hub", "", ...lines().map(({ p, n }) => `${n} x ${p.name}: ${money(p.price * n)}`), "", `Total: ${money(total())} (without delivery)`, "",
      `Name: ${f.get("name")}`, `Phone: ${f.get("phone")}`, `Address: ${f.get("address")}`].join("\n");
    if (SHOP.whatsapp) { open(`https://wa.me/${SHOP.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`, "_blank", "noopener"); return; }
    try { await navigator.clipboard.writeText(text); $("#send-note").textContent = "Order copied. Paste it into a message to us."; }
    catch { $("#send-note").textContent = "Your browser blocked copying. Select the text below."; const pre = $("#order-text"); pre.textContent = text; pre.hidden = false; }
  });

  /* ---------- contact ---------- */
  const links = [SHOP.whatsapp && [`https://wa.me/${SHOP.whatsapp.replace(/\D/g, "")}`, "WhatsApp"], SHOP.phone && [`tel:${SHOP.phone.replace(/[^\d+]/g, "")}`, SHOP.phone], SHOP.facebook && [SHOP.facebook, "Facebook"]].filter(Boolean);
  $("#contact").innerHTML = links.map(([h, t]) => `<a href="${esc(h)}">${esc(t)}</a>`).join("") + (SHOP.address ? `<span>${esc(SHOP.address)}</span>` : "");

  render(); saveCart(); route();
})();
