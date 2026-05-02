// ============================================================
// Module 3 — Mid-decade redistricting wave (bilingual)
// ============================================================

import { t, getLang } from "../i18n.js";

const STATUS = {
  enacted_red:   { color: "#a04a55", labelKey: "mm.legend.enacted_red"  },
  enacted_blue:  { color: "#4a6b87", labelKey: "mm.legend.enacted_blue" },
  pending:       { color: "#a08e6f", labelKey: "mm.legend.pending"      },
  blocked:       { color: "#888884", labelKey: "mm.legend.blocked"      },
  court:         { color: "#6a5a6e", labelKey: "mm.legend.court"        },
  inactive:      { color: "#dfdcd2", labelKey: "" },
};

const FIPS_TO_AB = {
  "01": "AL", "02": "AK", "04": "AZ", "05": "AR", "06": "CA",
  "08": "CO", "09": "CT", "10": "DE", "11": "DC", "12": "FL",
  "13": "GA", "15": "HI", "16": "ID", "17": "IL", "18": "IN",
  "19": "IA", "20": "KS", "21": "KY", "22": "LA", "23": "ME",
  "24": "MD", "25": "MA", "26": "MI", "27": "MN", "28": "MS",
  "29": "MO", "30": "MT", "31": "NE", "32": "NV", "33": "NH",
  "34": "NJ", "35": "NM", "36": "NY", "37": "NC", "38": "ND",
  "39": "OH", "40": "OK", "41": "OR", "42": "PA", "44": "RI",
  "45": "SC", "46": "SD", "47": "TN", "48": "TX", "49": "UT",
  "50": "VT", "51": "VA", "53": "WA", "54": "WV", "55": "WI",
  "56": "WY",
};

// Bilingual state metadata. Where ZH is null, EN is used as fallback.
const STATES = [
  { ab: "AK", name: { en: "Alaska",         zh: "阿拉斯加" },           col: 0, row: 6, status: "inactive" },
  { ab: "WA", name: { en: "Washington",     zh: "华盛顿州" },           col: 1, row: 1, status: "inactive" },
  { ab: "OR", name: { en: "Oregon",         zh: "俄勒冈" },             col: 1, row: 2, status: "inactive" },
  { ab: "CA", name: { en: "California",     zh: "加利福尼亚" },         col: 1, row: 3, status: "enacted_blue",
    why:  { en: "Voters approved Proposition 50 in November 2025, redrawing the congressional map. Estimated to add ~5 Democratic seats.",
            zh: "2025 年 11 月，加州选民通过第 50 号提案，重新划定国会选区。估计净增约 5 个民主党席位。" },
    who:  { en: "Democratic Party", zh: "民主党" },
    key:  { en: "Nov 2025 (ballot)", zh: "2025 年 11 月（公投）" },
    cite: "Voting Rights Lab, 2026" },
  { ab: "ID", name: { en: "Idaho",          zh: "爱达荷" },             col: 2, row: 2, status: "inactive" },
  { ab: "NV", name: { en: "Nevada",         zh: "内华达" },             col: 2, row: 3, status: "inactive" },
  { ab: "AZ", name: { en: "Arizona",        zh: "亚利桑那" },           col: 2, row: 4, status: "inactive" },
  { ab: "MT", name: { en: "Montana",        zh: "蒙大拿" },             col: 3, row: 1, status: "inactive" },
  { ab: "WY", name: { en: "Wyoming",        zh: "怀俄明" },             col: 3, row: 2, status: "inactive" },
  { ab: "UT", name: { en: "Utah",           zh: "犹他" },               col: 3, row: 3, status: "court",
    why:  { en: "Republican-drawn map upheld in February 2026 over Democratic challenge.",
            zh: "2026 年 2 月，共和党所划地图在民主党起诉中被法院维持。" },
    who:  { en: "Republican Party (status quo)", zh: "共和党（维持现状）" },
    key:  { en: "Feb 2026 (ruling)", zh: "2026 年 2 月（裁决）" },
    cite: "Voting Rights Lab, 2026" },
  { ab: "ND", name: { en: "North Dakota",   zh: "北达科他" },           col: 4, row: 1, status: "inactive" },
  { ab: "SD", name: { en: "South Dakota",   zh: "南达科他" },           col: 4, row: 2, status: "inactive" },
  { ab: "CO", name: { en: "Colorado",       zh: "科罗拉多" },           col: 3, row: 4, status: "inactive" },
  { ab: "NE", name: { en: "Nebraska",       zh: "内布拉斯加" },         col: 4, row: 3, status: "inactive" },
  { ab: "KS", name: { en: "Kansas",         zh: "堪萨斯" },             col: 4, row: 4, status: "blocked",
    why:  { en: "House Speaker declined to bring redistricting legislation to a vote in January 2026 despite outside pressure.",
            zh: "2026 年 1 月，州众议院议长在外部压力下仍拒绝将选区重划法案付诸表决。" },
    who:  { en: "Would have favored Republican Party", zh: "若通过将利共和党" },
    key:  { en: "Jan 2026", zh: "2026 年 1 月" },
    cite: "Voting Rights Lab, 2026" },
  { ab: "OK", name: { en: "Oklahoma",       zh: "俄克拉荷马" },         col: 4, row: 5, status: "inactive" },
  { ab: "TX", name: { en: "Texas",          zh: "德克萨斯" },           col: 4, row: 6, status: "enacted_red",
    why:  { en: "Legislature passed a new congressional map in August 2025. Federal courts found portions to be racial gerrymanders; Supreme Court intervened.",
            zh: "2025 年 8 月，州议会通过新的国会选区图。联邦法院认定部分内容构成族裔操纵；最高法院随后介入。" },
    who:  { en: "Republican Party", zh: "共和党" },
    key:  { en: "Aug 2025", zh: "2025 年 8 月" },
    cite: "Riehl 2026 / Voting Rights Lab 2026" },
  { ab: "MN", name: { en: "Minnesota",      zh: "明尼苏达" },           col: 5, row: 2, status: "inactive" },
  { ab: "IA", name: { en: "Iowa",           zh: "爱荷华" },             col: 5, row: 3, status: "inactive" },
  { ab: "MO", name: { en: "Missouri",       zh: "密苏里" },             col: 5, row: 4, status: "enacted_red",
    why:  { en: "Special session in September 2025 enacted a new map estimated to net one additional Republican seat.",
            zh: "2025 年 9 月，州议会特别会议通过新地图，预计净增一个共和党席位。" },
    who:  { en: "Republican Party", zh: "共和党" },
    key:  { en: "Sep 2025", zh: "2025 年 9 月" },
    cite: "Voting Rights Lab, 2026" },
  { ab: "AR", name: { en: "Arkansas",       zh: "阿肯色" },             col: 5, row: 5, status: "inactive" },
  { ab: "LA", name: { en: "Louisiana",      zh: "路易斯安那" },         col: 5, row: 6, status: "court",
    why:  { en: "Louisiana v. Callais before the Supreme Court. Recent ruling found racial gerrymandering unconstitutional; further redistricting may follow.",
            zh: "Louisiana v. Callais 案现于最高法院。近期裁决认定族裔选区操纵违宪；后续可能引发新的重划。" },
    who:  { en: "Pending", zh: "待定" },
    key:  { en: "Pending", zh: "待定" },
    cite: "Riehl 2026" },
  { ab: "WI", name: { en: "Wisconsin",      zh: "威斯康星" },           col: 6, row: 2, status: "pending",
    why:  { en: "Under consideration; political environment uncertain.",
            zh: "正在讨论中；政治环境不明朗。" },
    who:  { en: "Pending", zh: "待定" },
    key:  { en: "Pending", zh: "待定" } },
  { ab: "IL", name: { en: "Illinois",       zh: "伊利诺伊" },           col: 6, row: 3, status: "inactive" },
  { ab: "MS", name: { en: "Mississippi",    zh: "密西西比" },           col: 6, row: 5, status: "inactive" },
  { ab: "AL", name: { en: "Alabama",        zh: "阿拉巴马" },           col: 6, row: 6, status: "pending",
    why:  { en: "Under consideration following Allen v. Milligan.",
            zh: "在 Allen v. Milligan 判决之后正在考虑中。" },
    who:  { en: "Pending", zh: "待定" },
    key:  { en: "Pending", zh: "待定" } },
  { ab: "MI", name: { en: "Michigan",       zh: "密歇根" },             col: 7, row: 2, status: "inactive" },
  { ab: "IN", name: { en: "Indiana",        zh: "印第安纳" },           col: 7, row: 3, status: "blocked",
    why:  { en: "Legislature rejected redistricting in December 2025 despite presidential pressure.",
            zh: "2025 年 12 月，州议会在总统施压下仍否决了选区重划。" },
    who:  { en: "Would have favored Republican Party", zh: "若通过将利共和党" },
    key:  { en: "Dec 2025", zh: "2025 年 12 月" },
    cite: "Voting Rights Lab, 2026" },
  { ab: "KY", name: { en: "Kentucky",       zh: "肯塔基" },             col: 7, row: 4, status: "inactive" },
  { ab: "TN", name: { en: "Tennessee",      zh: "田纳西" },             col: 7, row: 5, status: "inactive" },
  { ab: "GA", name: { en: "Georgia",        zh: "佐治亚" },             col: 7, row: 6, status: "inactive" },
  { ab: "FL", name: { en: "Florida",        zh: "佛罗里达" },           col: 7, row: 7, status: "pending",
    why:  { en: "Under active consideration; would likely favor Republican incumbents.",
            zh: "正在积极讨论；可能利于在任的共和党议员。" },
    who:  { en: "Likely Republican Party", zh: "可能利共和党" },
    key:  { en: "Pending", zh: "待定" },
    cite: "Riehl 2026" },
  { ab: "OH", name: { en: "Ohio",           zh: "俄亥俄" },             col: 8, row: 3, status: "court",
    why:  { en: "Map redrawn following court intervention; Riehl notes Ohio was an exception where courts forced a remedy.",
            zh: "在法院干预下重新划定选区。Riehl 指出，俄亥俄是少数法院强制纠正的例外之一。" },
    who:  { en: "Court-supervised", zh: "法院监督下" },
    key:  { en: "2025-2026", zh: "2025–2026 年" },
    cite: "Riehl 2026" },
  { ab: "WV", name: { en: "West Virginia",  zh: "西弗吉尼亚" },         col: 8, row: 4, status: "inactive" },
  { ab: "VA", name: { en: "Virginia",       zh: "弗吉尼亚" },           col: 8, row: 5, status: "enacted_blue",
    why:  { en: "Approved a new map favoring Democratic candidates in advance of the 2026 election.",
            zh: "在 2026 年选举之前通过新地图，对民主党有利。" },
    who:  { en: "Democratic Party", zh: "民主党" },
    key:  { en: "2025-2026", zh: "2025–2026 年" },
    cite: "Riehl 2026" },
  { ab: "NC", name: { en: "North Carolina", zh: "北卡罗来纳" },         col: 8, row: 6, status: "enacted_red",
    why:  { en: "New map approved that favors Republican candidates. North Carolina's 2012 and 2016 maps were the canonical MCMC-ensemble outliers cited in Rucho v. Common Cause.",
            zh: "通过的新地图利共和党。北卡 2012、2016 两版地图正是 Rucho v. Common Cause 案中被 MCMC 集合检验确认的极端偏离样本。" },
    who:  { en: "Republican Party", zh: "共和党" },
    key:  { en: "2025-2026", zh: "2025–2026 年" },
    cite: "Riehl 2026" },
  { ab: "SC", name: { en: "South Carolina", zh: "南卡罗来纳" },         col: 8, row: 7, status: "inactive" },
  { ab: "PA", name: { en: "Pennsylvania",   zh: "宾夕法尼亚" },         col: 9, row: 3, status: "inactive" },
  { ab: "MD", name: { en: "Maryland",       zh: "马里兰" },             col: 9, row: 4, status: "blocked",
    why:  { en: "Filing deadline of February 24, 2026 passed without enactment; mid-decade window closed for this cycle.",
            zh: "2026 年 2 月 24 日的提交截止日已过，未能通过；本届的中期重划窗口已关闭。" },
    who:  { en: "Would have favored Democratic Party", zh: "若通过将利民主党" },
    key:  { en: "Feb 2026", zh: "2026 年 2 月" },
    cite: "Voting Rights Lab, 2026" },
  { ab: "DE", name: { en: "Delaware",       zh: "特拉华" },             col: 9, row: 5, status: "inactive" },
  { ab: "NJ", name: { en: "New Jersey",     zh: "新泽西" },             col: 10, row: 3, status: "inactive" },
  { ab: "NY", name: { en: "New York",       zh: "纽约" },               col: 10, row: 2, status: "court",
    why:  { en: "State court ruled NY-11 unconstitutional in January 2026; U.S. Supreme Court paused redrawing for the 2026 elections.",
            zh: "2026 年 1 月，州法院裁定纽约第 11 选区违宪；最高法院随后暂缓在 2026 年选举前重划。" },
    who:  { en: "Pending", zh: "待定" },
    key:  { en: "Jan 2026", zh: "2026 年 1 月" },
    cite: "Voting Rights Lab, 2026" },
  { ab: "CT", name: { en: "Connecticut",    zh: "康涅狄格" },           col: 10, row: 4, status: "inactive" },
  { ab: "RI", name: { en: "Rhode Island",   zh: "罗德岛" },             col: 11, row: 3, status: "inactive" },
  { ab: "MA", name: { en: "Massachusetts",  zh: "马萨诸塞" },           col: 11, row: 2, status: "inactive" },
  { ab: "VT", name: { en: "Vermont",        zh: "佛蒙特" },             col: 10, row: 1, status: "inactive" },
  { ab: "NH", name: { en: "New Hampshire",  zh: "新罕布什尔" },         col: 11, row: 1, status: "inactive" },
  { ab: "ME", name: { en: "Maine",          zh: "缅因" },               col: 11, row: 0, status: "inactive" },
  { ab: "HI", name: { en: "Hawaii",         zh: "夏威夷" },             col: 1, row: 6, status: "inactive" },
];

// ------------------------------------------------------------

export function initMidtermMap(rootSelector) {
  const root = document.querySelector(rootSelector);
  if (!root) return;

  let selectedAb = null;
  const byAb = new Map(STATES.map(s => [s.ab, s]));

  async function build() {
    const lang = getLang();
    root.innerHTML = `
      <div class="midterm-map__legend">
        ${Object.entries(STATUS).filter(([k]) => k !== "inactive").map(([_, s]) => `
          <span class="midterm-map__legend-item">
            <span class="midterm-map__swatch" style="background:${s.color}"></span>
            ${t(s.labelKey)}
          </span>
        `).join("")}
      </div>
      <div class="midterm-map__container">
        <div class="midterm-map__svg">
          <svg viewBox="0 0 960 600" role="img" aria-label="United States map of mid-decade redistricting status"></svg>
        </div>
        <aside class="midterm-map__detail" id="mm-detail">
          <p style="font-family:inherit;font-size:0.88rem;color:var(--ink-faint);margin:0;line-height:1.65">
            ${t("mm.intro")}
          </p>
        </aside>
      </div>
    `;

    const svg = d3.select(root).select("svg");
    try {
      const us = await d3.json("https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json");
      if (!us || !window.topojson) throw new Error("TopoJSON unavailable");

      const features = window.topojson.feature(us, us.objects.states).features;
      const projection = d3.geoAlbersUsa();
      projection.fitExtent([[16, 16], [944, 584]], { type: "FeatureCollection", features });
      const path = d3.geoPath(projection);

      const stateBorders = window.topojson.mesh(us, us.objects.states, (a, b) => a !== b);
      const nationBorder = window.topojson.mesh(us, us.objects.nation);

      const stateLayer = svg.append("g").attr("class", "mm-states");

      stateLayer.selectAll("path")
        .data(features)
        .join("path")
        .attr("d", path)
        .attr("data-ab", (d) => {
          const fips = String(d.id).padStart(2, "0");
          return FIPS_TO_AB[fips] || "";
        })
        .attr("class", (d) => {
          const fips = String(d.id).padStart(2, "0");
          const ab = FIPS_TO_AB[fips];
          const s = ab ? byAb.get(ab) : null;
          const isActive = s && s.status !== "inactive";
          const isSelected = s && selectedAb === s.ab;
          return "mm-state" + (isActive ? "" : " mm-state--inactive") + (isSelected ? " mm-state--selected" : "");
        })
        .attr("fill", (d) => {
          const fips = String(d.id).padStart(2, "0");
          const ab = FIPS_TO_AB[fips];
          const s = ab ? byAb.get(ab) : null;
          const status = s ? STATUS[s.status] : STATUS.inactive;
          return status.color;
        })
        .attr("tabindex", (d) => {
          const fips = String(d.id).padStart(2, "0");
          const ab = FIPS_TO_AB[fips];
          const s = ab ? byAb.get(ab) : null;
          return s && s.status !== "inactive" ? 0 : null;
        })
        .on("mouseenter", (event, d) => {
          const fips = String(d.id).padStart(2, "0");
          const ab = FIPS_TO_AB[fips];
          const s = ab ? byAb.get(ab) : null;
          if (s && s.status !== "inactive") showDetail(s);
        })
        .on("focus", (event, d) => {
          const fips = String(d.id).padStart(2, "0");
          const ab = FIPS_TO_AB[fips];
          const s = ab ? byAb.get(ab) : null;
          if (s && s.status !== "inactive") showDetail(s);
        })
        .on("click", (event, d) => {
          const fips = String(d.id).padStart(2, "0");
          const ab = FIPS_TO_AB[fips];
          const s = ab ? byAb.get(ab) : null;
          if (s && s.status !== "inactive") showDetail(s);
        })
        .append("title")
        .text((d) => {
          const fips = String(d.id).padStart(2, "0");
          const ab = FIPS_TO_AB[fips];
          const s = ab ? byAb.get(ab) : null;
          if (!s) return "";
          const label = s.status === "inactive" ? "" : t(STATUS[s.status].labelKey);
          return `${(s.name && s.name[lang]) || s.name.en}${label ? ` · ${label}` : ""}`;
        });

      svg.append("path")
        .datum(stateBorders)
        .attr("class", "mm-state-border")
        .attr("d", path);

      svg.append("path")
        .datum(nationBorder)
        .attr("class", "mm-nation-border")
        .attr("d", path);
    } catch (err) {
      console.error("Failed to render geographic map:", err);
      svg.append("text")
        .attr("x", 40)
        .attr("y", 48)
        .attr("fill", "#6c6358")
        .attr("font-family", "Inter, sans-serif")
        .attr("font-size", 14)
        .text("Map failed to load.");
    }

    if (selectedAb) {
      const s = STATES.find(s => s.ab === selectedAb);
      if (s) showDetail(s, /*skipScroll*/ true);
    }

    function showDetail(s) {
      selectedAb = s.ab;
      svg.selectAll(".mm-state").classed("mm-state--selected", false);
      svg.select(`[data-ab="${s.ab}"]`).classed("mm-state--selected", true);
      const status = STATUS[s.status];
      const detail = root.querySelector("#mm-detail");
      detail.innerHTML = `
        <h4>${(s.name && s.name[lang]) || s.name.en}</h4>
        <p class="midterm-map__detail-status" style="color:${status.color}">
          ${t(status.labelKey)}
        </p>
        <dl>
          <dt>${t("mm.field.what")}</dt><dd>${getField(s, "why", lang)}</dd>
          <dt>${t("mm.field.who")}</dt><dd>${getField(s, "who", lang)}</dd>
          <dt>${t("mm.field.key")}</dt><dd>${getField(s, "key", lang)}</dd>
          ${s.cite ? `<dt>${t("mm.field.cite")}</dt><dd style="color:var(--ink-faint)">${s.cite}</dd>` : ""}
        </dl>
      `;
    }
  }

  build();
  window.addEventListener("i18n:change", build);
}

function getField(state, name, lang) {
  const v = state[name];
  if (!v) return "—";
  if (typeof v === "string") return v;
  return v[lang] || v.en || "—";
}
