/* Top-down product drawings. Each spans 10..190 on its long side of a 200 box,
   so the catalogue grid can be drawn to a true 5 cm. */
const ART = (() => {
  const K = "#151a17", G = "#3a433d", S = "#aeb8b0", W = "#fff";
  const wheel = (x, y, w, h) => {
    let t = "";
    for (let i = y + 6; i < y + h - 3; i += 7) t += `M${x + 2} ${i}l${w / 2 - 2} 3l${w / 2 - 2}-3`;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${K}"/><path d="${t}" stroke="#4a544d" stroke-width="2" fill="none"/>`;
  };
  const wheels = (fx, fy, fw, fh, rx, ry, rw, rh) =>
    wheel(fx, fy, fw, fh) + wheel(200 - fx - fw, fy, fw, fh) + wheel(rx, ry, rw, rh) + wheel(200 - rx - rw, ry, rw, rh);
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
    buggy: c => line("M50 58L88 50M50 66L86 78M150 58L112 50M150 66L114 78M50 152L84 138M50 162L86 158M150 152L116 138M150 162L114 158", G, 5) +
      line("M62 60L84 64M138 60L116 64M60 156L84 148M140 156L116 148", "#ffd23f", 5) +
      wheels(24, 38, 28, 44, 16, 130, 36, 48) +
      `<path d="M82 12h36l5 9H77z" fill="${K}"/><path d="M87 18h26l5 30 4 28q18 8 18 32v26q0 14-11 22l-5 20H76l-5-20q-11-8-11-22v-26q0-24 18-32l4-28z" fill="${c}"/>` +
      shade("M60 108v26q0 14 11 22l5 20h10l-8-40V84q-18 6-18 24zM140 108v26q0 14-11 22l-5 20h-10l8-40V84q18 6 18 24z") +
      shine("M96 18h8l3 52H93z", .85) + `<path d="M83 84q17-9 34 0l5 24q-22-8-44 0z" fill="${K}"/>` + shine("M88 86q8-4 14-3l-8 18q-6 0-11 2z", .22) +
      `<path d="M86 120h28v30H86z" fill="${K}"/>` + line("M90 127h20M90 135h20M90 143h20", G, 3) +
      `<rect x="44" y="170" width="112" height="20" rx="4" fill="${K}"/><rect x="50" y="173" width="100" height="7" rx="2" fill="${c}"/>`,

    truck: c => wheels(18, 26, 36, 52, 18, 126, 36, 52) +
      `<rect x="54" y="10" width="92" height="11" rx="4" fill="${K}"/><rect x="58" y="179" width="84" height="11" rx="4" fill="${K}"/>` +
      `<path d="M60 22h80l6 12v138l-6 8H60l-6-8V34z" fill="${c}"/>` + shade("M54 34v138l6 8h6V26zM146 34v138l-6 8h-6V26z") +
      line("M80 28v34M120 28v34", "#00000040", 3) + `<circle cx="66" cy="26" r="5" fill="#fff6c9"/><circle cx="134" cy="26" r="5" fill="#fff6c9"/>` +
      `<path d="M62 72q38-10 76 0l-6 16H68z" fill="${K}"/>` + shine("M70 73q14-4 24-4l-8 17H72z", .22) +
      `<rect x="68" y="90" width="64" height="40" rx="3" fill="${c}"/>` + shine("M68 90h64v40H68z", .16) +
      line("M72 96h56M72 105h56M72 114h56M72 123h56M76 92v36M124 92v36", K, 3) +
      `<rect x="66" y="136" width="68" height="40" rx="3" fill="${K}"/><circle cx="100" cy="156" r="17" fill="#2a312c" stroke="#4a544d" stroke-width="4" stroke-dasharray="5 3"/><circle cx="100" cy="156" r="8" fill="${S}"/>`,

    drift: c => wheels(46, 34, 16, 34, 46, 134, 16, 34) +
      `<path d="M70 12q30-6 60 0 16 4 20 22l2 34-4 32 4 34-2 36q-2 14-14 16-36 6-72 0-12-2-14-16l-2-36 4-34-4-32 2-34q4-18 20-22z" fill="${c}" stroke="#0002"/>` +
      `<path d="M84 9h12v178H84zM104 9h12v178h-12z" fill="#1fae3d"/>` + shade("M50 34l-2 34 4 32-4 34 2 36q2 14 14 16l-4-86zM150 34l2 34-4 32 4 34-2 36q-2 14-14 16l4-86z", .12) +
      `<path d="M62 76q38-16 76 0l-7 20q-31-9-62 0z" fill="${K}"/><path d="M69 136q31 8 62 0l6 18q-37 9-74 0z" fill="${K}"/><path d="M60 84l7 18v30l-6 14zM140 84l-7 18v30l6 14z" fill="${K}"/>` + shine("M72 76q14-5 24-5l-9 18-15 2z", .2) +
      `<path d="M56 24l12-8 4 6-14 12zM144 24l-12-8-4 6 14 12z" fill="#fff6c9" stroke="#0003"/><rect x="50" y="176" width="100" height="13" rx="4" fill="${K}"/><path d="M56 170h16v5H56zM128 170h16v5h-16z" fill="#e11d48"/>`,

    drone: c => line("M82 84L48 48M118 84L152 48M82 118L48 152M118 118L152 152", c, 13) + line("M82 84L48 48M118 84L152 48M82 118L48 152M118 118L152 152", "#0002", 4) +
      `<path d="M84 60h32l10 20v44l-9 20H83l-9-20V80z" fill="${c}" stroke="#0002"/>` + shade("M74 80v44l9 20h8L84 100V60zM126 80v44l-9 20h-8l7-44V60z", .1) +
      `<rect x="86" y="50" width="28" height="18" rx="7" fill="${K}"/><circle cx="100" cy="56" r="6" fill="#4b8fc9"/><circle cx="98" cy="54" r="2" fill="${W}"/>` +
      `<rect x="85" y="92" width="30" height="42" rx="4" fill="#c9d0cb"/><path d="M92 100h16" stroke="#1fae3d" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="80" r="4" fill="#1fae3d"/>` +
      rotors([[48, 48], [152, 48], [48, 152], [152, 152]], 38, 2, K),

    racer: c => line("M100 100L46 46M100 100L154 46M100 100L46 154M100 100L154 154", K, 15) + line("M88 88L54 54M112 88L146 54M88 112L54 146M112 112L146 146", G, 3) +
      `<path d="M86 52h28l6 14v68l-6 14H86l-6-14V66z" fill="${K}"/><rect x="88" y="44" width="24" height="16" rx="4" fill="${c}"/><circle cx="100" cy="50" r="6" fill="#0a0d0b"/><circle cx="98" cy="48" r="2" fill="${W}"/>` +
      `<rect x="82" y="74" width="36" height="58" rx="4" fill="#f59e0b"/><path d="M82 92h36v12H82z" fill="${K}"/>` + line("M100 132q-10 10 2 20", "#e11d48", 4) + line("M92 150l-8 22M108 150l8 22", c, 3) +
      rotors([[46, 46], [154, 46], [46, 154], [154, 154]], 35, 3, c),

    plane: c => `<path d="M100 38q9 4 9 24l-3 92h-12l-3-92q0-20 9-24z" fill="#f7f8f6" stroke="#0002"/>` +
      `<path d="M66 148h68q6 0 6 7v7H60v-7q0-7 6-7z" fill="${c}"/>` + line("M64 156h72", "#0003", 1.5) + `<path d="M98 138h4v30h-4z" fill="${K}"/>` +
      `<path d="M22 70h156q12 0 12 14v8q0 8-10 8H20q-10 0-10-8v-8q0-14 12-14z" fill="${c}"/>` + shine("M22 70h156q8 0 11 7H11q3-7 11-7z", .4) + line("M26 92h58M116 92h58", "#0004", 1.5) +
      `<path d="M30 70h14v30H30zM156 70h14v30h-14z" fill="${K}"/><path d="M92 70h16v30H92z" fill="#0002"/>` +
      `<path d="M94 50h12l2 16H92z" fill="${K}"/><path d="M66 36q17-4 34 0 17 4 34 0-17 8-34 4-17-4-34-4z" fill="${K}"/><circle cx="100" cy="38" r="5" fill="#e11d48"/>`,

    boat: c => `<path d="M100 10q34 44 34 98v62q0 8-8 8H74q-8 0-8-8v-62q0-54 34-98z" fill="#f7f8f6" stroke="#0002"/>` +
      `<path d="M100 22q25 40 25 88v58H75v-58q0-48 25-88z" fill="${c}"/>` + shine("M100 22q8 14 13 30v116h-10V30zM97 28v140h-6V44z", .85) +
      `<path d="M82 92q18-14 36 0l3 26H79z" fill="${K}"/>` + shine("M86 92q7-5 13-5l-7 24h-9z", .22) +
      `<rect x="80" y="122" width="40" height="38" rx="5" fill="${K}"/>` + line("M86 131h28M86 141h28M86 151h28", G, 4) +
      `<path d="M78 176h8v10h-8zM114 176h8v10h-8z" fill="${G}"/><path d="M96 176h8v14h-8z" fill="${S}"/>`,

    tx: c => line("M100 62V14", K, 7) + line("M100 24v-10", S, 7) + line("M66 60q0-22 14-22h40q14 0 14 22", G, 7) +
      `<path d="M38 56h124q18 0 22 18l6 74q0 26-20 26-14 0-22-18H52q-8 18-22 18-20 0-20-26l6-74q4-18 22-18z" fill="${c}"/>` + shine("M38 56h124q14 0 19 10H19q5-10 19-10z", .16) +
      [58, 142].map(x => `<circle cx="${x}" cy="102" r="25" fill="#0c100d"/><circle cx="${x}" cy="102" r="25" fill="none" stroke="${S}" stroke-width="3"/><circle cx="${x + (x < 100 ? 0 : 6)}" cy="${x < 100 ? 110 : 97}" r="9" fill="#57f04a"/><circle cx="${x + (x < 100 ? 0 : 6)}" cy="${x < 100 ? 110 : 97}" r="4" fill="#0a7a26"/>`).join("") +
      `<rect x="78" y="128" width="44" height="24" rx="3" fill="#b9f5a0"/>` + line("M83 135h20M83 142h32", "#1d5c2b", 3) + `<circle cx="100" cy="84" r="4" fill="#57f04a"/><circle cx="100" cy="100" r="4" fill="${S}"/>` + line("M34 66v-9M50 64v-9M150 64v-9M166 66v-9", S, 5),

    battery: c => line("M90 52C88 34 70 38 72 14", "#e11d48", 8) + line("M108 52C108 34 88 40 88 14", K, 8) + `<path d="M64 10h32v16H64z" fill="#ffc61a"/>` + line("M124 52q0-18 14-22", S, 5) + `<path d="M132 22h18v12h-18z" fill="${W}" stroke="#0003"/>` +
      `<rect x="56" y="48" width="88" height="142" rx="7" fill="${K}"/><rect x="56" y="68" width="88" height="100" fill="${c}"/>` + shine("M56 68h14v100H56z", .25) + shine("M56 48h14v20H56z", .1) +
      `<path d="M106 78l-26 40h17l-6 36 30-46h-18z" fill="${W}"/>` + line("M66 178h40", G, 4),

    motor: c => line("M82 128Q74 156 60 190M100 130V190M118 128Q126 156 140 190", K, 9) + line("M66 172L60 190M100 172v18M134 172l6 18", "#ffc61a", 9) +
      `<circle cx="100" cy="76" r="66" fill="${c}"/>` + Array.from({ length: 24 }, (_, i) => `<path d="M100 11v11" transform="rotate(${i * 15} 100 76)" stroke="#0004" stroke-width="5"/>`).join("") +
      `<circle cx="100" cy="76" r="50" fill="#d5dcd7"/><path d="M58 50A50 50 0 0 1 130 36L116 54A28 28 0 0 0 76 62z" fill="#fff" opacity=".7"/>` +
      [0, 60, 120, 180, 240, 300].map(a => `<circle cx="100" cy="42" r="5" fill="${K}" transform="rotate(${a} 100 76)"/>`).join("") + `<circle cx="100" cy="76" r="17" fill="${G}"/><circle cx="100" cy="76" r="8" fill="${S}"/>`,

    tyres: c => [[54, 54], [146, 54], [54, 146], [146, 146]].map(([x, y], i) =>
      `<g transform="translate(${x} ${y}) rotate(${i * 13})"><circle r="38" fill="${K}"/><circle r="40" fill="none" stroke="${K}" stroke-width="8" stroke-dasharray="8 4.6"/><circle r="31" fill="none" stroke="#39423c" stroke-width="2"/><circle r="24" fill="${c}"/>` +
      [0, 72, 144, 216, 288].map(a => `<path d="M-5-20h10L3-9h-6z" transform="rotate(${a})" fill="${K}"/>`).join("") + `<circle r="7" fill="${S}"/><circle r="3" fill="${K}"/></g>`).join(""),

    charger: c => line("M60 56C60 34 46 40 46 12", "#e11d48", 7) + line("M76 56C76 34 62 40 62 12", K, 7) + `<path d="M40 10h28v13H40z" fill="#ffc61a"/>` + line("M140 56q0-22 18-40", G, 7) +
      `<rect x="14" y="52" width="172" height="136" rx="12" fill="${K}"/><path d="M26 52h148q12 0 12 12v14H14V64q0-12 12-12z" fill="${c}"/><rect x="30" y="90" width="140" height="46" rx="4" fill="#b9f5a0"/>` +
      line("M40 104h52M40 120h32", "#1d5c2b", 6) + [0, 1, 2, 3, 4].map(i => `<path d="M${112 + i * 10} ${124 - i * 5}h6V126h-6z" fill="#1d5c2b"/>`).join("") +
      [44, 82, 120].map(x => `<rect x="${x - 14}" y="152" width="28" height="18" rx="5" fill="${G}"/>`).join("") + `<circle cx="158" cy="161" r="10" fill="#57f04a"/>`,
  };
  return (type, color) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200" aria-hidden="true">${(art[type] || art.buggy)(color)}</svg>`;
})();
