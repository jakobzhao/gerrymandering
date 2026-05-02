// ============================================================
// Bilingual dictionary (English + 中文).
// Chinese translations are written, not auto-generated — the goal
// is for them to read as natural prose, not as substitutions.
// ============================================================

export const STRINGS = {
  en: {
    // Document
    "doc.title":      "Lines That Bind — Gerrymandering & the 2026 Midterms",
    "doc.html-lang":  "en",

    // Header / nav
    "nav.salamander": "Salamander",
    "nav.stealth":    "Stealth",
    "nav.midterm":    "Mid-Decade",
    "nav.math":       "Math",
    "nav.courts":     "Courts",
    "nav.paradox":    "Paradox",
    "nav.redesign":   "Redesign",
    "nav.menu":      "Sections",
    "header.brand":   "Lines That Bind",
    "header.lab":     "Humanistic GIS Laboratory",

    // Hero
    "hero.kicker":    "A visual essay &middot; May 2026",
    "hero.title":     "Lines<br/><em>That</em><br/>Bind",
    "hero.sub1":      "Five U.S. states redrew their congressional maps in the middle of the decade. Twelve more are debating it. The 2026 midterms will be fought on terrain that did not exist a year ago.",
    "hero.sub2":      "This is a visual essay about what gerrymandering does, why even mathematicians are not sure how to stop it, and what an alternative might look like.",
    "hero.cite":      "After Emily Riehl, &ldquo;To defeat gerrymandering, we must go back to the drawing board,&rdquo; <em>Science</em> 392(6797), 30 April 2026.",
    "hero.scroll":    "scroll &darr;",

    // UI helpers
    "ui.skip":        "Skip to first section",
    "ui.top":         "Back to top",
    "ui.menu.open":   "Open section menu",
    "ui.menu.close":  "Close section menu",

    // Act 1 — Salamander
    "act1.num":       "Act 1",
    "act1.title":     "A salamander, and its descendants",
    "act1.lede":      "In 1812, Massachusetts Governor Elbridge Gerry signed a redistricting bill that twisted one Boston-area senate district into the shape of a salamander. A newspaper merged his name with the creature, and a word entered the language. Two centuries later, the creature has many cousins.",
    "act1.caption":   "Each district above is real. Each one is, or was, a U.S. congressional district. The shape is not always the tell &mdash; we will return to that.",

    // Act 2 — Pack & Crack
    "act2.num":       "Act 2",
    "act2.title":     "Pack and Crack",
    "act2.lede1":     "The mechanics are simple. To weaken a voting bloc, you can <em>pack</em> them into a single district where they win by absurd margins, or <em>crack</em> them across many districts where they always come up just short. Comedian John Oliver compared this to seating obnoxious relatives at a wedding: one bad table, or one bad guest at every table.",
    "act2.lede2":     "Try it. Below are 25 voters. Sixty percent are blue, forty percent are red. Draw five districts. Decide who wins.",
    "act2.caption":   "Same voters, same statewide majority, four different outcomes. Maps are not neutral.",

    // Pack & Crack module
    "pc.preset.compact":      "Compact (by row)",
    "pc.preset.proportional": "Proportional",
    "pc.preset.bluePack":     "Blue gerrymander (crack reds)",
    "pc.preset.redGerry":     "Red gerrymander (crack blues)",
    "pc.desc.compact":        "Tidy horizontal districts. Looks fair on paper.",
    "pc.desc.proportional":   "Districts engineered so seats roughly track the 60/40 vote share.",
    "pc.desc.bluePack":       "Blue-leaning lines that never let reds reach 51% in any district.",
    "pc.desc.redGerry":       "Red-leaning lines that win three seats from a 40% minority.",
    "pc.instruction":         "Pick a way to draw five districts on the same 25 voters. Watch the seat count flip.",
    "pc.label.blueVoters":    "Blue voters",
    "pc.label.redVoters":     "Red voters",
    "pc.label.blueSeats":     "Blue seats won",
    "pc.label.redSeats":      "Red seats won",
    "pc.value.totalBlue":     "15 of 25 (60%)",
    "pc.value.totalRed":      "10 of 25 (40%)",
    "pc.verdict.4-1":         "Even a tidy map can over-represent the geographic majority.",
    "pc.verdict.3-2":         "Closest to the 60/40 statewide split.",
    "pc.verdict.5-0":         "Forty percent of voters get zero representation.",
    "pc.verdict.red":         "A minority of voters wins a majority of seats. This is what gerrymandering looks like at its purest.",

    // Act 3 — Mid-decade
    "act3.num":       "Act 3",
    "act3.title":     "The mid-decade wave",
    "act3.lede":      "Congressional maps are usually redrawn once a decade, after the census. In 2025 and 2026 that convention broke. Texas, California, Missouri, North Carolina, and Virginia approved new maps mid-cycle. Louisiana and Florida may follow. Ohio and Utah were stopped by courts.",
    "act3.caption":   "Each state tells its own story, but the pattern is unprecedented in modern American history.",
    "mm.legend.enacted_red":   "Enacted, Republican-favoring",
    "mm.legend.enacted_blue":  "Enacted, Democratic-favoring",
    "mm.legend.pending":       "Pending / under consideration",
    "mm.legend.blocked":       "Blocked or stalled",
    "mm.legend.court":         "Active in court",
    "mm.intro":                "Hover or tap a coloured state to read its story. Five states have enacted new maps mid-decade (Texas, California, Missouri, North Carolina, Virginia). Two states are actively in court (Louisiana, Utah). Three states tried and failed (Indiana, Kansas, Maryland).",
    "mm.field.what":           "What happened",
    "mm.field.who":            "Who benefits",
    "mm.field.key":            "Key date",
    "mm.field.cite":           "Source",

    // Act 4 — Math
    "act4.num":       "Act 4",
    "act4.title":     "How math sees what eyes cannot",
    "act4.lede":      "North Carolina's congressional map looks ordinary. No salamanders, no praying mantises. To detect the gerrymander you need numbers, and numbers come in three generations.",
    "math.s1.title":  "1 &middot; Compactness",
    "math.s1.body":   "The Polsby&ndash;Popper score compares a district's area to a circle of the same perimeter. A perfect circle scores 1. Long thin shapes score near 0. It catches salamanders. It misses everything else.",
    "math.s2.title":  "2 &middot; The efficiency gap",
    "math.s2.body":   "Every vote past 50% in a winning district is &ldquo;wasted.&rdquo; Every vote for the losing side is &ldquo;wasted.&rdquo; The efficiency gap is the difference between the two parties' wasted-vote totals. In 2018 Chief Justice John Roberts called it &ldquo;sociological gobbledygook.&rdquo;",
    "math.s3.title":  "3 &middot; The ensemble",
    "math.s3.body":   "Markov-chain Monte Carlo (MCMC) generates thousands of legal alternative maps for the same state. Plot how many seats one party would win in each. If the actual map sits at the extreme tail of the distribution, it is almost certainly engineered. North Carolina's 2012 and 2016 maps did exactly that.",
    "act4.caption":   "The third method is the strongest. The Supreme Court was unmoved.",

    // Act 5 — Courts
    "act5.num":       "Act 5",
    "act5.title":     "A short history of courts saying no",
    "act5.lede":      "Mathematicians can prove a map is rigged. The question of whether it is unconstitutional is something else.",
    "act5.caption":   "Detection is no longer the bottleneck. The bottleneck is what counts as harm.",

    // Act 6 — MA paradox
    "act6.num":       "Act 6 &middot; The pivot",
    "act6.title":     "Massachusetts has a problem the maps cannot fix",
    "act6.lede":      "For thirty years every member of Massachusetts's House delegation has been a Democrat. Massachusetts Republicans have routinely cast a third of the state's votes. They have won zero seats. No legislator drew this. The voters are simply too evenly mixed for any single-member district to land a Republican plurality.",
    "act6.caption":   "The problem is not the map. The problem is winner-take-all.",
    "ma.share.title":   "Statewide Republican vote share, U.S. House",
    "ma.share.body":    "From 1992 to 2024 Massachusetts Republicans averaged roughly a quarter of all votes cast for the House, dipping in landslide years and recovering in others. The line never reaches zero.",
    "ma.share.refline": "50% — winner-take-all threshold",
    "ma.seats.title":   "Republican seats won, U.S. House (out of 9 or 10)",
    "ma.seats.body":    "Across the same period, the seat count is a flat line at zero. Every Massachusetts House delegation in living memory has been entirely Democratic.",
    "ma.seats.refline": "9 seats total (10 before 2013)",
    "ma.seats.zero":    "zero",
    "ma.seats.zerosub": "Republican seats, every cycle",
    "ma.pivot":         "No legislator drew this. Massachusetts Republicans are simply too uniformly distributed for any single-member district to land a Republican plurality.<br/><strong>The problem is not the map.</strong>",

    // Act 7 — Redesign
    "act7.num":       "Act 7 &middot; Finale",
    "act7.title":     "Back to the drawing board",
    "act7.lede":      "The 2025 Fair Representation Act, introduced by Rep. Donald S. Boyer, proposes that states with multiple House seats consolidate them into multi-member districts and elect representatives by ranked choice. Maryland's eight single-member districts would become two: a five-seat district and a three-seat district. The threshold to win a seat would drop from 50% to about 17% (in a five-seat district) or 25% (in a three-seat). Communities of interest could elect their own representatives without anyone needing to draw a district shaped like them.",
    "act7.caption":   "No voting system is perfect &mdash; Arrow's theorem guarantees that. But a system need not be perfect to be better than the one it replaces.",
    "act7.epilogue.title": "Where this already works",
    "act7.epilogue.cambridge":  "<strong>Cambridge, Massachusetts</strong> &mdash; single transferable vote since 1941.",
    "act7.epilogue.eastpointe": "<strong>Eastpointe, Michigan</strong> &mdash; multi-member ranked choice for city council, settled under the Voting Rights Act in 2019.",
    "act7.epilogue.portland":   "<strong>Portland, Oregon</strong> &mdash; ranked-choice multi-member city council elections beginning 2024.",

    // RCV simulator
    "rcv.title":       "Imagine Maryland's 5-seat district",
    "rcv.body":        "Eight winner-take-all districts become two multi-member ones. The threshold to win a seat drops from a 50%+1 plurality to 1 / (seats + 1) of the vote. Move the sliders. Watch who wins.",
    "rcv.size.label":  "District size",
    "rcv.size.opt1":   "1 seat &mdash; today (winner-take-all)",
    "rcv.size.opt3":   "3 seats",
    "rcv.size.opt5":   "5 seats &mdash; Maryland's larger district",
    "rcv.size.opt7":   "7 seats",
    "rcv.factions":    "Faction support (auto-normalised to 100%)",
    "rcv.faction.dem":   "Democratic",
    "rcv.faction.rep":   "Republican",
    "rcv.faction.prog":  "Working Families",
    "rcv.faction.lib":   "Libertarian",
    "rcv.faction.green": "Green",
    "rcv.output.title": "Seat allocation",
    "rcv.tradeoff":     "Trade-off: your representative may live further from home, and Arrow&rsquo;s impossibility theorem guarantees no voting system is perfect. But none of the parties above need a district drawn in the shape of their support.",
    "rcv.threshold":    "Droop threshold = 1 / ({seats} + 1) = {pct}% of votes per seat",
    "rcv.summary.empty":   "No seats allocated. Adjust faction support to see allocations.",
    "rcv.summary.wta":     "<strong>Winner-take-all.</strong> {top} wins with {topPct}% of the vote. The {restPct}% who voted for someone else &mdash; including the {secondPct}% who preferred {second} &mdash; receive no representation.",
    "rcv.summary.minor":   "<strong>{list}.</strong> Minor parties win seats: {minor}.",
    "rcv.summary.major":   "<strong>{list}.</strong> At these support levels, only the major parties cross the threshold. Push a minor party above {pct}% to see them break through.",

    // Footer
    "footer.credit":   "A visual essay by the <a href=\"https://hgis.uw.edu/\" target=\"_blank\" rel=\"noopener\">Humanistic GIS Lab</a>, University of Washington.",
    "footer.sources":  "<strong>Primary source:</strong> Emily Riehl, &ldquo;To defeat gerrymandering, we must go back to the drawing board,&rdquo; <em>Science</em> 392(6797), 30 April 2026, doi:10.1126/science.aeg4298.<br/><strong>Mid-decade redistricting tracker:</strong> Voting Rights Lab, &ldquo;An Emerging Trend: Mid-Decade Redistricting,&rdquo; 24 April 2026.<br/><strong>MCMC ensembles:</strong> Duke Quantifying Gerrymandering Project (North Carolina, 2012/2016).<br/><strong>Election returns:</strong> MIT Election Data and Science Lab.<br/><strong>Boundaries:</strong> U.S. Census TIGER/Line 2024.",
    "footer.caveat":   "Every estimate on this page is a model, not a forecast. Numbers are bracketed by assumptions; see source code for details.",

    // Language toggle
    "lang.toggle.en": "EN",
    "lang.toggle.zh": "中文",
  },

  // ----------------------------------------------------------
  // 中文版本（自然中文，非机器翻译）
  // ----------------------------------------------------------
  zh: {
    "doc.title":      "画地为牢 — 选区操纵与 2026 年中期选举",
    "doc.html-lang":  "zh",

    "nav.salamander": "蝾螈",
    "nav.stealth":    "隐形",
    "nav.midterm":    "中期重划",
    "nav.math":       "数学",
    "nav.courts":     "法院",
    "nav.paradox":    "悖论",
    "nav.redesign":   "重设计",
    "nav.menu":       "目录",
    "header.brand":   "画地为牢",
    "header.lab":     "人文主义GIS实验室",

    "hero.kicker":    "2026 年中期选举观察 &middot; 5 月",
    "hero.title":     "画地<br/><em>为牢</em>",
    "hero.sub1":      "在本应平稳过渡的十年中段，美国已有五个州重新划定了国会选区，另有十二个州在讨论是否跟进。2026 年中期选举的胜负，将取决于一年前还不存在的政治版图。",
    "hero.sub2":      "选区操纵 (gerrymandering) 究竟做了什么？为何连数学家也难以阻止？它的替代方案，又可能是什么样？",
    "hero.cite":      "据 Emily Riehl 〈要击败选区操纵，我们必须回到绘图板〉，<em>Science</em> 392(6797)，2026 年 4 月 30 日。",
    "hero.scroll":    "下滑 &darr;",

    "ui.skip":        "跳到第一节",
    "ui.top":         "回到顶部",
    "ui.menu.open":   "展开章节目录",
    "ui.menu.close":  "收起章节目录",

    "act1.num":       "第一幕",
    "act1.title":     "蝾螈，与它的后代",
    "act1.lede":      "1812 年，马萨诸塞州州长埃尔布里奇·格里 (Elbridge Gerry) 签下一份选区重划法案，把波士顿一带的州参议员选区扭成了蝾螈的形状。一份报纸把他的姓和那只生物拼在一起——gerrymander，一个新词由此进入英语。两个世纪过去，这只蝾螈生出了不少远亲。",
    "act1.caption":   "上面每一个选区都真实存在过，都曾是美国国会选区的一部分。形状不一定是判断的依据——这一点我们稍后会回来讨论。",

    "act2.num":       "第二幕",
    "act2.title":     "压实，与切割",
    "act2.lede1":     "原理很简单。要削弱一个选民群体，你可以把他们<em>压实</em> (pack) 进一个选区——让他们以离谱的优势赢下唯一的一席；或者把他们<em>切割</em> (crack) 到许多选区里——让他们在每一处都差那么一点点。喜剧演员 John Oliver 比喻为安排婚宴座位：要么把讨厌的亲戚集中在同一桌，要么每一桌放一个让所有人都不开心。",
    "act2.lede2":     "试一下。下面有 25 位选民，蓝色占六成，红色占四成。把他们划成五个选区，看谁能赢得最多席位。",
    "act2.caption":   "同样的选民、同样的州内多数，四种截然不同的结果。地图从来不是中立的。",

    "pc.preset.compact":      "紧凑（按行划）",
    "pc.preset.proportional": "比例代表",
    "pc.preset.bluePack":     "蓝党操纵（切割红选民）",
    "pc.preset.redGerry":     "红党操纵（切割蓝选民）",
    "pc.desc.compact":        "整齐的横向选区，看上去公道。",
    "pc.desc.proportional":   "经过设计，让席位大致反映六四开的州内得票。",
    "pc.desc.bluePack":       "偏蓝的划法，让红色选民在任何一区都无法过半。",
    "pc.desc.redGerry":       "偏红的划法，让占四成的少数派赢下三个席位。",
    "pc.instruction":         "在同样的 25 位选民上选一种划法，看席位结果如何翻转。",
    "pc.label.blueVoters":    "蓝党选民",
    "pc.label.redVoters":     "红党选民",
    "pc.label.blueSeats":     "蓝党赢得席位",
    "pc.label.redSeats":      "红党赢得席位",
    "pc.value.totalBlue":     "25 中 15（60%）",
    "pc.value.totalRed":      "25 中 10（40%）",
    "pc.verdict.4-1":         "看似规整的地图，也会让地理多数派被过度代表。",
    "pc.verdict.3-2":         "最接近全州 60/40 的得票分布。",
    "pc.verdict.5-0":         "四成选民得到零席位的代表权。",
    "pc.verdict.red":         "少数派选民赢下多数席位。这就是选区操纵最纯粹的样子。",

    "act3.num":       "第三幕",
    "act3.title":     "中期重划的浪潮",
    "act3.lede":      "国会选区通常每十年才重画一次，紧随人口普查。2025 至 2026 年间，这一惯例被打破。德克萨斯、加利福尼亚、密苏里、北卡罗来纳、弗吉尼亚已在选举周期中段通过新地图。路易斯安那和佛罗里达可能跟进。俄亥俄与犹他被法院拦下。",
    "act3.caption":   "每个州都有自己的故事，但这种规模的中期重划，在现代美国史上前所未有。",
    "mm.legend.enacted_red":   "已通过，利共和党",
    "mm.legend.enacted_blue":  "已通过，利民主党",
    "mm.legend.pending":       "审议中",
    "mm.legend.blocked":       "受阻或搁置",
    "mm.legend.court":         "诉讼中",
    "mm.intro":                "把鼠标移到任何一个着色的州，可以读到它的故事。五个州已在中期完成新图（德州、加州、密苏里、北卡、弗吉尼亚）；两个州正在诉讼中（路易斯安那、犹他）；三个州尝试过、未能通过（印第安纳、堪萨斯、马里兰）。",
    "mm.field.what":           "发生了什么",
    "mm.field.who":            "谁受益",
    "mm.field.key":            "关键时间",
    "mm.field.cite":           "来源",

    "act4.num":       "第四幕",
    "act4.title":     "数学看见眼睛看不见的",
    "act4.lede":      "北卡罗来纳的国会选区图看上去很普通——没有蝾螈，没有祈祷螳螂。要识别其中的操纵，得靠数字，而数字有三代。",
    "math.s1.title":  "1 &middot; 紧凑度",
    "math.s1.body":   "Polsby&ndash;Popper 指数比较选区面积与同周长之圆的面积。完美的圆得 1，又长又细的形状趋近 0。它能抓住蝾螈，抓不住别的。",
    "math.s2.title":  "2 &middot; 效率差距",
    "math.s2.body":   "胜选区里超过 50% 的票算作&ldquo;浪费&rdquo;，败选区里所有的票也都算作&ldquo;浪费&rdquo;。效率差距 (efficiency gap) 即两党浪费票的差额。2018 年首席大法官罗伯茨在庭辩中称之为&ldquo;社会学胡言&rdquo;。",
    "math.s3.title":  "3 &middot; 集合检验",
    "math.s3.body":   "马尔可夫蒙特卡洛 (MCMC) 抽样为同一个州生成上千张合法的替代地图。把每张地图下某党可赢得的席位数画成直方图：如果实际地图落在分布的极端尾部，几乎可以断定它是被设计过的。北卡 2012、2016 两版选区图正是如此。",
    "act4.caption":   "第三种方法最有力。最高法院仍不为所动。",

    "act5.num":       "第五幕",
    "act5.title":     "法院说&ldquo;不&rdquo;的简史",
    "act5.lede":      "数学家可以证明一张地图是被操纵的；它是否违宪，则是另一回事。",
    "act5.caption":   "瓶颈不再是&ldquo;能不能查出来&rdquo;，而是&ldquo;算不算违宪伤害&rdquo;。",

    "act6.num":       "第六幕 &middot; 转折",
    "act6.title":     "马萨诸塞的难题，地图解决不了",
    "act6.lede":      "三十年来，马萨诸塞的国会代表团从未出现过一个共和党人。该州共和党选民占据全州投票的三成左右——他们没有赢下任何一席。这不是某个立法者画出来的：选民分布过于均匀，任何单议席选区都不可能让共和党人成为相对多数。",
    "act6.caption":   "问题不在地图。问题在&ldquo;赢者通吃&rdquo;本身。",
    "ma.share.title":   "马萨诸塞州共和党国会众议员选举得票率",
    "ma.share.body":    "1992 至 2024 年间，马萨诸塞共和党在国会众议员选举中平均能拿下大约四分之一的州内选票，在大败年份会跌、随后回升。这条线从未触及零。",
    "ma.share.refline": "50% — 赢者通吃门槛",
    "ma.seats.title":   "共和党赢得的国会席位（全州 9 或 10 席）",
    "ma.seats.body":    "同一时期，共和党所赢得的席位是一条平直的零线。马萨诸塞历届国会代表团，全部由民主党组成。",
    "ma.seats.refline": "全州共 9 席（2013 年前为 10 席）",
    "ma.seats.zero":    "零",
    "ma.seats.zerosub": "共和党席位，每一届",
    "ma.pivot":         "没有立法者画出这个结果。马萨诸塞的共和党选民散布得太均匀，以至任何单议席选区都无法让他们成为相对多数。<br/><strong>问题不在地图。</strong>",

    "act7.num":       "第七幕 &middot; 终章",
    "act7.title":     "回到绘图板",
    "act7.lede":      "2025 年由众议员 Donald S. Boyer 提出的《公平代表法案》(Fair Representation Act) 主张：拥有多个国会众议员席位的州，将单议席选区合并为多议席选区，由排序复选制 (RCV) 选举代表。马里兰州的八个单席选区，将合并为一个 5 席选区与一个 3 席选区。当选门槛由 50% 多数下降至 1/(席位+1)——5 席选区约 17%，3 席选区约 25%。任何&ldquo;利益共同体&rdquo;都可以选出自己的代表，而无需任何人为他们专门画一个形状奇特的选区。",
    "act7.caption":   "没有完美的投票制度——阿罗不可能性定理保证了这一点。但一个制度不必完美，也可以胜过它要替换的那个。",
    "act7.epilogue.title":      "已在运行的地方",
    "act7.epilogue.cambridge":  "<strong>马萨诸塞，剑桥市</strong> —— 自 1941 年起采用单一可转移投票制 (STV)。",
    "act7.epilogue.eastpointe": "<strong>密歇根，伊斯特波因特</strong> —— 在《选举权法》下诉讼和解后，2019 年起以多席位排序复选制选举市议会。",
    "act7.epilogue.portland":   "<strong>俄勒冈，波特兰</strong> —— 自 2024 年起以多席位排序复选制选举市议会。",

    "rcv.title":       "想象一下马里兰的五席选区",
    "rcv.body":        "把八个赢者通吃的单议席选区合并成两个多议席选区，当选门槛便由 50%+1 降为 1 /（席位 + 1）。拖动滑块，看看谁能赢。",
    "rcv.size.label":  "选区规模",
    "rcv.size.opt1":   "1 席 &mdash; 现行制度（赢者通吃）",
    "rcv.size.opt3":   "3 席",
    "rcv.size.opt5":   "5 席 &mdash; 马里兰较大的选区",
    "rcv.size.opt7":   "7 席",
    "rcv.factions":    "各派支持率（自动归一为 100%）",
    "rcv.faction.dem":   "民主党",
    "rcv.faction.rep":   "共和党",
    "rcv.faction.prog":  "劳动家庭党",
    "rcv.faction.lib":   "自由意志党",
    "rcv.faction.green": "绿党",
    "rcv.output.title": "席位分配",
    "rcv.tradeoff":     "代价：你的代表也许住得比从前远；阿罗不可能性定理也保证不存在完美的投票制度。但上述任何一派，都不再需要一个为他们量身定制的形状奇特的选区。",
    "rcv.threshold":    "Droop 门槛 = 1 / ({seats} + 1) = 每席 {pct}% 的选票",
    "rcv.summary.empty":   "尚未分配席位。调整支持率以查看分配结果。",
    "rcv.summary.wta":     "<strong>赢者通吃。</strong>{top} 以 {topPct}% 的得票率胜出。其余 {restPct}% 的选民——包括支持 {second} 的 {secondPct}%——得不到任何代表。",
    "rcv.summary.minor":   "<strong>{list}。</strong>有第三方党派赢得席位：{minor}。",
    "rcv.summary.major":   "<strong>{list}。</strong>在当前的支持率下，只有两大党跨过了门槛。把任意一个小党推到 {pct}% 以上，就能看到他们突围。",

    "footer.credit":   "由华盛顿大学<a href=\"https://hgis.uw.edu/\" target=\"_blank\" rel=\"noopener\">人文主义GIS实验室</a>出品。",
    "footer.sources":  "<strong>主要参考文献：</strong>Emily Riehl 〈要击败选区操纵，我们必须回到绘图板〉，<em>Science</em> 392(6797)，2026 年 4 月 30 日，doi:10.1126/science.aeg4298。<br/><strong>中期重划追踪：</strong>Voting Rights Lab〈一种新趋势：十年中段的选区重划〉，2026 年 4 月 24 日。<br/><strong>MCMC 集合数据：</strong>杜克大学量化选区操纵项目（北卡罗来纳，2012 / 2016）。<br/><strong>选举数据：</strong>MIT 选举数据科学实验室。<br/><strong>边界数据：</strong>美国人口普查局 TIGER/Line 2024。",
    "footer.caveat":   "本页所有数字都是模型的产物，而非预测。每一项估算都附带前提条件——具体可见源代码。",

    "lang.toggle.en": "EN",
    "lang.toggle.zh": "中文",
  },
};

// ------------------------------------------------------------

const KEY = "ltb.lang";

let current = (() => {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "en" || saved === "zh") return saved;
  } catch (e) {}
  // Default by browser language
  if (typeof navigator !== "undefined" && /^zh\b/i.test(navigator.language || "")) {
    return "zh";
  }
  return "en";
})();

export function getLang() { return current; }

export function setLang(lang) {
  if (lang !== "en" && lang !== "zh") return;
  current = lang;
  try { localStorage.setItem(KEY, lang); } catch (e) {}
  document.documentElement.lang = STRINGS[lang]["doc.html-lang"];
  document.title = stripHtml(STRINGS[lang]["doc.title"]);
  applyToDom();
  window.dispatchEvent(new CustomEvent("i18n:change", { detail: { lang } }));
}

// Translate a key, with optional {placeholder} substitution.
export function t(key, vars) {
  const dict = STRINGS[current] || STRINGS.en;
  let s = dict[key];
  if (s == null) s = STRINGS.en[key] || key;
  if (vars) {
    s = s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? vars[k] : ""));
  }
  return s;
}

// Walk the DOM and substitute every [data-i18n] element with the
// translated string. Honours data-i18n-attr="title" / "aria-label"
// when the translation should populate an attribute rather than text.
export function applyToDom() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key  = el.dataset.i18n;
    const attr = el.dataset.i18nAttr;
    const val  = t(key);
    if (attr) {
      el.setAttribute(attr, stripHtml(val));
    } else {
      el.innerHTML = val;
    }
  });
}

function stripHtml(s) {
  return String(s)
    .replace(/<[^>]*>/g, "")
    .replace(/&mdash;/g, "—")
    .replace(/&middot;/g, "·")
    .replace(/&darr;/g, "↓")
    .replace(/&ldquo;/g, "“")
    .replace(/&rdquo;/g, "”")
    .replace(/&ndash;/g, "–")
    .replace(/&amp;/g, "&");
}
