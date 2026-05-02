// ============================================================
// Module 7 — Proportional RCV simulator (bilingual)
// Droop-quota allocation by largest remainder.
// ============================================================

import { t, getLang } from "../i18n.js";

const FACTIONS = [
  { id: "dem",   color: "#7a92a6", base: 50 },
  { id: "rep",   color: "#a04a55", base: 35 },
  { id: "prog",  color: "#9a8b9e", base: 8  },
  { id: "lib",   color: "#c5b59a", base: 4  },
  { id: "green", color: "#8e9c8a", base: 3  },
];

const SEAT_OPTIONS = [
  { seats: 1, key: "rcv.size.opt1" },
  { seats: 3, key: "rcv.size.opt3" },
  { seats: 5, key: "rcv.size.opt5" },
  { seats: 7, key: "rcv.size.opt7" },
];

// ------------------------------------------------------------

export function initRcvSimulator(rootSelector) {
  const root = document.querySelector(rootSelector);
  if (!root) return;

  const state = {
    seats: 5,
    values: Object.fromEntries(FACTIONS.map(f => [f.id, f.base])),
  };

  function build() {
    root.innerHTML = `
      <div class="rcv-controls">
        <div>
          <h3>${t("rcv.title")}</h3>
          <p>${t("rcv.body")}</p>
        </div>

        <div class="rcv-control">
          <p class="rcv-control__label">
            ${t("rcv.size.label")}
            <span class="rcv-control__value" data-bind="seatsLabel"></span>
          </p>
          <div class="rcv-seat-options" role="radiogroup"
               style="display:flex;flex-wrap:wrap;gap:0.4rem"></div>
          <p class="rcv-threshold-note" data-bind="threshold"></p>
        </div>

        <div class="rcv-control" id="rcv-factions">
          <p class="rcv-control__label">${t("rcv.factions")}</p>
        </div>
      </div>

      <div class="rcv-output">
        <h4>${t("rcv.output.title")}</h4>
        <div class="rcv-seats" data-bind="seatsViz"></div>
        <p class="rcv-summary" data-bind="summary"></p>
        <p class="rcv-tradeoff">${t("rcv.tradeoff")}</p>
      </div>
    `;

    const seatGroup = root.querySelector(".rcv-seat-options");
    SEAT_OPTIONS.forEach(opt => {
      const b = document.createElement("button");
      b.className = "btn";
      b.style.fontSize = "0.78rem";
      b.style.padding = "0.4rem 0.7rem";
      b.style.background = "transparent";
      b.style.color = "#e9e2d4";
      b.style.borderColor = "#5a4a40";
      b.innerHTML = t(opt.key);
      b.dataset.seats = opt.seats;
      if (opt.seats === state.seats) {
        b.style.borderColor = "var(--uw-gold-soft)";
        b.style.color = "var(--uw-gold-soft)";
      }
      b.addEventListener("click", () => {
        state.seats = opt.seats;
        seatGroup.querySelectorAll("button").forEach(x => {
          const active = +x.dataset.seats === state.seats;
          x.style.borderColor = active ? "var(--uw-gold-soft)" : "#5a4a40";
          x.style.color = active ? "var(--uw-gold-soft)" : "#e9e2d4";
        });
        render();
      });
      seatGroup.appendChild(b);
    });

    const factionList = root.querySelector("#rcv-factions");
    FACTIONS.forEach(f => {
      const row = document.createElement("div");
      row.className = "rcv-faction-row";
      row.innerHTML = `
        <span class="rcv-faction-name" style="color:${f.color}">${t("rcv.faction." + f.id)}</span>
        <input type="range" min="0" max="60" step="1" value="${state.values[f.id]}" data-faction="${f.id}" />
        <span class="rcv-faction-pct" data-pct="${f.id}">—</span>
      `;
      factionList.appendChild(row);
      row.querySelector("input").addEventListener("input", (e) => {
        state.values[f.id] = +e.target.value;
        render();
      });
    });

    render();
  }

  function render() {
    const lang = getLang();
    const totalRaw = FACTIONS.reduce((s, f) => s + state.values[f.id], 0) || 1;
    const shares = FACTIONS.map(f => ({
      ...f,
      name: t("rcv.faction." + f.id),
      share: state.values[f.id] / totalRaw,
    }));

    shares.forEach(s => {
      root.querySelector(`[data-pct="${s.id}"]`).textContent =
        (s.share * 100).toFixed(1) + "%";
    });

    const threshold = 1 / (state.seats + 1);
    root.querySelector('[data-bind="threshold"]').textContent =
      t("rcv.threshold", { seats: state.seats, pct: (threshold * 100).toFixed(2) });
    root.querySelector('[data-bind="seatsLabel"]').textContent =
      lang === "zh" ? `${state.seats} 席` : `${state.seats} seat${state.seats === 1 ? "" : "s"}`;

    const allocation = allocateSeats(shares, state.seats);

    const seatBox = root.querySelector('[data-bind="seatsViz"]');
    seatBox.innerHTML = "";
    allocation.forEach(a => {
      for (let i = 0; i < a.seats; i++) {
        const div = document.createElement("div");
        div.className = "rcv-seat rcv-seat--filled";
        div.style.background = a.color;
        div.title = a.name;
        div.textContent = abbr(a.id);
        seatBox.appendChild(div);
      }
    });

    root.querySelector('[data-bind="summary"]').innerHTML =
      summary(allocation, state.seats, lang);
  }

  build();
  window.addEventListener("i18n:change", build);
}

// ------------------------------------------------------------

function allocateSeats(shares, totalSeats) {
  const droopMul = totalSeats + 1;
  const raw = shares.map(s => ({
    ...s,
    rawSeats: s.share * droopMul,
  }));
  raw.forEach(r => {
    r.floored = Math.min(Math.floor(r.rawSeats), totalSeats);
    r.remainder = r.rawSeats - r.floored;
    r.seats = r.floored;
  });
  let used = raw.reduce((s, r) => s + r.seats, 0);
  let remaining = totalSeats - used;
  const sorted = [...raw].sort((a, b) => b.remainder - a.remainder);
  let i = 0;
  while (remaining > 0 && i < sorted.length) {
    const tgt = sorted[i];
    if (tgt.seats < totalSeats) { tgt.seats++; remaining--; }
    i++;
    if (i >= sorted.length && remaining > 0) i = 0;
  }
  return shares.map(s => raw.find(r => r.id === s.id));
}

function abbr(id) {
  return ({ dem: "D", rep: "R", prog: "WF", lib: "L", green: "G" })[id] || "?";
}

function summary(allocation, seats, lang) {
  const winners = allocation.filter(a => a.seats > 0);
  if (winners.length === 0) return t("rcv.summary.empty");

  const list = winners.map(w => {
    if (lang === "zh") return `${w.seats} 席 ${w.name}`;
    return `${w.seats} ${w.name}`;
  }).join(lang === "zh" ? "、" : ", ");

  if (seats === 1) {
    const sorted = [...allocation].sort((a, b) => b.share - a.share);
    const top    = sorted[0];
    const second = sorted[1];
    return t("rcv.summary.wta", {
      top:       top.name,
      topPct:    (top.share * 100).toFixed(1),
      restPct:   (100 - top.share * 100).toFixed(1),
      second:    second.name,
      secondPct: (second.share * 100).toFixed(1),
    });
  }

  const minorWinners = winners.filter(w => w.id !== "dem" && w.id !== "rep");
  if (minorWinners.length > 0) {
    const minorList = minorWinners.map(w => w.name).join(lang === "zh" ? "、" : ", ");
    return t("rcv.summary.minor", { list, minor: minorList });
  }

  return t("rcv.summary.major", {
    list,
    pct: ((1 / (seats + 1)) * 100).toFixed(1),
  });
}
