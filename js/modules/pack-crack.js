// ============================================================
// Module 2 — Pack & Crack
// 25 voters in a 5x5 grid (60% blue, 40% red).
// Four preset partitions of 5 districts × 5 voters each.
//   compact      : 4 Blue, 1 Red   (geography over-represents)
//   proportional : 3 Blue, 2 Red   (matches statewide split)
//   bluePack     : 5 Blue, 0 Red   (cracks reds across all)
//   redGerry     : 3 Red,  2 Blue  (minority wins majority)
// ============================================================

import { t } from "../i18n.js";

const GRID_ROWS = 5;
const GRID_COLS = 5;

// 15 blue, 10 red.
const VOTERS = [
  ["R","R","B","B","R"],
  ["B","B","R","R","B"],
  ["B","R","R","B","B"],
  ["B","B","B","B","R"],
  ["R","B","B","B","R"],
];

const PRESET_KEYS = ["compact", "proportional", "bluePack", "redGerry"];

const PRESET_GRIDS = {
  compact: [
    [1,1,1,1,1],
    [2,2,2,2,2],
    [3,3,3,3,3],
    [4,4,4,4,4],
    [5,5,5,5,5],
  ],
  proportional: [
    [4,4,1,1,5],
    [4,4,4,5,5],
    [2,1,1,1,5],
    [2,2,2,3,5],
    [2,3,3,3,3],
  ],
  bluePack: [
    [1,1,1,2,2],
    [1,1,3,2,2],
    [4,4,3,3,2],
    [4,4,3,3,5],
    [4,5,5,5,5],
  ],
  redGerry: [
    [1,1,5,5,2],
    [1,1,1,3,2],
    [5,3,3,3,2],
    [4,4,3,5,2],
    [4,4,4,5,2],
  ],
};

// ------------------------------------------------------------

export function initPackCrack(rootSelector) {
  const root = document.querySelector(rootSelector);
  if (!root) return;

  let activeKey = "compact";

  function build() {
    root.innerHTML = `
      <div class="pack-crack__board">
        <svg viewBox="0 0 500 500" role="img"></svg>
      </div>
      <div class="pack-crack__panel">
        <p class="pack-crack__instruction">${t("pc.instruction")}</p>
        <div class="pack-crack__presets" role="tablist"></div>
        <div class="pack-crack__readout">
          <div class="pack-crack__stat pack-crack__stat--blue">
            <p class="pack-crack__stat-label">${t("pc.label.blueVoters")}</p>
            <p class="pack-crack__stat-value">${t("pc.value.totalBlue")}</p>
          </div>
          <div class="pack-crack__stat pack-crack__stat--red">
            <p class="pack-crack__stat-label">${t("pc.label.redVoters")}</p>
            <p class="pack-crack__stat-value">${t("pc.value.totalRed")}</p>
          </div>
          <div class="pack-crack__stat pack-crack__stat--blue">
            <p class="pack-crack__stat-label">${t("pc.label.blueSeats")}</p>
            <p class="pack-crack__stat-value" data-stat="blueSeats">—</p>
          </div>
          <div class="pack-crack__stat pack-crack__stat--red">
            <p class="pack-crack__stat-label">${t("pc.label.redSeats")}</p>
            <p class="pack-crack__stat-value" data-stat="redSeats">—</p>
          </div>
        </div>
        <div class="pack-crack__verdict" data-stat="verdict"></div>
      </div>
    `;

    const presetBar = root.querySelector(".pack-crack__presets");
    PRESET_KEYS.forEach(key => {
      const btn = document.createElement("button");
      btn.className = "btn" + (key === activeKey ? " btn--accent" : "");
      btn.textContent = t("pc.preset." + key);
      btn.dataset.preset = key;
      btn.addEventListener("click", () => {
        activeKey = key;
        render();
      });
      presetBar.appendChild(btn);
    });

    render();
  }

  function render() {
    const grid = PRESET_GRIDS[activeKey];

    root.querySelectorAll(".pack-crack__presets button").forEach(b => {
      b.classList.toggle("btn--accent", b.dataset.preset === activeKey);
    });

    const svg = d3.select(root).select("svg");
    svg.selectAll("*").remove();

    const W = 500, H = 500;
    const cell = Math.min(W, H) / GRID_COLS;
    const r = cell * 0.30;

    const tints   = ["#f3eddd", "#ede7d4", "#e6dec9", "#dfd6bd", "#d8cdb1"];
    const outline = ["#a04a55", "#4a6b87", "#8e9c8a", "#a08e6f", "#6a5a6e"];

    for (let row = 0; row < GRID_ROWS; row++) {
      for (let col = 0; col < GRID_COLS; col++) {
        const d = grid[row][col];
        svg.append("rect")
          .attr("x", col * cell)
          .attr("y", row * cell)
          .attr("width", cell)
          .attr("height", cell)
          .attr("fill", tints[d - 1])
          .attr("stroke", "#fff")
          .attr("stroke-width", 1);
      }
    }

    for (let d = 1; d <= 5; d++) {
      svg.append("path")
        .attr("d", districtPerimeter(grid, d, cell))
        .attr("class", "pc-district-outline")
        .attr("stroke", outline[d - 1]);
    }

    for (let row = 0; row < GRID_ROWS; row++) {
      for (let col = 0; col < GRID_COLS; col++) {
        const v = VOTERS[row][col];
        svg.append("circle")
          .attr("cx", col * cell + cell / 2)
          .attr("cy", row * cell + cell / 2)
          .attr("r", r)
          .attr("class", "pc-voter pc-voter--" + (v === "B" ? "blue" : "red"));
      }
    }

    const seats = tallySeats(grid);
    root.querySelector('[data-stat="blueSeats"]').textContent = seats.blue;
    root.querySelector('[data-stat="redSeats"]').textContent  = seats.red;
    root.querySelector('[data-stat="verdict"]').innerHTML =
      verdictText(seats, activeKey);
  }

  build();
  window.addEventListener("i18n:change", build);
}

// ------------------------------------------------------------

function tallySeats(grid) {
  const counts = { blue: 0, red: 0 };
  for (let d = 1; d <= 5; d++) {
    let b = 0, r = 0;
    for (let row = 0; row < GRID_ROWS; row++) {
      for (let col = 0; col < GRID_COLS; col++) {
        if (grid[row][col] !== d) continue;
        if (VOTERS[row][col] === "B") b++; else r++;
      }
    }
    if (b > r) counts.blue++;
    else if (r > b) counts.red++;
  }
  return counts;
}

function verdictText(seats, presetKey) {
  const b = seats.blue, r = seats.red;
  const desc = t("pc.desc." + presetKey);
  if (b === 4 && r === 1) {
    return `<strong>Blue ${b} &middot; Red ${r}.</strong> ${desc} ${t("pc.verdict.4-1")}`;
  }
  if (b === 3 && r === 2) {
    return `<strong>Blue ${b} &middot; Red ${r}.</strong> ${desc} ${t("pc.verdict.3-2")}`;
  }
  if (b === 5 && r === 0) {
    return `<strong>Blue ${b} &middot; Red ${r}.</strong> ${desc} ${t("pc.verdict.5-0")}`;
  }
  if (r === 3 && b === 2) {
    return `<strong>Red ${r} &middot; Blue ${b}.</strong> ${desc} ${t("pc.verdict.red")}`;
  }
  return `<strong>Blue ${b} &middot; Red ${r}.</strong> ${desc}`;
}

function districtPerimeter(grid, d, cell) {
  const segs = [];
  const has = (r, c) =>
    r >= 0 && r < GRID_ROWS && c >= 0 && c < GRID_COLS && grid[r][c] === d;

  for (let row = 0; row < GRID_ROWS; row++) {
    for (let col = 0; col < GRID_COLS; col++) {
      if (grid[row][col] !== d) continue;
      const x0 = col * cell, y0 = row * cell;
      const x1 = x0 + cell,  y1 = y0 + cell;
      if (!has(row - 1, col)) segs.push([[x0, y0], [x1, y0]]);
      if (!has(row + 1, col)) segs.push([[x0, y1], [x1, y1]]);
      if (!has(row, col - 1)) segs.push([[x0, y0], [x0, y1]]);
      if (!has(row, col + 1)) segs.push([[x1, y0], [x1, y1]]);
    }
  }
  return segs.map(([a, b]) => `M${a[0]},${a[1]} L${b[0]},${b[1]}`).join(" ");
}
