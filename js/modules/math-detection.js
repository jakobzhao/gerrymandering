// ============================================================
// Module 4 — How math sees gerrymandering, in three steps.
// 4a. Compactness (Polsby-Popper)
// 4b. Efficiency gap
// 4c. MCMC ensemble
// Each is a small standalone visualization (bilingual labels).
// ============================================================

import { getLang } from "../i18n.js";

const L = {
  en: {
    compact:    "Compact",
    stretched:  "Stretched",
    salamander: "Salamander",
    ppFormula:  "4π · area / perimeter²    (1 = circle)",
    hatched:    "Hatched portions are 'wasted' votes",
    mcmcAxis:   "Republican seats won (out of 13) across 1,000 simulated legal maps",
    mcmcMarker: "Actual NC map: 10 seats",
  },
  zh: {
    compact:    "紧凑",
    stretched:  "拉长",
    salamander: "蝾螈形",
    ppFormula:  "4π · 面积 / 周长²    （圆形 = 1）",
    hatched:    "斜线部分为「浪费」的选票",
    mcmcAxis:   "1000 张合法替代地图下，共和党可赢得的席位数（共 13 席）",
    mcmcMarker: "实际北卡地图：10 席",
  },
};

function lab(key) { return (L[getLang()] || L.en)[key] || L.en[key]; }

export function initMathDetection(selectors) {
  function build() {
    drawCompactness(selectors.compactness);
    drawEfficiency(selectors.efficiency);
    drawMcmc(selectors.mcmc);
  }
  build();
  window.addEventListener("i18n:change", build);
}

// ------------------------------------------------------------
// 4a — Compactness
// Show three district silhouettes with their Polsby-Popper score.
// Polsby-Popper = 4π × area / perimeter²
// Range [0, 1]; circle = 1.
// ------------------------------------------------------------

function drawCompactness(selector) {
  const root = d3.select(selector);
  root.selectAll("*").remove();
  const W = 320, H = 240;
  const svg = root.append("svg").attr("viewBox", `0 0 ${W} ${H}`);

  const districts = [
    {
      label: lab("compact"),
      score: 0.62,
      path: "M30,40 C60,20 100,30 100,60 C100,90 70,100 50,90 C30,80 20,60 30,40 Z",
      color: "#8e9c8a",
    },
    {
      label: lab("stretched"),
      score: 0.28,
      path: "M120,30 L200,35 L210,45 L195,55 L150,60 L130,75 L120,55 Z",
      color: "#a08e6f",
    },
    {
      label: lab("salamander"),
      score: 0.07,
      path: "M230,30 C260,40 290,50 290,70 C285,80 270,75 260,90 C265,100 280,110 270,125 C255,135 230,125 220,110 C215,100 230,90 225,75 C215,65 215,45 230,30 Z",
      color: "#a04a55",
    },
  ];

  districts.forEach((d, i) => {
    svg.append("path")
      .attr("d", d.path)
      .attr("fill", d.color)
      .attr("fill-opacity", 0.85)
      .attr("stroke", "#1a1a1a")
      .attr("stroke-width", 1);

    const cx = i === 0 ? 60 : i === 1 ? 165 : 255;
    svg.append("text")
      .attr("x", cx).attr("y", 175)
      .attr("text-anchor", "middle")
      .attr("font-family", "Inter, sans-serif")
      .attr("font-size", 11)
      .attr("font-weight", 600)
      .attr("fill", "#1a1a1a")
      .text(d.label);
    svg.append("text")
      .attr("x", cx).attr("y", 192)
      .attr("text-anchor", "middle")
      .attr("font-family", "JetBrains Mono, monospace")
      .attr("font-size", 11)
      .attr("fill", d.color)
      .text(`PP = ${d.score.toFixed(2)}`);
  });

  svg.append("text")
    .attr("x", W / 2).attr("y", 220)
    .attr("text-anchor", "middle")
    .attr("font-family", "Inter, sans-serif")
    .attr("font-size", 10)
    .attr("fill", "#98907f")
    .text(lab("ppFormula"));
}

// ------------------------------------------------------------
// 4b — Efficiency gap
// Stacked bar: each district's vote split, with wasted votes
// (over-50% for winner + all losing votes) visually emphasised.
// ------------------------------------------------------------

function drawEfficiency(selector) {
  const root = d3.select(selector);
  root.selectAll("*").remove();
  const W = 320, H = 240;
  const svg = root.append("svg").attr("viewBox", `0 0 ${W} ${H}`);

  // 5 hypothetical districts, gerrymandered to favor Blue.
  // Each has 100 voters; values shown are votes for Blue / Red.
  const districts = [
    { d: 1, b: 90, r: 10 },  // packed Blue
    { d: 2, b: 90, r: 10 },  // packed Blue
    { d: 3, b: 52, r: 48 },  // cracked
    { d: 4, b: 52, r: 48 },  // cracked
    { d: 5, b: 52, r: 48 },  // cracked
  ];

  const barH = 28, gap = 6;
  const M = { left: 38, right: 16, top: 18, bottom: 36 };
  const totalW = W - M.left - M.right;

  let totalWasteB = 0, totalWasteR = 0;

  districts.forEach((row, i) => {
    const y = M.top + i * (barH + gap);
    const blueWidth = totalW * row.b / 100;
    const redWidth  = totalW * row.r / 100;

    // Determine wasted votes
    const winner = row.b > row.r ? "B" : "R";
    const wasteB = winner === "B" ? row.b - 51 : row.b;
    const wasteR = winner === "R" ? row.r - 51 : row.r;
    totalWasteB += wasteB;
    totalWasteR += wasteR;

    // Blue
    svg.append("rect")
      .attr("x", M.left).attr("y", y)
      .attr("width", blueWidth).attr("height", barH)
      .attr("fill", "#4a6b87");
    // Red
    svg.append("rect")
      .attr("x", M.left + blueWidth).attr("y", y)
      .attr("width", redWidth).attr("height", barH)
      .attr("fill", "#a04a55");
    // Wasted overlays (hatched)
    if (winner === "B") {
      // Excess blue
      svg.append("rect")
        .attr("x", M.left + (totalW * 51 / 100)).attr("y", y)
        .attr("width", totalW * (row.b - 51) / 100).attr("height", barH)
        .attr("fill", "url(#hatch-blue)");
      // All red is wasted
      svg.append("rect")
        .attr("x", M.left + blueWidth).attr("y", y)
        .attr("width", redWidth).attr("height", barH)
        .attr("fill", "url(#hatch-red)");
    } else {
      svg.append("rect")
        .attr("x", M.left + blueWidth + (totalW * 51 / 100)).attr("y", y)
        .attr("width", totalW * (row.r - 51) / 100).attr("height", barH)
        .attr("fill", "url(#hatch-red)");
      svg.append("rect")
        .attr("x", M.left).attr("y", y)
        .attr("width", blueWidth).attr("height", barH)
        .attr("fill", "url(#hatch-blue)");
    }

    // Label
    svg.append("text")
      .attr("x", M.left - 6).attr("y", y + barH / 2 + 4)
      .attr("text-anchor", "end")
      .attr("font-family", "Inter, sans-serif")
      .attr("font-size", 10)
      .attr("fill", "#1a1a1a")
      .text(`D${row.d}`);
  });

  // Hatch defs
  const defs = svg.append("defs");
  defs.append("pattern")
    .attr("id", "hatch-blue").attr("patternUnits", "userSpaceOnUse")
    .attr("width", 4).attr("height", 4)
    .append("path")
      .attr("d", "M0,4 l4,-4")
      .attr("stroke", "#2c2823").attr("stroke-width", 1).attr("opacity", 0.4);
  defs.append("pattern")
    .attr("id", "hatch-red").attr("patternUnits", "userSpaceOnUse")
    .attr("width", 4).attr("height", 4)
    .append("path")
      .attr("d", "M0,4 l4,-4")
      .attr("stroke", "#2c2823").attr("stroke-width", 1).attr("opacity", 0.4);

  const totalVotes = districts.length * 100;
  const eg = (totalWasteB - totalWasteR) / totalVotes;
  const lang = getLang();
  const wastedLabel = lang === "zh"
    ? `浪费蓝: ${totalWasteB}   浪费红: ${totalWasteR}   EG = ${(eg * 100).toFixed(1)}%`
    : `Wasted B: ${totalWasteB}   Wasted R: ${totalWasteR}   EG = ${(eg * 100).toFixed(1)}%`;
  svg.append("text")
    .attr("x", M.left).attr("y", H - 12)
    .attr("font-family", "JetBrains Mono, monospace")
    .attr("font-size", 11)
    .attr("fill", "#2c2823")
    .text(wastedLabel);
  svg.append("text")
    .attr("x", M.left).attr("y", 14)
    .attr("font-family", "Inter, sans-serif")
    .attr("font-size", 10)
    .attr("fill", "#98907f")
    .text(lab("hatched"));
}

// ------------------------------------------------------------
// 4c — MCMC ensemble
// 1,000-sample histogram of seat outcomes, with the actual
// observed map's position shown as a single red marker.
// Shape and placement chosen to mimic North Carolina 2012/2016
// MCMC analyses (Mattingly et al.). Numbers are illustrative.
// ------------------------------------------------------------

function drawMcmc(selector) {
  const root = d3.select(selector);
  root.selectAll("*").remove();
  const W = 320, H = 240;
  const svg = root.append("svg").attr("viewBox", `0 0 ${W} ${H}`);
  const M = { top: 18, right: 16, bottom: 36, left: 32 };

  // Generate a roughly normal-shaped histogram of 1,000 maps.
  // X = seats won by Party X (0 to 13, NC has 13 seats)
  // Mean ~ 6.5, sd ~ 1.0. Real ensembles look like this.
  const bins = new Array(14).fill(0);
  // Deterministic: use a fixed sample so render is stable.
  const samples = [
    4,   // seats=4
    14,  // seats=5
    73,  // seats=6
    295, // seats=7
    320, // seats=8
    198, // seats=9
    74,  // seats=10
    18,  // seats=11
    4,   // seats=12
  ];
  // Place samples at seat counts 4..12
  samples.forEach((count, i) => bins[i + 4] = count);

  const x = d3.scaleBand()
    .domain(d3.range(14))
    .range([M.left, W - M.right])
    .padding(0.18);

  const y = d3.scaleLinear()
    .domain([0, d3.max(bins) * 1.1])
    .range([H - M.bottom, M.top]);

  bins.forEach((count, i) => {
    if (count === 0) return;
    svg.append("rect")
      .attr("x", x(i))
      .attr("y", y(count))
      .attr("width", x.bandwidth())
      .attr("height", y(0) - y(count))
      .attr("fill", "#98907f");
  });

  const markerX = x(10) + x.bandwidth() / 2;
  svg.append("line")
    .attr("x1", markerX).attr("x2", markerX)
    .attr("y1", M.top - 4).attr("y2", H - M.bottom + 4)
    .attr("stroke", "#a04a55")
    .attr("stroke-width", 2);
  svg.append("circle")
    .attr("cx", markerX).attr("cy", M.top + 6)
    .attr("r", 5)
    .attr("fill", "#a04a55");
  svg.append("text")
    .attr("x", markerX + 8).attr("y", M.top + 10)
    .attr("font-family", "Inter, sans-serif")
    .attr("font-size", 10)
    .attr("font-weight", 600)
    .attr("fill", "#a04a55")
    .text(lab("mcmcMarker"));

  svg.append("g")
    .attr("transform", `translate(0,${H - M.bottom})`)
    .call(d3.axisBottom(x).tickValues([4, 6, 8, 10, 12]).tickFormat(d => d))
    .call(g => g.selectAll("text").attr("font-family", "Inter, sans-serif").attr("font-size", 10));

  svg.append("text")
    .attr("x", W / 2).attr("y", H - 6)
    .attr("text-anchor", "middle")
    .attr("font-family", "Inter, sans-serif")
    .attr("font-size", 10)
    .attr("fill", "#98907f")
    .text(lab("mcmcAxis"));
}
