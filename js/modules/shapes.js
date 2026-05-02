// ============================================================
// Module 1 — Famous gerrymandered shapes (bilingual gallery)
// Stylised silhouettes; coordinates simplified for display.
// Each entry has English + Chinese variants for nick/note.
// ============================================================

import { getLang } from "../i18n.js";

const SHAPES = [
  {
    nick:  { en: "The Salamander",        zh: "蝾螈" },
    id:    "MA Senate, 1812",
    note:  {
      en: "Governor Elbridge Gerry's signature gave the species its name. A district twisted around Boston's North Shore to absorb Federalist towns into Republican-leaning ones.",
      zh: "格里州长签字让这种生物有了名字。当年的选区沿着波士顿北海岸盘绕，把支持联邦党的市镇并入共和派优势区。",
    },
    path: "M30,150 C40,90 90,70 130,90 C170,110 200,80 230,100 C260,120 280,160 250,180 C220,200 180,170 160,200 C140,230 110,240 80,220 C50,200 25,200 30,150 Z",
  },
  {
    nick:  { en: "The Praying Mantis",    zh: "祈祷螳螂" },
    id:    "MD-3, 2010s",
    note:  {
      en: "Maryland's 3rd: a thin tendril snaking from Baltimore through the suburbs, gathering Democratic precincts and avoiding Republican ones.",
      zh: "马里兰州第三选区：从巴尔的摩出发，沿郊区蜿蜒成一条细窄的触手，专挑民主党选区收拢，避开共和党选区。",
    },
    path: "M40,180 L70,170 L90,150 L110,160 L130,140 L150,150 L160,120 L180,110 L200,90 L210,70 L230,75 L235,100 L220,120 L210,140 L195,155 L180,170 L160,175 L150,200 L130,210 L110,200 L90,210 L70,205 L50,200 Z",
  },
  {
    nick:  { en: "Goofy kicking Donald Duck", zh: "高飞踢唐老鸭" },
    id:    "PA-7, 2010s",
    note:  {
      en: "Pennsylvania's 7th, struck down in 2018. Two GOP-leaning lobes connected by a rail-thin corridor of voters.",
      zh: "宾夕法尼亚州第七选区，2018 年被法院推翻。两块偏共和党的区域，被一条窄如铁轨的选民走廊连在一起。",
    },
    path: "M40,80 C70,60 110,70 130,90 L140,110 L120,130 L100,140 L130,160 L160,150 L190,170 L220,160 L240,180 L235,210 L210,225 L180,215 L150,225 L130,210 L110,205 L90,215 L70,200 L55,180 L70,160 L50,140 L35,120 Z",
  },
  {
    nick:  { en: "The Earmuffs",          zh: "耳罩" },
    id:    "IL-4, 1990s",
    note:  {
      en: "Two Latino-majority neighbourhoods on opposite sides of Chicago joined by a thin highway corridor. A racial gerrymander created to comply with the Voting Rights Act, later struck down.",
      zh: "芝加哥两侧两个拉美裔聚居区，由一条沿高速公路的走廊连接。这是一份依据《选举权法》设计的族裔选区，后被法院推翻。",
    },
    path: "M40,90 C40,60 80,50 110,65 C135,80 140,115 120,130 L160,130 C180,115 215,120 220,150 C225,180 200,200 170,195 C145,190 135,170 140,150 L100,150 C95,180 60,195 35,180 C15,165 15,110 40,90 Z",
  },
  {
    nick:  { en: "The Snake on a Lake",   zh: "湖畔之蛇" },
    id:    "IL-4 detail, contemporary",
    note:  {
      en: "A long urban corridor following the lakefront. Compact-by-shape it is not.",
      zh: "一条沿湖岸延展的城市走廊。说它紧凑，绝对算不上。",
    },
    path: "M50,140 L80,135 L110,140 L140,135 L170,145 L195,135 L220,150 L235,170 L225,185 L200,180 L175,190 L150,180 L120,190 L90,180 L65,185 L45,170 Z",
  },
  {
    nick:  { en: "The 'normal' map",      zh: "看似普通的地图" },
    id:    "NC, 2012/2016",
    note:  {
      en: "North Carolina's congressional map looked ordinary on the wall. Mathematicians using MCMC ensembles showed it was an extreme outlier in expected partisan outcomes. Shape is not always the tell.",
      zh: "北卡罗来纳的国会选区图挂在墙上看上去再普通不过。数学家用 MCMC 集合检验发现，它在预期党派胜负分布中处于极端尾部。形状并不总是判断的依据。",
    },
    path: "M40,100 L260,100 L260,200 L40,200 Z M40,100 L80,80 L130,90 L180,80 L230,90 L260,100",
  },
];

export function initShapes(rootSelector) {
  const root = document.querySelector(rootSelector);
  if (!root) return;

  function build() {
    const lang = getLang();
    root.innerHTML = "";
    SHAPES.forEach(s => {
      const card = document.createElement("article");
      card.className = "shape-card";
      card.innerHTML = `
        <div class="shape-card__viz">
          <svg viewBox="0 0 280 280" xmlns="http://www.w3.org/2000/svg">
            <path d="${s.path}"
              fill="#a04a55" fill-opacity="0.85"
              stroke="#2c2823" stroke-width="1.2"
              stroke-linejoin="round"
              transform="translate(0, 30)"/>
          </svg>
        </div>
        <p class="shape-card__nick">${s.nick[lang] || s.nick.en}</p>
        <p class="shape-card__id">${s.id}</p>
        <p class="shape-card__note">${s.note[lang] || s.note.en}</p>
      `;
      root.appendChild(card);
    });
  }

  build();
  window.addEventListener("i18n:change", build);
}
