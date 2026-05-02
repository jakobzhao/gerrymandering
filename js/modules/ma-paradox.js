// ============================================================
// Module 6 — The Massachusetts Paradox (bilingual)
// MA Republicans cast ~25-30% of statewide House votes since 1992
// and have won zero seats in the same period.
// ============================================================

import { t } from "../i18n.js";

const MA_HOUSE_GOP_SHARE = [
  { year: 1992, share: 0.40 },
  { year: 1994, share: 0.42 },
  { year: 1996, share: 0.34 },
  { year: 1998, share: 0.34 },
  { year: 2000, share: 0.33 },
  { year: 2002, share: 0.27 },
  { year: 2004, share: 0.21 },
  { year: 2006, share: 0.21 },
  { year: 2008, share: 0.18 },
  { year: 2010, share: 0.32 },
  { year: 2012, share: 0.30 },
  { year: 2014, share: 0.32 },
  { year: 2016, share: 0.16 },
  { year: 2018, share: 0.20 },
  { year: 2020, share: 0.24 },
  { year: 2022, share: 0.23 },
  { year: 2024, share: 0.27 },
];

const MA_HOUSE_GOP_SEATS = MA_HOUSE_GOP_SHARE.map(d => ({
  year: d.year, seats: 0,
}));

// ------------------------------------------------------------

export function initMaParadox(rootSelector) {
  const root = document.querySelector(rootSelector);
  if (!root) return;

  function build() {
    root.innerHTML = `
      <div class="ma-panel">
        <h3>${t("ma.share.title")}</h3>
        <p>${t("ma.share.body")}</p>
        <div class="ma-panel__viz" id="ma-share"></div>
      </div>
      <div class="ma-panel">
        <h3>${t("ma.seats.title")}</h3>
        <p>${t("ma.seats.body")}</p>
        <div class="ma-panel__viz" id="ma-seats"></div>
      </div>
      <div class="ma-pivot">${t("ma.pivot")}</div>
    `;

    drawShareChart("#ma-share", MA_HOUSE_GOP_SHARE);
    drawSeatsChart("#ma-seats", MA_HOUSE_GOP_SEATS);
  }

  build();
  window.addEventListener("i18n:change", build);
}

// ------------------------------------------------------------

function drawShareChart(selector, data) {
  const root = d3.select(selector);
  const W = 600, H = 280, M = { top: 24, right: 16, bottom: 36, left: 44 };
  const svg = root.append("svg").attr("viewBox", `0 0 ${W} ${H}`);

  const x = d3.scaleLinear()
    .domain(d3.extent(data, d => d.year))
    .range([M.left, W - M.right]);
  const y = d3.scaleLinear()
    .domain([0, 0.6])
    .range([H - M.bottom, M.top]);

  svg.append("line")
    .attr("x1", M.left).attr("x2", W - M.right)
    .attr("y1", y(0.5)).attr("y2", y(0.5))
    .attr("stroke", "#a04a55")
    .attr("stroke-dasharray", "3 3")
    .attr("stroke-width", 1);

  svg.append("text")
    .attr("x", W - M.right).attr("y", y(0.5) - 6)
    .attr("text-anchor", "end")
    .attr("font-family", "Inter, sans-serif")
    .attr("font-size", 10)
    .attr("fill", "#a04a55")
    .text(t("ma.share.refline"));

  const area = d3.area()
    .x(d => x(d.year))
    .y0(y(0))
    .y1(d => y(d.share))
    .curve(d3.curveMonotoneX);

  svg.append("path")
    .datum(data)
    .attr("d", area)
    .attr("fill", "#a04a55")
    .attr("fill-opacity", 0.12);

  svg.append("path")
    .datum(data)
    .attr("d", d3.line()
      .x(d => x(d.year))
      .y(d => y(d.share))
      .curve(d3.curveMonotoneX))
    .attr("fill", "none")
    .attr("stroke", "#a04a55")
    .attr("stroke-width", 2);

  svg.selectAll("circle.dot")
    .data(data)
    .join("circle")
      .attr("cx", d => x(d.year))
      .attr("cy", d => y(d.share))
      .attr("r", 3)
      .attr("fill", "#a04a55");

  svg.append("g")
    .attr("transform", `translate(0,${H - M.bottom})`)
    .call(d3.axisBottom(x).tickFormat(d3.format("d")).ticks(7))
    .call(g => g.selectAll("text").attr("font-family", "Inter, sans-serif").attr("font-size", 10));

  svg.append("g")
    .attr("transform", `translate(${M.left},0)`)
    .call(d3.axisLeft(y).tickFormat(d3.format(".0%")).ticks(6))
    .call(g => g.selectAll("text").attr("font-family", "Inter, sans-serif").attr("font-size", 10));
}

function drawSeatsChart(selector, data) {
  const root = d3.select(selector);
  const W = 600, H = 280, M = { top: 24, right: 16, bottom: 36, left: 44 };
  const svg = root.append("svg").attr("viewBox", `0 0 ${W} ${H}`);

  const x = d3.scaleBand()
    .domain(data.map(d => d.year))
    .range([M.left, W - M.right])
    .padding(0.25);
  const y = d3.scaleLinear()
    .domain([0, 10])
    .range([H - M.bottom, M.top]);

  svg.append("line")
    .attr("x1", M.left).attr("x2", W - M.right)
    .attr("y1", y(9)).attr("y2", y(9))
    .attr("stroke", "#98907f")
    .attr("stroke-dasharray", "3 3")
    .attr("stroke-width", 1);

  svg.append("text")
    .attr("x", W - M.right).attr("y", y(9) - 6)
    .attr("text-anchor", "end")
    .attr("font-family", "Inter, sans-serif")
    .attr("font-size", 10)
    .attr("fill", "#98907f")
    .text(t("ma.seats.refline"));

  svg.selectAll("rect.bar")
    .data(data)
    .join("rect")
      .attr("x", d => x(d.year))
      .attr("y", y(0) - 2)
      .attr("width", x.bandwidth())
      .attr("height", 2)
      .attr("fill", "#a04a55");

  svg.append("text")
    .attr("x", (M.left + W - M.right) / 2)
    .attr("y", (M.top + H - M.bottom) / 2)
    .attr("text-anchor", "middle")
    .attr("font-family", "Cormorant Garamond, Georgia, serif")
    .attr("font-style", "italic")
    .attr("font-size", 36)
    .attr("font-weight", 600)
    .attr("fill", "#2c2823")
    .attr("opacity", 0.85)
    .text(t("ma.seats.zero"));

  svg.append("text")
    .attr("x", (M.left + W - M.right) / 2)
    .attr("y", (M.top + H - M.bottom) / 2 + 22)
    .attr("text-anchor", "middle")
    .attr("font-family", "Inter, sans-serif")
    .attr("font-size", 11)
    .attr("fill", "#6c6358")
    .text(t("ma.seats.zerosub"));

  svg.append("g")
    .attr("transform", `translate(0,${H - M.bottom})`)
    .call(d3.axisBottom(x)
      .tickValues(data.filter((_, i) => i % 2 === 0).map(d => d.year))
      .tickFormat(d3.format("d")))
    .call(g => g.selectAll("text").attr("font-family", "Inter, sans-serif").attr("font-size", 10));

  svg.append("g")
    .attr("transform", `translate(${M.left},0)`)
    .call(d3.axisLeft(y).ticks(5))
    .call(g => g.selectAll("text").attr("font-family", "Inter, sans-serif").attr("font-size", 10));
}
