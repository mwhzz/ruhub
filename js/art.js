/* Top-down product drawings. Each spans 10..190 on its long side of a 200 box,
   so the catalogue grid can be drawn to a true 5 cm. */
const ART = (() => {
  const K = "#151a17", G = "#3a433d", S = "#aeb8b0", W = "#fff";
  const line = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const shade = (d, o = 0.18) => `<path d="${d}" fill="#000" opacity="${o}"/>`;
  const shine = (d, o = 0.35) => `<path d="${d}" fill="#fff" opacity="${o}"/>`;
  const rotors = (pts, r, blades, c) => pts.map(([x, y], i) => {
    let b = "";
    for (let k = 0; k < blades; k++)
      b += `<path d="M0 0C5 ${-r * .3} 6 ${-r * .75} 1 ${-r}C-4 ${-r * .8} -4 ${-r * .3} 0 0" transform="rotate(${k * 360 / blades + i * 37})" fill="${c}"/>`;
    return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${c}" opacity=".13"/><g class="rotor">${b}</g><circle r="6" fill="${S}"/><circle r="2.5" fill="${K}"/></g>`;
  }).join("");

  const art = {

    drone: c => line("M82 84L48 48M118 84L152 48M82 118L48 152M118 118L152 152", c, 13) + line("M82 84L48 48M118 84L152 48M82 118L48 152M118 118L152 152", "#0002", 4) +
      `<path d="M84 60h32l10 20v44l-9 20H83l-9-20V80z" fill="${c}" stroke="#0002"/>` + shade("M74 80v44l9 20h8L84 100V60zM126 80v44l-9 20h-8l7-44V60z", .1) +
      `<rect x="86" y="50" width="28" height="18" rx="7" fill="${K}"/><circle cx="100" cy="56" r="6" fill="#4b8fc9"/><circle cx="98" cy="54" r="2" fill="${W}"/>` +
      `<rect x="85" y="92" width="30" height="42" rx="4" fill="#c9d0cb"/><path d="M92 100h16" stroke="#1fae3d" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="80" r="4" fill="#1fae3d"/>` +
      rotors([[48, 48], [152, 48], [48, 152], [152, 152]], 38, 2, K),

    racer: c => line("M100 100L46 46M100 100L154 46M100 100L46 154M100 100L154 154", K, 15) + line("M88 88L54 54M112 88L146 54M88 112L54 146M112 112L146 146", G, 3) +
      `<path d="M86 52h28l6 14v68l-6 14H86l-6-14V66z" fill="${K}"/><rect x="88" y="44" width="24" height="16" rx="4" fill="${c}"/><circle cx="100" cy="50" r="6" fill="#0a0d0b"/><circle cx="98" cy="48" r="2" fill="${W}"/>` +
      `<rect x="82" y="74" width="36" height="58" rx="4" fill="#f59e0b"/><path d="M82 92h36v12H82z" fill="${K}"/>` + line("M100 132q-10 10 2 20", "#e11d48", 4) + line("M92 150l-8 22M108 150l8 22", c, 3) +
      rotors([[46, 46], [154, 46], [46, 154], [154, 154]], 35, 3, c),

    tx: c => line("M100 62V14", K, 7) + line("M100 24v-10", S, 7) + line("M66 60q0-22 14-22h40q14 0 14 22", G, 7) +
      `<path d="M38 56h124q18 0 22 18l6 74q0 26-20 26-14 0-22-18H52q-8 18-22 18-20 0-20-26l6-74q4-18 22-18z" fill="${c}"/>` + shine("M38 56h124q14 0 19 10H19q5-10 19-10z", .16) +
      [58, 142].map(x => `<circle cx="${x}" cy="102" r="25" fill="#0c100d"/><circle cx="${x}" cy="102" r="25" fill="none" stroke="${S}" stroke-width="3"/><circle cx="${x + (x < 100 ? 0 : 6)}" cy="${x < 100 ? 110 : 97}" r="9" fill="#57f04a"/><circle cx="${x + (x < 100 ? 0 : 6)}" cy="${x < 100 ? 110 : 97}" r="4" fill="#0a7a26"/>`).join("") +
      `<rect x="78" y="128" width="44" height="24" rx="3" fill="#b9f5a0"/>` + line("M83 135h20M83 142h32", "#1d5c2b", 3) + `<circle cx="100" cy="84" r="4" fill="#57f04a"/><circle cx="100" cy="100" r="4" fill="${S}"/>` + line("M34 66v-9M50 64v-9M150 64v-9M166 66v-9", S, 5),

    battery: c => line("M90 52C88 34 70 38 72 14", "#e11d48", 8) + line("M108 52C108 34 88 40 88 14", K, 8) + `<path d="M64 10h32v16H64z" fill="#ffc61a"/>` + line("M124 52q0-18 14-22", S, 5) + `<path d="M132 22h18v12h-18z" fill="${W}" stroke="#0003"/>` +
      `<rect x="56" y="48" width="88" height="142" rx="7" fill="${K}"/><rect x="56" y="68" width="88" height="100" fill="${c}"/>` + shine("M56 68h14v100H56z", .25) + shine("M56 48h14v20H56z", .1) +
      `<path d="M106 78l-26 40h17l-6 36 30-46h-18z" fill="${W}"/>` + line("M66 178h40", G, 4),

    frame: c => line("M100 100L30 30M100 100L170 30M100 100L30 170M100 100L170 170", c, 15) + line("M62 62L42 42M138 62L158 42M62 138L42 158M138 138L158 158", G, 4) +
      [[30, 30], [170, 30], [30, 170], [170, 170]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="18" fill="${c}"/><circle cx="${x}" cy="${y}" r="6" fill="${S}"/>`).join("") +
      `<rect x="74" y="34" width="52" height="132" rx="8" fill="${K}"/>` + line("M84 50h32M84 74h32M84 126h32M84 150h32", G, 7) + `<rect x="86" y="88" width="28" height="24" rx="3" fill="${G}"/>`,

    esc: c => line("M82 62V12", "#e11d48", 9) + line("M118 62V12", K, 9) + line("M78 140V188M100 140V188", K, 8) + line("M122 140V188", "#ffc61a", 8) +
      `<rect x="60" y="54" width="80" height="94" rx="7" fill="${c}"/><rect x="84" y="86" width="32" height="32" rx="3" fill="${K}"/>` + [66, 124].map(x => [66, 126].map(y => `<rect x="${x}" y="${y}" width="12" height="12" fill="${K}"/>`).join("")).join("") + line("M88 66h24M88 134h24", W, 4),

    prop: c => [0, 120, 240].map(r => `<path d="M100 100C116 74 122 40 104 12C84 30 82 70 92 100z" transform="rotate(${r} 100 100)" fill="${c}"/>`).join("") + `<circle cx="100" cy="100" r="14" fill="${c}"/><circle cx="100" cy="100" r="6" fill="${K}"/>`,

    motor: c => line("M82 128Q74 156 60 190M100 130V190M118 128Q126 156 140 190", K, 9) + line("M66 172L60 190M100 172v18M134 172l6 18", "#ffc61a", 9) +
      `<circle cx="100" cy="76" r="66" fill="${c}"/>` + Array.from({ length: 24 }, (_, i) => `<path d="M100 11v11" transform="rotate(${i * 15} 100 76)" stroke="#0004" stroke-width="5"/>`).join("") +
      `<circle cx="100" cy="76" r="50" fill="#d5dcd7"/><path d="M58 50A50 50 0 0 1 130 36L116 54A28 28 0 0 0 76 62z" fill="#fff" opacity=".7"/>` +
      [0, 60, 120, 180, 240, 300].map(a => `<circle cx="100" cy="42" r="5" fill="${K}" transform="rotate(${a} 100 76)"/>`).join("") + `<circle cx="100" cy="76" r="17" fill="${G}"/><circle cx="100" cy="76" r="8" fill="${S}"/>`,

    charger: c => line("M60 56C60 34 46 40 46 12", "#e11d48", 7) + line("M76 56C76 34 62 40 62 12", K, 7) + `<path d="M40 10h28v13H40z" fill="#ffc61a"/>` + line("M140 56q0-22 18-40", G, 7) +
      `<rect x="14" y="52" width="172" height="136" rx="12" fill="${K}"/><path d="M26 52h148q12 0 12 12v14H14V64q0-12 12-12z" fill="${c}"/><rect x="30" y="90" width="140" height="46" rx="4" fill="#b9f5a0"/>` +
      line("M40 104h52M40 120h32", "#1d5c2b", 6) + [0, 1, 2, 3, 4].map(i => `<path d="M${112 + i * 10} ${124 - i * 5}h6V126h-6z" fill="#1d5c2b"/>`).join("") +
      [44, 82, 120].map(x => `<rect x="${x - 14}" y="152" width="28" height="18" rx="5" fill="${G}"/>`).join("") + `<circle cx="158" cy="161" r="10" fill="#57f04a"/>`,
  };
  return (type, color) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200" aria-hidden="true">${(art[type] || art.drone)(color)}</svg>`;
})();
