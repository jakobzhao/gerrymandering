// ============================================================
// Module 5 — A short history of courts saying no (bilingual)
// ============================================================

import { getLang } from "../i18n.js";

const CASES = [
  {
    year: 1986,
    case: "Davis v. Bandemer",
    side: "ambiguous",
    summary: {
      en: "Supreme Court holds that partisan gerrymandering claims are justiciable in principle, but no clear standard for evaluating them is offered.",
      zh: "最高法院原则上认定党派选区操纵的诉讼具有可裁判性，但未提出明确的判定标准。",
    },
  },
  {
    year: 2004,
    case: "Vieth v. Jubelirer",
    side: "loss",
    summary: {
      en: "Plurality argues partisan gerrymandering claims are non-justiciable; Justice Kennedy concurs but leaves the door open if a workable standard emerges.",
      zh: "多数意见认为党派选区操纵问题不应由法院介入；肯尼迪大法官同意结论，但暗示若能找到可操作的判定标准，仍有商榷余地。",
    },
  },
  {
    year: 2018,
    case: "Gill v. Whitford",
    side: "loss",
    summary: {
      en: "Wisconsin's gerrymandered map challenged using the efficiency gap. Court declines to rule on the merits, citing standing.",
      zh: "原告以「效率差距」挑战威斯康星州被操纵的选区图。法院以原告无诉讼资格为由，未对实质问题作出判决。",
    },
    quote: { en: "Sociological gobbledygook.", zh: "社会学胡言。" },
    quoteSource: {
      en: "Chief Justice Roberts, oral argument, on the efficiency-gap metric",
      zh: "首席大法官罗伯茨，庭辩中评价「效率差距」指标",
    },
  },
  {
    year: 2018,
    case: "Abbott v. Perez",
    side: "loss",
    summary: {
      en: "Texas redistricting upheld; Court takes a narrow view of intent in racial-gerrymander analysis.",
      zh: "德州的选区重划获维持；法院在族裔选区操纵的「意图」认定上采取了较狭窄的解释。",
    },
  },
  {
    year: 2019,
    case: "Rucho v. Common Cause",
    side: "loss",
    summary: {
      en: "Mathematicians introduce MCMC ensemble evidence showing North Carolina's maps were extreme statistical outliers. Court rules partisan gerrymandering claims are 'non-justiciable' &mdash; outside federal-court jurisdiction.",
      zh: "数学家以 MCMC 集合检验为证据，指出北卡选区图是极端的统计偏离样本。最高法院裁定党派选区操纵「不可裁判」——不属于联邦法院管辖范围。",
    },
    quote: {
      en: "Federal judges have no license to reallocate political power between the two major political parties.",
      zh: "联邦法官无权在两大政党之间重新分配政治权力。",
    },
    quoteSource: {
      en: "Chief Justice Roberts, majority opinion",
      zh: "首席大法官罗伯茨，多数意见",
    },
  },
  {
    year: 2023,
    case: "Allen v. Milligan",
    side: "win",
    summary: {
      en: "Alabama's congressional map struck down for diluting Black voting power under Section 2 of the Voting Rights Act. A rare recent win for plaintiffs in a redistricting case.",
      zh: "阿拉巴马的国会选区图依据《选举权法》第二条被推翻，理由是稀释了黑人选民的投票力。这是近年来选区案件中原告少有的胜利。",
    },
  },
  {
    year: 2026,
    case: "Louisiana v. Callais",
    side: "loss",
    summary: {
      en: "Recent ruling holds that race-conscious 'communities of interest' districting &mdash; long the principal route to minority representation &mdash; is unconstitutional. Sets the stage for further litigation.",
      zh: "最新裁决认定「以族裔为依据的利益共同体选区」——长期以来少数族裔获得代表权的主要途径——违宪。后续诉讼可期。",
    },
  },
];

export function initCourtTimeline(rootSelector) {
  const root = document.querySelector(rootSelector);
  if (!root) return;

  function build() {
    const lang = getLang();
    root.innerHTML = "";
    CASES.forEach(c => {
      const ev = document.createElement("article");
      ev.className = `court-event court-event--${c.side === "win" ? "win" : "loss"}`;
      const summary = c.summary[lang] || c.summary.en;
      const quote = c.quote ? (c.quote[lang] || c.quote.en) : null;
      const source = c.quoteSource ? (c.quoteSource[lang] || c.quoteSource.en) : null;
      ev.innerHTML = `
        <p class="court-event__year">${c.year}</p>
        <p class="court-event__case">${c.case}</p>
        <p class="court-event__summary">${summary}</p>
        ${quote ? `
          <blockquote class="court-event__quote">
            &ldquo;${quote}&rdquo;
            <span class="court-event__quote-source">&mdash; ${source}</span>
          </blockquote>
        ` : ""}
      `;
      root.appendChild(ev);
    });
  }

  build();
  window.addEventListener("i18n:change", build);
}
