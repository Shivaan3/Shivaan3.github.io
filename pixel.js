/*
  Pixel sprites. Each sprite is a list of rows; each character is one pixel.
  "." = transparent. Other characters map to colors in PALETTE.
  Characters listed in a part's `classMap` get wrapped in a <g class="..."> so CSS can animate them.
*/
(function () {
  const PALETTE = {
    k: "#0b0d1f", // outline
    m: "#8b93b8", // metal
    n: "#5b6699", // dark metal
    s: "#0e1a2f", // screen
    E: "#3ee8ff", // eyes
    M: "#3ee8ff", // mouth
    A: "#ff5d8f", // antenna light
    b: "#4c5a9c", // body
    Y: "#ffd23f", // yellow
    G: "#4ade80", // green
    g: "#22a55a", // dark green
    c: "#3ee8ff", // cyan core
    C: "#3ee8ff",
    P: "#ff5d8f", // pink
    R: "#ff5d8f",
    W: "#e6ecff", // white-ish
    B: "#8b5a2b", // brown
    d: "#8b5a2b", // dirt
    D: "#6b4220", // dark dirt
    O: "#ff8c2a", // orange
    V: "#0f7a3f", // deep emerald
    L: "#b8ffd6", // emerald highlight
  };

  // Main robot, built from parts so arms/eyes can animate independently.
  const ROBOT = {
    w: 16,
    h: 24,
    parts: [
      {
        name: "head",
        x: 0,
        y: 0,
        classMap: { E: "eyes", A: "antenna", M: "mouth" },
        rows: [
          ".......AA.......",
          ".......kk.......",
          "..kkkkkkkkkkkk..",
          ".kmmmmmmmmmmmmk.",
          ".kmssssssssssmk.",
          ".kmsEEssssEEsmk.",
          ".kmsEEssssEEsmk.",
          ".kmssssssssssmk.",
          ".kmsssMMMMsssmk.",
          ".kmssssssssssmk.",
          ".kmmmmmmmmmmmmk.",
          "..kkkkkkkkkkkk..",
        ],
      },
      {
        name: "body",
        x: 2,
        y: 12,
        classMap: { Y: "led-y", G: "led-g", c: "core" },
        rows: [
          "....kkkk....",
          "kkkkkkkkkkkk",
          "kbbbbbbbbbbk",
          "kbYbbbbbbGbk",
          "kbbbbbbbbbbk",
          "kbbccccccbbk",
          "kbbccccccbbk",
          "kbbbbbbbbbbk",
          "kkkkkkkkkkkk",
          "..kn....nk..",
          "..kn....nk..",
          ".kkkk..kkkk.",
        ],
      },
      { name: "arm-l", x: 0, y: 13, rows: ["kk", "km", "km", "km", "kk", "YY"] },
      { name: "arm-r", x: 14, y: 13, rows: ["kk", "mk", "mk", "mk", "kk", "YY"] },
    ],
  };

  const ICONS = {
    robot: [
      ".....AA.....",
      ".....kk.....",
      ".kkkkkkkkkk.",
      ".kmmmmmmmmk.",
      ".kmssssssmk.",
      ".kmsEssEsmk.",
      ".kmssssssmk.",
      ".kmsMMMMsmk.",
      ".kmmmmmmmmk.",
      ".kkkkkkkkkk.",
      "..kbbbbbbk..",
      "..kkkkkkkk..",
    ],
    pc: [
      "..kkkkkkkk..",
      "..kmmmmmmk..",
      "..kmCmmmmk..",
      "..kmmmmmmk..",
      "..kmRRRRmk..",
      "..kmmmmmmk..",
      "..kmkkkkmk..",
      "..kmkGGkmk..",
      "..kmkkkkmk..",
      "..kmmmmmmk..",
      "..kkkkkkkk..",
      "...k....k...",
    ],
    sword: [
      "..........kW",
      ".........kWk",
      "........kWk.",
      ".......kWk..",
      "......kWk...",
      ".....kWk....",
      "..Y.kWk.....",
      "...YWk......",
      "...kYY......",
      "..kBk.Y.....",
      ".kBk........",
      ".kk.........",
    ],
    emerald: [
      "............",
      "...kkkkkk...",
      "..kLLGGGgk..",
      ".kLGGGGGggk.",
      "kVVVVVVVVVVk",
      "kGLGGGGGgVVk",
      ".kGGGGGgVVk.",
      "..kGGGgVVk..",
      "...kGgVVk...",
      "....kgVk....",
      ".....kk.....",
      "............",
    ],
    block: [
      "kkkkkkkkkkkk",
      "kGGgGGGgGGGk",
      "kGgGGGgGGgGk",
      "kdGdGdGGdGdk",
      "kdddDddddDdk",
      "kddDdddDdddk",
      "kdddddDdddDk",
      "kDdddDdddddk",
      "kddddddDdddk",
      "kdDdddddddDk",
      "kdddDdddDddk",
      "kkkkkkkkkkkk",
    ],
    climb: [
      "............",
      ".....kk.....",
      "....kmmk....",
      "....kmPmk...",
      "...kmmmmk...",
      "...kmYmmmk..",
      "..kmmmmmmk..",
      "..kmmmmGmmk.",
      ".kmPmmmmmmk.",
      ".kmmmmYmmmmk",
      "kmmmmmmmmmmk",
      "kkkkkkkkkkkk",
    ],
    ball: [
      "....kkkk....",
      "..kkOOkOkk..",
      ".kOOOOkOOOk.",
      ".kOOOOkOOOk.",
      "kOOOOOkOOOOk",
      "kkkkkkkkkkkk",
      "kOOOOOkOOOOk",
      "kOOOOOkOOOOk",
      ".kOOOOkOOOk.",
      ".kOOOOkOOOk.",
      "..kkOOkOkk..",
      "....kkkk....",
    ],
    tv: [
      "..k......k..",
      "...k....k...",
      "kkkkkkkkkkkk",
      "kssssssssssk",
      "ksssPssssssk",
      "ksssPPsssssk",
      "ksssPPPssssk",
      "ksssPPsssssk",
      "ksssPssssssk",
      "kssssssssssk",
      "kkkkkkkkkkkk",
      ".kk......kk.",
    ],
    band: [
      "...kkkkkk...",
      "...knnnnk...",
      "...knnnnk...",
      "..kkkkkkkk..",
      ".kmmmmmmmmk.",
      ".kmssssssmk.",
      ".kmsGsGssmk.",
      ".kmssssssmk.",
      ".kmmmmmmmmk.",
      "..kkkkkkkk..",
      "...knnnnk...",
      "...kkkkkk...",
    ],
    chart: [
      "k...........",
      "k.........G.",
      "k.....G..GGG",
      "k.....G..GGG",
      "k....GGG.GGG",
      "k.P..GGG.GGG",
      "kPPP.GGG..G.",
      "kPPP..G.....",
      "kPPP........",
      "k.P.........",
      "k...........",
      "kkkkkkkkkkkk",
    ],
    cap: [
      "............",
      "............",
      ".....kk.....",
      "...kknnkk...",
      ".kknnnnnnkk.",
      "knnnnnnnnnnk",
      ".kknnnnnnkY.",
      "..knkkkknkY.",
      "..knnnnnnkY.",
      "..knnnnnnkYY",
      "...kkkkkk.YY",
      "............",
    ],
    crown: [
      "............",
      "............",
      ".k...kk...k.",
      "kYk.kYYk.kYk",
      "kYYkYYYYkYYk",
      "kYYYYYYYYYYk",
      "kYYPYYYYPYYk",
      "kYYYYYYYYYYk",
      "kkkkkkkkkkkk",
      "knnnnnnnnnnk",
      "kkkkkkkkkkkk",
      "............",
    ],
    trophy: [
      "kkkkkkkkkkkk",
      "kYYYYYYYYYYk",
      "kYkYYYYYYkYk",
      "kYkYYWYYYkYk",
      ".kkYYWYYYkk.",
      "...kYYYYk...",
      "....kYYk....",
      ".....kk.....",
      ".....kk.....",
      "...kkkkkk...",
      "...knnnnk...",
      "...kkkkkk...",
    ],
  };

  // Pixel portrait of Shivaan (own palette so it doesn't clash with robot colors).
  const AVATAR_PALETTE = {
    H: "#1b1416", // hair
    h: "#46332f", // hair highlight (curls)
    S: "#c48a66", // skin
    s: "#9a674b", // skin shadow / stubble
    k: "#15141c", // outline
    g: "#34323f", // glasses frame (thin, soft black)
    L: "#ffffff", // lens glint
    e: "#1b1416", // eyes
    T: "#ffffff", // teeth
    m: "#7a3b32", // mouth corners
    W: "#eef1f6", // polo
    w: "#b7bfd0", // polo shadow
  };
  const AVATAR = [
    "........hHH.hHH.Hh......",
    "......hHHHHhHHHHHHHh....",
    ".....hHHHHHHHhHHHHHHh...",
    "....hHHHhHHHHHHHHhHHHH..",
    "...hHHHHHHHhHHHHHHHhHH..",
    ".hHHHHhHHHHHHHHhHHHHHH..",
    "..hHHHHHHhHHHHHHHHHhHHh.",
    "..HHHHhHHHHHHHHhHHHHHH..",
    ".hHHHHHHHHhHHHHHHHHHHHh.",
    "..HHSHHSSHHHSSHSSHSHHH..",
    "..HHSgggggSSSSgggggSHH..",
    "..HHgSSSSLggggSSSSLgHH..",
    "..HHgSSeeSgSSgSeeSSgHH..",
    "..HHgSSSSSgSSgSSSSSgHH..",
    "..HHSgggggSSSSgggggSHH..",
    "..HSSSSSSSSSSSSSSSSSSH..",
    "...sSSSSSSSssSSSSSSSs...",
    "....SSSSSSssssSSSSSS....",
    "....SSSSmTTTTTTmSSSS....",
    "....SSSSSsTTTTsSSSSS....",
    ".....SSSSSSSSSSSSSS.....",
    ".....sSSSSSSSSSSSSs.....",
    "......sSSSSSSSSSSs......",
    ".......ssSSSSSSss.......",
    "........ssssssss........",
    ".........SSSSSS.........",
    "......WWWwSSSSwWWW......",
    "...WWWWWWwSSSSwWWWWWW...",
    ".WWWWWWWWWwSSwWWWWWWWWW.",
    "WWWWWWWWWWWwwWWWWWWWWWWW",
    "WWWWWWWWWWWwWWWWWWWWWWWW",
    "WWWWWWWWWWWwWWWWWWWWWWWW",
  ];

  function rectsFor(rows, ox, oy, classMap, palette = PALETTE) {
    const groups = { _: [] };
    rows.forEach((row, y) => {
      [...row].forEach((ch, x) => {
        if (ch === "." || !palette[ch]) return;
        const cls = classMap && classMap[ch] ? classMap[ch] : "_";
        (groups[cls] = groups[cls] || []).push(
          `<rect x="${ox + x}" y="${oy + y}" width="1" height="1" fill="${palette[ch]}"/>`
        );
      });
    });
    return Object.entries(groups)
      .map(([cls, r]) => (cls === "_" ? r.join("") : `<g class="${cls}">${r.join("")}</g>`))
      .join("");
  }

  function svg(w, h, inner, cls, label) {
    const a11y = label ? `role="img" aria-label="${label}"` : `aria-hidden="true" focusable="false"`;
    return `<svg class="${cls}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" ${a11y}>${inner}</svg>`;
  }

  window.Pixel = {
    robot(label) {
      const inner = ROBOT.parts
        .map((p) => `<g class="part ${p.name}">${rectsFor(p.rows, p.x, p.y, p.classMap)}</g>`)
        .join("");
      return svg(ROBOT.w, ROBOT.h, inner, "px-robot", label);
    },
    avatar(label) {
      const inner = rectsFor(AVATAR, 0, 0, { e: "eyes" }, AVATAR_PALETTE);
      return svg(AVATAR[0].length, AVATAR.length, inner, "px-avatar", label);
    },
    icon(name, cls = "px-icon") {
      const rows = ICONS[name] || ICONS.robot;
      return svg(rows[0].length, rows.length, rectsFor(rows, 0, 0, { A: "antenna", E: "eyes" }), cls);
    },
  };
})();
