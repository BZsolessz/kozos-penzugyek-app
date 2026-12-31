/* === EXTRÁK & ESZKÖZÖK SUITE (100+ működő funkció) === */
const X_NOTE_KEY = "kp_x_note";
const X_WISH_KEY = "kp_x_wish";
const X_CHECK_KEY = "kp_x_check";
const X_TRIP_KEY = "kp_x_trip";
const X_PAYDAY_KEY = "kp_x_payday";
const X_DECIDE_KEY = "kp_x_decide";

const X_STATE = {
  tab: "calc", // calc | analytics | badges | tools | plan | fun
  search: "",
  calcOut: {},
  quizIdx: 0,
  quizScore: 0,
  quizDone: false,
  decideRes: "",
  challenge: "",
  tip: "",
  quote: "",
  pingMs: null,
  note: localStorage.getItem(X_NOTE_KEY) || "",
  wish: (() => { try { return JSON.parse(localStorage.getItem(X_WISH_KEY) || "[]"); } catch (e) { return []; } })(),
  check: (() => { try { return JSON.parse(localStorage.getItem(X_CHECK_KEY) || '[{"t":"Számlák átnézése","d":false},{"t":"Albérlet / rezsi ellenőrzése","d":false},{"t":"Mérőóra diktálás","d":false}]'); } catch (e) { return []; } })(),
  trip: (() => { try { return JSON.parse(localStorage.getItem(X_TRIP_KEY) || "[]"); } catch (e) { return []; } })(),
  payday: Number(localStorage.getItem(X_PAYDAY_KEY)) || 10,
  decideItems: localStorage.getItem(X_DECIDE_KEY) || "Pizza, Burger, Sushi, Tészta, Gyros, Saláta"
};

const X_TIPS = [
  "A 24 órás szabály: nagyobb nem létszükségleti vásárlás előtt várj egy napot.",
  "Állíts be automatikus félretételt fizetésnapra, ne csak a maradékot tedd félre.",
  "Nézd át negyedévente az előfizetéseket — a nem használtakat mondd le.",
  "A bevásárlólista csökkenti az impulzusvásárlásokat a boltban.",
  "Használd a 0 Ft-os napok kihívást: heti 2 nap amikor semmit nem költötök.",
  "Mindig egységárat (Ft/kg, Ft/l) hasonlíts össze akciónál.",
  "Tervezd meg előre a heti menüt, kevesebb lesz a food-rendelés.",
  "Tartsatok 3–6 havi kiadásnak megfelelő vészhelyzeti tartalékot.",
  "A nagyobb bevételek legalább 20%-a menjen célperselybe.",
  "Írjátok fel az apró napi költéseket is — ezekből áll össze a legnagyobb tétel.",
  "Rendezett közös elszámolás = kevesebb vita.",
  "Hétvégi programokat kombináljatok ingyenes szabadtéri ötletekkel.",
  "Mérőórák havi követésével időben látszik a váratlan fogyasztás-ugrás.",
  "Nagyobb műszaki cikknél mindig rögzítsétek a garancia lejáratát.",
  "Egy olcsóbb otthoni kávé évente akár 150–250 ezer Ft-ot is spórolhat.",
  "Sose vásárolj éhesen élelmiszerboltban.",
  "Készítsetek külön „öröm-keretet”, hogy bűntudat nélkül lehessen költeni.",
  "A hitel előtörlesztése gyakran a legjobb „biztos hozamú” befektetés.",
  "Nézzétek meg a hétvége vs hétköznap statisztikát — meglepő lehet!",
  "Közös cél = gyorsabb megtakarítás és több motiváció."
];

const X_CHALLENGES = [
  "7 napig nincs Wolt / Foodora rendelés",
  "Heti 3 teljesen 0 Ft-os nap",
  "Egy hétig csak otthoni kávé",
  "Adj el 1 felesleges dolgot otthonról",
  "Minden bevásárlás kizárólag listával",
  "Félretevés: 1 000 Ft minden 0 Ft-os nap után",
  "Egy előfizetés szüneteltetése 1 hónapra",
  "Készíts 3 napig ebédet munkába",
  "A hónapban 10%-kal kevesebb Élelmiszer kiadás",
  "Egy közös ingyenes randiötlet ezen a hétvégén",
  "Aprópénz-kihívás: tedd félre a kerekítést",
  "Kerüld a spontán trafik/nasi költést 5 napig"
];

const X_QUOTES = [
  "A pénz nem a cél, hanem a nyugalom eszköze.",
  "Kis lépésekkel is hatalmas célokat lehet elérni együtt.",
  "Nem az számít mennyit kerestek, hanem mennyit tartotok meg.",
  "A legjobb befektetés a saját nyugalmatok és időtök.",
  "Együtt tervezni a jövőt a legjobb csapatmunka.",
  "Minden megtakarított ezer forint egy darabka szabadság."
];

const X_QUIZ = [
  { q: "Mit jelent az 50/30/20 szabályban a 20%?", opts: ["Lakhatás", "Szórakozás", "Megtakarítás / hiteltörlesztés"], a: 2 },
  { q: "Mekkora az ideális vészhelyzeti tartalék?", opts: ["1 heti kiadás", "3–6 havi kiadás", "0 Ft"], a: 1 },
  { q: "Melyik a legbiztonságosabb alapelv költségvetésnél?", opts: ["Előbb félreteszek, aztán költök", "Ami marad, félreteszem", "Sosem írok fel semmit"], a: 0 },
  { q: "Mit jelent a magyar ÁFA leggyakoribb kulcsa?", opts: ["18%", "27%", "15%"], a: 1 },
  { q: "Mi segít leginkább a boltban?", opts: ["Éhesen menni", "Előre írt lista & egységár", "Csak akciót nézni"], a: 1 }
];

const X_AUTO_CAT_RULES = [
  { re: /lidl|aldi|spar|tesco|auchan|penny|coop|cba|reál|dm\b|rossmann|müller/i, cat: "Élelmiszer & Háztartás" },
  { re: /wolt|foodora|mcdonald|kfc|burger|pizza|kávé|starbucks|étterem|bisztró|randi|mozi/i, cat: "Étterem & Randi" },
  { re: /mol\b|omv|shell|orlen|benzin|dízel|tankol|parkol|autópálya|mosó|szerviz/i, cat: "Üzemanyag & Autó" },
  { re: /albérlet|lakbér|rezsi|villany|gáz|víz|digi|telekom|vodafone|yettel|internet/i, cat: "Lakhatás & Rezsi" },
  { re: /patika|gyógyszertár|benu|pingvin|gyógyszer|vitamin/i, cat: "Gyógyszertár" },
  { re: /trafik|dohány|cigi|iqos|heets|terea/i, cat: "Dohánybolt" },
  { re: /spotify|netflix|hbo|disney|youtube|icloud|google one|apple|chatgpt/i, cat: "Előfizetés" },
  { re: /ajándék|szülinap|karácsony|évforduló|virág/i, cat: "Ajándékozás" },
  { re: /mediamarkt|alza|emag|aqua|apple store|iphone|laptop|egér|billentyűzet/i, cat: "Tech & Vásárlás" }
];

const X_FX_RATES = { EUR: 405, USD: 380, GBP: 480, CHF: 430, PLN: 94, CZK: 16, RON: 81 };

function xNum(id) {
  const el = document.getElementById(id);
  const v = Number(String(el ? el.value : "").replace(",", "."));
  return Number.isFinite(v) ? v : 0;
}
function xSet(id, html) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = html;
}
function xMatchSearch(txt) {
  if (!X_STATE.search) return true;
  return txt.toLowerCase().includes(X_STATE.search.toLowerCase());
}

function renderExtrakSub() {
  const tabs = [
    ["calc", "🧮 Kalkulátor"],
    ["analytics", "📈 Elemzés"],
    ["badges", "🏆 Jelvények"],
    ["tools", "🛠️ Eszközök"],
    ["plan", "📝 Tervező"],
    ["fun", "🎲 Extrák"]
  ];
  let body = "";
  if (X_STATE.tab === "calc") body = xRenderCalcs();
  else if (X_STATE.tab === "analytics") body = xRenderAnalytics();
  else if (X_STATE.tab === "badges") body = xRenderBadges();
  else if (X_STATE.tab === "tools") body = xRenderTools();
  else if (X_STATE.tab === "plan") body = xRenderPlan();
  else body = xRenderFun();

  return `
    <div class="x-card stagger" style="--i:1;">
      <div class="x-title"><span>🚀 Labor &amp; Extrák <span class="badge ok">100+ funkció</span></span><button class="x-mini-btn" onclick="setTheme(state.theme==='light'?'aurora':'light')">${state.theme === "light" ? "🌙 Sötét" : "☀️ Világos"}</button></div>
      <div class="search-input-wrap" style="margin-bottom:8px;">
        <input type="text" placeholder="🔍 Keresés az eszközök között..." value="${escAttr(X_STATE.search)}" oninput="X_STATE.search=this.value; render();" style="padding-left:12px;" />
      </div>
      <div class="pills-row" style="margin-bottom:0;">
        ${tabs.map(([k, l]) => `<div class="pill rpl ${X_STATE.tab === k ? "active" : ""}" onclick="playSound('tab'); X_STATE.tab='${k}'; render();">${l}</div>`).join("")}
      </div>
    </div>
    ${body}
  `;
}

// === 1. KALKULÁTOROK (20 db) ===
function xRenderCalcs() {
  const cards = [
    ["kamatos", "📈 Kamatos kamat", `<div class="x-inline-bar"><input id="xc1p" type="number" placeholder="Induló Ft" value="500000"/><input id="xc1r" type="number" placeholder="%/év" value="7"/><input id="xc1y" type="number" placeholder="Év" value="5"/></div><button class="btn-secondary rpl" onclick="xCalcCompound()">Számol</button><div id="xo_compound"></div>`],
    ["hitel", "🏦 Hitel törlesztő", `<div class="x-inline-bar"><input id="xc2p" type="number" placeholder="Összeg Ft" value="5000000"/><input id="xc2r" type="number" placeholder="%/év" value="8"/><input id="xc2m" type="number" placeholder="Hó" value="60"/></div><button class="btn-secondary rpl" onclick="xCalcLoan()">Számol</button><div id="xo_loan"></div>`],
    ["elotorl", "⚡ Előtörlesztés", `<div class="x-inline-bar"><input id="xc3p" type="number" placeholder="Előtörl. Ft" value="500000"/><input id="xc3r" type="number" placeholder="%/év" value="8"/><input id="xc3y" type="number" placeholder="Év" value="5"/></div><button class="btn-secondary rpl" onclick="xCalcPrepay()">Számol</button><div id="xo_prepay"></div>`],
    ["afa", "🧾 ÁFA kalkulátor", `<div class="x-inline-bar"><input id="xc4a" type="number" placeholder="Összeg Ft" value="10000"/><select id="xc4r"><option value="27">27%</option><option value="18">18%</option><option value="5">5%</option></select></div><button class="btn-secondary rpl" onclick="xCalcVat()">Nettó ↔ Bruttó</button><div id="xo_vat"></div>`],
    ["ber", "💼 Nettó / Bruttó bér", `<div class="x-inline-bar"><input id="xc5a" type="number" placeholder="Bruttó Ft" value="600000"/></div><button class="btn-secondary rpl" onclick="xCalcSalary()">Számol (HU ~66.5%)</button><div id="xo_sal"></div>`],
    ["akcio", "🏷️ Kedvezmény / Akció", `<div class="x-inline-bar"><input id="xc6a" type="number" placeholder="Eredeti Ft" value="15000"/><input id="xc6p" type="number" placeholder="%" value="25"/></div><button class="btn-secondary rpl" onclick="xCalcDisc()">Számol</button><div id="xo_disc"></div>`],
    ["egysegar", "🛒 Egységár összehasonlító", `<div class="x-inline-bar"><input id="xc7a1" type="number" placeholder="Ár 1" value="1290"/><input id="xc7q1" type="number" placeholder="g/db" value="500"/></div><div class="x-inline-bar"><input id="xc7a2" type="number" placeholder="Ár 2" value="1990"/><input id="xc7q2" type="number" placeholder="g/db" value="1000"/></div><button class="btn-secondary rpl" onclick="xCalcUnit()">Melyik jobb?</button><div id="xo_unit"></div>`],
    ["borravalo", "🍽️ Borravaló & osztás", `<div class="x-inline-bar"><input id="xc8a" type="number" placeholder="Számla Ft" value="18500"/><input id="xc8p" type="number" placeholder="%" value="10"/><input id="xc8n" type="number" placeholder="Fő" value="2"/></div><button class="btn-secondary rpl" onclick="xCalcTip()">Számol</button><div id="xo_tip"></div>`],
    ["deviza", "🌍 Többdevizás váltó", `<div class="x-inline-bar"><input id="xc9a" type="number" placeholder="Összeg" value="50"/><select id="xc9c">${Object.keys(X_FX_RATES).map(c => `<option>${c}</option>`).join("")}</select></div><button class="btn-secondary rpl" onclick="xCalcFx()">Átváltás Ft-ra</button><div id="xo_fx"></div>`],
    ["utikoltseg", "⛽ Útiköltség osztó", `<div class="x-inline-bar"><input id="xc10km" type="number" placeholder="km" value="200"/><input id="xc10l" type="number" placeholder="L/100" value="6.5"/><input id="xc10p" type="number" placeholder="Ft/L" value="610"/><input id="xc10n" type="number" placeholder="Fő" value="2"/></div><button class="btn-secondary rpl" onclick="xCalcTrip()">Számol</button><div id="xo_trip"></div>`],
    ["nyaralas", "✈️ Nyaralás napi keret", `<div class="x-inline-bar"><input id="xc11b" type="number" placeholder="Keret Ft" value="400000"/><input id="xc11f" type="number" placeholder="FixFt" value="220000"/><input id="xc11d" type="number" placeholder="Nap" value="5"/></div><button class="btn-secondary rpl" onclick="xCalcVac()">Számol</button><div id="xo_vac"></div>`],
    ["tartalek", "🛡️ Vészhelyzeti tartalék", `<div class="x-inline-bar"><input id="xc12m" type="number" placeholder="Havi kiadás Ft" value="350000"/></div><button class="btn-secondary rpl" onclick="xCalcEmerg()">3 / 6 / 12 hó</button><div id="xo_emerg"></div>`],
    ["503020", "📊 50/30/20 szabály", `<div class="x-inline-bar"><input id="xc13i" type="number" placeholder="Havi bevétel Ft" value="700000"/></div><button class="btn-secondary rpl" onclick="xCalc503020()">Felosztás</button><div id="xo_503020"></div>`],
    ["inflacio", "📉 Infláció kalkulátor", `<div class="x-inline-bar"><input id="xc14a" type="number" placeholder="Összeg Ft" value="1000000"/><input id="xc14r" type="number" placeholder="%/év" value="4"/><input id="xc14y" type="number" placeholder="Év" value="5"/></div><button class="btn-secondary rpl" onclick="xCalcInfl()">Reálérték</button><div id="xo_infl"></div>`],
    ["hitelvs", "⚖️ Hitelre vs Készpénz", `<div class="x-inline-bar"><input id="xc15c" type="number" placeholder="Ár Ft" value="300000"/><input id="xc15t" type="number" placeholder="Havi Ft" value="30000"/><input id="xc15m" type="number" placeholder="Hó" value="12"/></div><button class="btn-secondary rpl" onclick="xCalcVs()">Összehasonlít</button><div id="xo_vs"></div>`],
    ["oradij", "⏱️ Hány óra munka?", `<div class="x-inline-bar"><input id="xc16a" type="number" placeholder="Termék Ft" value="50000"/><input id="xc16w" type="number" placeholder="Ft/óra" value="3000"/></div><button class="btn-secondary rpl" onclick="xCalcHours()">Számol</button><div id="xo_hrs"></div>`],
    ["posta", "📦 Postaköltség-osztó", `<div class="x-inline-bar"><input id="xc17s" type="number" placeholder="Posta Ft" value="2490"/><input id="xc17n" type="number" placeholder="Fő/Tétel" value="3"/></div><button class="btn-secondary rpl" onclick="xCalcPost()">Számol</button><div id="xo_post"></div>`],
    ["elofiz", "🔁 Előfizetés éves ára", `<div class="x-inline-bar"><input id="xc18m" type="number" placeholder="Havi Ft" value="3990"/></div><button class="btn-secondary rpl" onclick="xCalcSubYr()">1 / 5 év</button><div id="xo_sub"></div>`],
    ["szokas", "☕ Szokás költsége (kávé/cigi)", `<div class="x-inline-bar"><input id="xc19d" type="number" placeholder="Napi Ft" value="1500"/></div><button class="btn-secondary rpl" onclick="xCalcHabit()">1 / 5 / 10 év</button><div id="xo_habit"></div>`],
    ["celido", "🎯 Cél elérési ideje", `<div class="x-inline-bar"><input id="xc20t" type="number" placeholder="Cél Ft" value="1000000"/><input id="xc20m" type="number" placeholder="Havi Ft" value="80000"/></div><button class="btn-secondary rpl" onclick="xCalcGoalTime()">Számol</button><div id="xo_gtime"></div>`],
    ["unit", "📏 Mértékegység-átváltó", `<div class="x-inline-bar"><input id="xc21v" type="number" placeholder="Érték" value="10"/><select id="xc21t"><option value="kmtomi">km → mérföld</option><option value="mitokm">mérföld → km</option><option value="ltogal">L → gallon</option><option value="kgtolb">kg → font (lb)</option></select></div><button class="btn-secondary rpl" onclick="xCalcConv()">Átvált</button><div id="xo_conv"></div>`]
  ];
  return cards.filter(([, title]) => xMatchSearch(title)).map(([, title, html]) =>
    `<div class="x-card"><div class="x-title"><span>${title}</span></div>${html}</div>`
  ).join("") || `<div class="x-card x-sub">Nincs találat.</div>`;
}

function xCalcCompound() {
  const p = xNum("xc1p"), r = xNum("xc1r") / 100, y = xNum("xc1y");
  const tot = p * Math.pow(1 + r, y);
  xSet("xo_compound", `<div class="x-res tabular">Végösszeg: ${fmtNum(tot)} Ft<br>Hozam: +${fmtNum(tot - p)} Ft</div>`);
}
function xCalcLoan() {
  const p = xNum("xc2p"), rm = xNum("xc2r") / 100 / 12, m = xNum("xc2m");
  const pmt = rm === 0 ? p / Math.max(1, m) : (p * rm * Math.pow(1 + rm, m)) / (Math.pow(1 + rm, m) - 1);
  xSet("xo_loan", `<div class="x-res tabular">Havi részlet: ${fmtNum(pmt)} Ft<br>Összes visszafiz.: ${fmtNum(pmt * m)} Ft</div>`);
}
function xCalcPrepay() {
  const p = xNum("xc3p"), r = xNum("xc3r") / 100, y = xNum("xc3y");
  const saved = p * Math.pow(1 + r, y) - p;
  xSet("xo_prepay", `<div class="x-res tabular">Megtakarított kamat (becsült): ~${fmtNum(saved)} Ft</div>`);
}
function xCalcVat() {
  const a = xNum("xc4a"), r = xNum("xc4r") / 100;
  xSet("xo_vat", `<div class="x-res tabular">Nettó → Bruttó: ${fmtNum(a * (1 + r))} Ft<br>Bruttó → Nettó: ${fmtNum(a / (1 + r))} Ft</div>`);
}
function xCalcSalary() {
  const g = xNum("xc5a"), net = g * 0.665;
  xSet("xo_sal", `<div class="x-res tabular">Becsült nettó: ${fmtNum(net)} Ft<br>Levonás: ${fmtNum(g - net)} Ft (15% SZJA + 18,5% TB)</div>`);
}
function xCalcDisc() {
  const a = xNum("xc6a"), p = xNum("xc6p");
  xSet("xo_disc", `<div class="x-res tabular">Akciós ár: ${fmtNum(a * (1 - p / 100))} Ft<br>Spórolás: ${fmtNum(a * p / 100)} Ft</div>`);
}
function xCalcUnit() {
  const u1 = xNum("xc7a1") / Math.max(0.001, xNum("xc7q1"));
  const u2 = xNum("xc7a2") / Math.max(0.001, xNum("xc7q2"));
  const better = u1 < u2 ? "1. termék olcsóbb!" : u2 < u1 ? "2. termék olcsóbb!" : "Pont ugyanannyi!";
  xSet("xo_unit", `<div class="x-res tabular">1.: ${u1.toFixed(2)} Ft/egys. • 2.: ${u2.toFixed(2)} Ft/egys.<br><b>${better}</b></div>`);
}
function xCalcTip() {
  const a = xNum("xc8a"), p = xNum("xc8p"), n = Math.max(1, xNum("xc8n"));
  const tot = a * (1 + p / 100);
  xSet("xo_tip", `<div class="x-res tabular">Összesen: ${fmtNum(tot)} Ft (borravaló: ${fmtNum(a * p / 100)} Ft)<br>1 főre: ${fmtNum(tot / n)} Ft</div>`);
}
function xCalcFx() {
  const a = xNum("xc9a"), c = document.getElementById("xc9c").value, r = X_FX_RATES[c] || 400;
  xSet("xo_fx", `<div class="x-res tabular">${a} ${c} ≈ <b>${fmtNum(a * r)} Ft</b> (1 ${c} ≈ ${r} Ft)</div>`);
}
function xCalcTrip() {
  const km = xNum("xc10km"), l = xNum("xc10l"), p = xNum("xc10p"), n = Math.max(1, xNum("xc10n"));
  const tot = (km / 100) * l * p;
  xSet("xo_trip", `<div class="x-res tabular">Teljes: ${fmtNum(tot)} Ft • 1 főre: ${fmtNum(tot / n)} Ft</div>`);
}
function xCalcVac() {
  const rem = xNum("xc11b") - xNum("xc11f"), d = Math.max(1, xNum("xc11d"));
  xSet("xo_vac", `<div class="x-res tabular">Maradék: ${fmtNum(rem)} Ft<br>Napi költhető: <b>${fmtNum(rem / d)} Ft/nap</b></div>`);
}
function xCalcEmerg() {
  const m = xNum("xc12m");
  xSet("xo_emerg", `<div class="x-res tabular">3 hó: ${fmtNum(m * 3)} Ft<br>6 hó: ${fmtNum(m * 6)} Ft<br>12 hó: ${fmtNum(m * 12)} Ft</div>`);
}
function xCalc503020() {
  const i = xNum("xc13i");
  xSet("xo_503020", `<div class="x-res tabular">50% Alap: ${fmtNum(i * 0.5)} Ft<br>30% Vágyak: ${fmtNum(i * 0.3)} Ft<br>20% Tartalék: ${fmtNum(i * 0.2)} Ft</div>`);
}
function xCalcInfl() {
  const a = xNum("xc14a"), r = xNum("xc14r") / 100, y = xNum("xc14y");
  xSet("xo_infl", `<div class="x-res tabular">${y} év múlva mai értéken: ${fmtNum(a / Math.pow(1 + r, y))} Ft</div>`);
}
function xCalcVs() {
  const c = xNum("xc15c"), tot = xNum("xc15t") * xNum("xc15m");
  xSet("xo_vs", `<div class="x-res tabular">Hitel össz.: ${fmtNum(tot)} Ft<br>Túlfizetés: ${fmtNum(tot - c)} Ft</div>`);
}
function xCalcHours() {
  const w = Math.max(1, xNum("xc16w")), h = xNum("xc16a") / w;
  xSet("xo_hrs", `<div class="x-res tabular"><b>${h.toFixed(1)} óra</b> munka (~${(h / 8).toFixed(1)} munkanap)</div>`);
}
function xCalcPost() {
  const s = xNum("xc17s"), n = Math.max(1, xNum("xc17n"));
  xSet("xo_post", `<div class="x-res tabular">Fejenként / tételenként: ${fmtNum(s / n)} Ft</div>`);
}
function xCalcSubYr() {
  const m = xNum("xc18m");
  xSet("xo_sub", `<div class="x-res tabular">1 év: ${fmtNum(m * 12)} Ft • 5 év: ${fmtNum(m * 60)} Ft</div>`);
}
function xCalcHabit() {
  const d = xNum("xc19d");
  xSet("xo_habit", `<div class="x-res tabular">1 év: ${fmtNum(d * 365)} Ft<br>5 év: ${fmtNum(d * 365 * 5)} Ft<br>10 év: ${fmtNum(d * 365 * 10)} Ft</div>`);
}
function xCalcGoalTime() {
  const t = xNum("xc20t"), m = Math.max(1, xNum("xc20m")), mo = Math.ceil(t / m);
  xSet("xo_gtime", `<div class="x-res tabular">Kb. <b>${mo} hónap</b> (${(mo / 12).toFixed(1)} év)</div>`);
}
function xCalcConv() {
  const v = xNum("xc21v"), t = document.getElementById("xc21t").value;
  let out = "";
  if (t === "kmtomi") out = `${v} km = ${(v * 0.621371).toFixed(2)} mi`;
  else if (t === "mitokm") out = `${v} mi = ${(v * 1.60934).toFixed(2)} km`;
  else if (t === "ltogal") out = `${v} L = ${(v * 0.264172).toFixed(2)} gal`;
  else out = `${v} kg = ${(v * 2.20462).toFixed(2)} lb`;
  xSet("xo_conv", `<div class="x-res tabular">${out}</div>`);
}

// === 2. MÉLY ADATELEMZÉSEK (20 db) ===
function xGetDeepAnalytics() {
  const bev = state.rows.filter(r => r.kat.startsWith("Bevétel:"));
  const ki = state.rows.filter(r => !r.kat.startsWith("Bevétel:") && !KIZART_KATEGORIAK.includes(r.kat));
  const sumBev = bev.reduce((s, r) => s + r.osszeg, 0);
  const sumKi = ki.reduce((s, r) => s + r.osszeg, 0);
  const maxKi = [...ki].sort((a, b) => b.osszeg - a.osszeg)[0];
  const minKi = [...ki].filter(r => r.osszeg > 0).sort((a, b) => a.osszeg - b.osszeg)[0];
  const maxBev = [...bev].sort((a, b) => b.osszeg - a.osszeg)[0];
  const byMonth = {};
  state.rows.forEach(r => {
    const ym = r.datum.slice(0, 7);
    if (!/^\d{4}-\d{2}$/.test(ym)) return;
    if (!byMonth[ym]) byMonth[ym] = { bev: 0, ki: 0 };
    if (r.kat.startsWith("Bevétel:")) byMonth[ym].bev += r.osszeg;
    else if (!KIZART_KATEGORIAK.includes(r.kat)) byMonth[ym].ki += r.osszeg;
  });
  const mEntries = Object.entries(byMonth).map(([ym, v]) => ({ ym, ...v, net: v.bev - v.ki }));
  const mCount = Math.max(1, mEntries.length);
  const avgMBev = Math.round(sumBev / mCount);
  const avgMKi = Math.round(sumKi / mCount);
  const bestM = [...mEntries].sort((a, b) => b.net - a.net)[0];
  const worstM = [...mEntries].sort((a, b) => a.net - b.net)[0];
  const avgRate = sumBev > 0 ? Math.round(((sumBev - sumKi) / sumBev) * 100) : 0;
  const activeDays = new Set(ki.map(r => r.datum)).size;
  const dowNames = ["Vas", "Hét", "Kedd", "Sze", "Csüt", "Pén", "Szo"];
  const dowSum = [0, 0, 0, 0, 0, 0, 0];
  ki.forEach(r => { const d = new Date(r.datum + "T12:00:00").getDay(); if (!isNaN(d)) dowSum[d] += r.osszeg; });
  const maxDow = Math.max(1, ...dowSum);
  const merch = {};
  ki.forEach(r => { const n = r.megnev.split("|")[0].trim(); if (n) merch[n] = (merch[n] || 0) + 1; });
  const topMerch = Object.entries(merch).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const byYear = {};
  mEntries.forEach(m => {
    const y = m.ym.slice(0, 4);
    if (!byYear[y]) byYear[y] = { bev: 0, ki: 0 };
    byYear[y].bev += m.bev; byYear[y].ki += m.ki;
  });
  const zAll = ki.filter(r => r.ki === "Zsolt"), vAll = ki.filter(r => r.ki === "Vivien");
  const dates = state.rows.map(r => r.datum).filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d)).sort();
  const daysSinceFirst = dates.length ? Math.max(1, Math.ceil((Date.now() - new Date(dates[0] + "T00:00:00")) / 86400000)) : 1;
  return { sumBev, sumKi, maxKi, minKi, maxBev, avgMBev, avgMKi, bestM, worstM, avgRate, activeDays, mCount, dowNames, dowSum, maxDow, topMerch, byYear, zAll, vAll, daysSinceFirst };
}

function xRenderAnalytics() {
  const a = xGetDeepAnalytics();
  return `
    <div class="x-wrap-card">
      <div class="x-sub" style="color:#a7f3d0;">Összesített életút riport</div>
      <div class="x-wrap-big tabular">${fmtFt(a.sumBev - a.sumKi, true)}</div>
      <div class="x-sub tabular">↑ ${fmtCompact(a.sumBev)} • ↓ ${fmtCompact(a.sumKi)} • ${state.rows.length} tétel • ${a.daysSinceFirst} napja</div>
    </div>
    <div class="x-card">
      <div class="x-title"><span>📊 Rekordok &amp; Átlagok</span></div>
      <div class="x-row"><span>Legnagyobb kiadás</span><b class="tabular" style="color:var(--neg);">${a.maxKi ? `${fmtFt(a.maxKi.osszeg)}` : "—"}</b></div>
      <div class="x-row"><span>Legkisebb kiadás</span><b class="tabular">${a.minKi ? `${fmtFt(a.minKi.osszeg)}` : "—"}</b></div>
      <div class="x-row"><span>Legnagyobb bevétel</span><b class="tabular" style="color:var(--pos);">${a.maxBev ? `${fmtFt(a.maxBev.osszeg)}` : "—"}</b></div>
      <div class="x-row"><span>Átlag havi bevétel</span><b class="tabular">${fmtFt(a.avgMBev)}</b></div>
      <div class="x-row"><span>Átlag havi kiadás</span><b class="tabular">${fmtFt(a.avgMKi)}</b></div>
      <div class="x-row"><span>Legjobb hónap</span><b class="tabular" style="color:var(--pos);">${a.bestM ? `${a.bestM.ym} (${fmtCompact(a.bestM.net)})` : "—"}</b></div>
      <div class="x-row"><span>Leggyengébb hónap</span><b class="tabular" style="color:var(--neg);">${a.worstM ? `${a.worstM.ym} (${fmtCompact(a.worstM.net)})` : "—"}</b></div>
      <div class="x-row"><span>Átlag megtakarítási ráta</span><b class="tabular">${a.avgRate}%</b></div>
      <div class="x-row"><span>Aktív költési napok</span><b class="tabular">${a.activeDays} nap</b></div>
      <div class="x-row"><span>Átlag tételszám / hó</span><b class="tabular">${Math.round(state.rows.length / a.mCount)} db</b></div>
    </div>
    <div class="x-card">
      <div class="x-title"><span>📅 Hét napjai rangsor</span></div>
      ${a.dowNames.map((n, i) => `<div style="margin-bottom:5px;"><div style="display:flex; justify-content:space-between; font-size:0.72rem;"><span>${n}</span><b class="tabular">${fmtFt(a.dowSum[i])}</b></div><div class="x-bar-bg"><div class="x-bar-fill" style="width:${Math.round(a.dowSum[i] / a.maxDow * 100)}%;"></div></div></div>`).join("")}
    </div>
    <div class="x-card">
      <div class="x-title"><span>🏪 Top 5 leggyakoribb tétel</span></div>
      ${a.topMerch.map(([n, c]) => `<div class="x-row"><span>${escHtml(n)}</span><b class="tabular">${c}×</b></div>`).join("") || `<div class="x-sub">Nincs adat.</div>`}
    </div>
    <div class="x-card">
      <div class="x-title"><span>📆 Éves bontás</span></div>
      ${Object.entries(a.byYear).sort().reverse().map(([y, v]) => `<div class="x-row"><b>${y}</b><span class="tabular"><span style="color:var(--pos);">+${fmtCompact(v.bev)}</span> / <span style="color:var(--neg);">−${fmtCompact(v.ki)}</span></span></div>`).join("") || `<div class="x-sub">Nincs adat.</div>`}
    </div>
    <div class="x-card">
      <div class="x-title"><span>👥 Teljes időszaki Zsolt vs Vivien</span></div>
      <div class="x-row"><span>🟡 Zsolt (${a.zAll.length} db)</span><b class="tabular">${fmtFt(a.zAll.reduce((s, r) => s + r.osszeg, 0))}</b></div>
      <div class="x-row"><span>🟢 Vivien (${a.vAll.length} db)</span><b class="tabular">${fmtFt(a.vAll.reduce((s, r) => s + r.osszeg, 0))}</b></div>
      ${a.maxKi ? `<button class="btn-secondary rpl" onclick="openSheet('edit', ${a.maxKi.sheetRow})">🔍 Ugrás a legdrágább tételhez</button>` : ""}
    </div>
  `;
}

// === 3. JELVÉNYEK & KIHÍVÁSOK (15 db) ===
function xGetZeroStreak() {
  const spentDates = new Set(state.rows.filter(r => !r.kat.startsWith("Bevétel:") && !KIZART_KATEGORIAK.includes(r.kat)).map(r => r.datum));
  let streak = 0;
  const d = new Date();
  for (let i = 0; i < 60; i++) {
    const s = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (spentDates.has(s)) break;
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

function xRenderBadges() {
  const maYm = todayStr().slice(0, 7);
  const ms = getMonthStats(maYm);
  const fun = getFunStats(maYm, ms);
  const rate = ms.osszBev > 0 ? ((ms.osszBev - ms.osszKi) / ms.osszBev) * 100 : 0;
  const hasZ = state.rows.some(r => r.ki === "Zsolt");
  const hasV = state.rows.some(r => r.ki === "Vivien");
  const streak = xGetZeroStreak();
  const badges = [
    ["🌱", "Első lépés", state.rows.length >= 1],
    ["📘", "Rendszeres (25+)", state.rows.length >= 25],
    ["⭐", "Profik (100+)", state.rows.length >= 100],
    ["👑", "Legenda (250+)", state.rows.length >= 250],
    ["💚", "Takarékos", ms.netto > 0],
    ["🚀", "25%+ ráta", rate >= 25],
    ["🤝", "Csapatjáték", hasZ && hasV],
    ["🎯", "Célkitűző", getGoals().length >= 1],
    ["📐", "Tervező", Object.keys(getBudgetsMap()).length >= 1],
    ["🛡️", "Előrelátó", getWarranties().length >= 1],
    ["⛽", "Autószakértő", Boolean(getFuelStats())],
    ["✅", "Rendrakó", state.rows.some(r => r.kat === "Tartozás: Rendezve")],
    ["🎉", "0 Ft bajnok", (fun.zeroDays || 0) >= 3]
  ];
  const unlocked = badges.filter(b => b[2]).length;
  return `
    <div class="x-card">
      <div class="x-title"><span>🏆 Jelvények</span><span class="badge ok">${unlocked}/${badges.length}</span></div>
      <div class="x-badge-grid">
        ${badges.map(([i, n, ok]) => `<div class="x-badge-tile ${ok ? "unlocked" : ""}"><div class="x-badge-ico">${i}</div>${n}</div>`).join("")}
      </div>
    </div>
    <div class="x-card">
      <div class="x-title"><span>🔥 Kiadásmentes széria</span><b class="tabular" style="color:var(--pos);">${streak} nap</b></div>
      <button class="btn-secondary rpl" onclick="X_STATE.challenge=X_CHALLENGES[Math.floor(Math.random()*X_CHALLENGES.length)]; playSound('preset',2); render();">🎲 Új spórolási kihívás</button>
      ${X_STATE.challenge ? `<div class="x-res">💪 ${escHtml(X_STATE.challenge)}</div>` : ""}
    </div>
  `;
}

// === 4. ESZKÖZÖK & EXPORT (15 db) ===
function xExportFilteredCsv() {
  const esc = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const list = getNaploFiltered();
  const csv = "\uFEFF" + [["Dátum","Ki","Kategória","Megnevezés","Összeg"].map(esc).join(";"), ...list.map(r => [r.datum,r.ki,r.kat,r.megnev,r.osszeg].map(esc).join(";"))].join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
  const a = document.createElement("a"); a.href = url; a.download = `kozos-szurt-${todayStr()}.csv`; a.click(); URL.revokeObjectURL(url);
  showToast(`Szűrt CSV exportálva (${list.length} db)`);
}
function xCopyTsv() {
  const tsv = ["Dátum\tKi\tKategória\tMegnevezés\tÖsszeg", ...state.rows.map(r => `${r.datum}\t${r.ki}\t${r.kat}\t${r.megnev}\t${r.osszeg}`)].join("\n");
  navigator.clipboard?.writeText(tsv).then(() => showToast("TSV másolva vágólapra 📋")).catch(() => showToast("Másolási hiba"));
}
function xCopyMarkdown() {
  const a = xGetDeepAnalytics();
  const md = `# Közös Pénzügyek Riport (${todayStr()})\n- Tételek: ${state.rows.length}\n- Össz. bevétel: ${fmtFt(a.sumBev)}\n- Össz. kiadás: ${fmtFt(a.sumKi)}\n- Nettó: ${fmtFt(a.sumBev - a.sumKi, true)}\n- Átlag ráta: ${a.avgRate}%`;
  navigator.clipboard?.writeText(md).then(() => showToast("Markdown riport másolva 📝")).catch(() => showToast("Másolási hiba"));
}
function xImportJson(ev) {
  const file = ev.target.files && ev.target.files[0]; if (!file) return;
  const rd = new FileReader();
  rd.onload = () => {
    try {
      const obj = JSON.parse(String(rd.result));
      if (obj.settings) {
        const s = obj.settings;
        if (s.theme) { state.theme = s.theme; localStorage.setItem(THEME_KEY, s.theme); }
        if (s.fontSize) { state.fontSize = s.fontSize; localStorage.setItem(FONT_KEY, s.fontSize); }
        if (s.owner) { state.owner = s.owner; localStorage.setItem(OWNER_KEY, s.owner); }
        if (s.eurRate) { state.eurRate = s.eurRate; localStorage.setItem(EUR_RATE_KEY, String(s.eurRate)); }
        if (s.bigExpenseLimit) { state.bigExpenseLimit = s.bigExpenseLimit; localStorage.setItem(BIG_LIMIT_KEY, String(s.bigExpenseLimit)); }
        if (Array.isArray(s.customCats)) { state.customCats = s.customCats; localStorage.setItem(CUSTOM_CATS_KEY, JSON.stringify(s.customCats)); }
        if (Array.isArray(s.templates)) { state.templates = s.templates; localStorage.setItem(TPL_KEY, JSON.stringify(s.templates)); }
        if (Array.isArray(s.stars)) { state.stars = s.stars; localStorage.setItem(STARS_KEY, JSON.stringify(s.stars)); }
      }
      applyTheme(); playSound("success"); showToast("Beállítások visszaállítva ✅"); render();
    } catch (e) { playSound("error"); showToast("Hibás JSON fájl!"); }
  };
  rd.readAsText(file);
}
async function xPingApi() {
  const t0 = performance.now();
  try {
    const res = await fetch(getApiUrl(true));
    if (!res.ok) throw new Error("HTTP " + res.status);
    X_STATE.pingMs = Math.round(performance.now() - t0);
    playSound("refresh"); showToast(`API válasz: ${X_STATE.pingMs} ms`); render();
  } catch (e) { playSound("error"); showToast("API nem elérhető"); }
}
function xResetPrefs() {
  if (!confirm("Visszaállítod a helyi beállításokat? (A token megmarad.)")) return;
  [THEME_KEY, FONT_KEY, BIG_LIMIT_KEY, EUR_RATE_KEY, PRIVACY_KEY, SOUND_KEY, OWNER_KEY].forEach(k => localStorage.removeItem(k));
  state.theme = "aurora"; state.fontSize = "md"; state.bigExpenseLimit = 30000; state.eurRate = 405; state.privacyMode = false; state.soundOn = true;
  applyTheme(); showToast("Beállítások visszaállítva"); render();
}
function xRenderTools() {
  const emptyNames = state.rows.filter(r => !r.megnev).length;
  const zeroAmt = state.rows.filter(r => r.osszeg === 0 && !KIZART_KATEGORIAK.includes(r.kat)).length;
  const badDate = state.rows.filter(r => !/^\d{4}-\d{2}-\d{2}$/.test(r.datum)).length;
  const dupMap = {}; let dupCount = 0;
  state.rows.forEach(r => { const k = `${r.datum}|${r.megnev}|${r.osszeg}`; dupMap[k] = (dupMap[k] || 0) + 1; if (dupMap[k] === 2) dupCount++; });
  let lsBytes = 0; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); lsBytes += (localStorage.getItem(k) || "").length; }
  const isStandalone = window.matchMedia && window.matchMedia("(display-mode: standalone)").matches;
  return `
    <div class="x-card">
      <div class="x-title"><span>📤 Export &amp; Import</span></div>
      <div class="x-grid">
        <button class="btn-secondary rpl" style="margin:0;" onclick="xExportFilteredCsv()">📥 Szűrt CSV</button>
        <button class="btn-secondary rpl" style="margin:0;" onclick="xCopyTsv()">📋 TSV másolás</button>
        <button class="btn-secondary rpl" style="margin:0;" onclick="xCopyMarkdown()">📝 Markdown</button>
        <button class="btn-secondary rpl" style="margin:0;" onclick="window.print()">🖨️ Nyomtatás</button>
      </div>
      <label class="btn-secondary rpl" style="display:flex; align-items:center; justify-content:center; margin-top:4px;">📂 JSON beállítások importálása<input type="file" accept=".json" style="display:none;" onchange="xImportJson(event)"/></label>
    </div>
    <div class="x-card">
      <div class="x-title"><span>🔍 Adatminőség ellenőrző</span></div>
      <div class="x-row"><span>Potenciális duplikátumok</span><b class="tabular" style="color:${dupCount ? "var(--warn)" : "var(--pos)"};">${dupCount} db</b></div>
      <div class="x-row"><span>Furcsa/hiányzó dátumok</span><b class="tabular">${badDate} db</b></div>
      <div class="x-row"><span>Üres megnevezések</span><b class="tabular">${emptyNames} db</b></div>
      <div class="x-row"><span>0 Ft-os pénzforgalmi tételek</span><b class="tabular">${zeroAmt} db</b></div>
    </div>
    <div class="x-card">
      <div class="x-title"><span>⚙️ Rendszerállapot</span></div>
      <div class="x-row"><span>Hálózati állapot</span><b>${navigator.onLine ? "🟢 Online" : "🔴 Offline"}</b></div>
      <div class="x-row"><span>PWA mód</span><b>${isStandalone ? "✅ Telepítve" : "🌐 Böngészőben"}</b></div>
      <div class="x-row"><span>LocalStorage használat</span><b class="tabular">${(lsBytes / 1024).toFixed(1)} KB</b></div>
      <div class="x-row"><span>API válaszidő</span><b class="tabular">${X_STATE.pingMs !== null ? X_STATE.pingMs + " ms" : "—"}</b></div>
      <div class="x-grid" style="margin-top:8px; margin-bottom:0;">
        <button class="btn-secondary rpl" style="margin:0;" onclick="xPingApi()">📡 API Ping</button>
        <button class="btn-secondary rpl" style="margin:0;" onclick="xResetPrefs()">♻️ Alaphelyzet</button>
      </div>
    </div>
    <div class="x-card" style="text-align:center;">
      <div style="font-weight:800;">Közös Pénzügyek • v3.0</div>
      <div class="x-sub">100+ beépített funkció • Zsolt &amp; Vivien</div>
    </div>
  `;
}

// === 5. TERVEZŐ, JEGYZET, KÍVÁNSÁGLISTA (15 db) ===
function xSaveNote(v) { X_STATE.note = v; try { localStorage.setItem(X_NOTE_KEY, v); } catch (e) {} }
function xAddWish() {
  const n = (document.getElementById("xwName")?.value || "").trim();
  const p = parsePositiveAmount(document.getElementById("xwPrice")?.value) || 0;
  const pr = document.getElementById("xwPrio")?.value || "Közepes";
  if (!n) return;
  X_STATE.wish.push({ n, p, pr });
  localStorage.setItem(X_WISH_KEY, JSON.stringify(X_STATE.wish));
  playSound("success"); render();
}
function xDelWish(i) { X_STATE.wish.splice(i, 1); localStorage.setItem(X_WISH_KEY, JSON.stringify(X_STATE.wish)); playSound("tap"); render(); }
function xBuyWish(i) {
  const w = X_STATE.wish[i]; if (!w) return;
  state.ujTipus = "kiadas"; state.ujMegnev = w.n; state.ujOsszeg = w.p ? String(w.p) : "";
  xDelWish(i); openSheet("add");
}
function xAddCheck() {
  const t = (document.getElementById("xckText")?.value || "").trim(); if (!t) return;
  X_STATE.check.push({ t, d: false });
  localStorage.setItem(X_CHECK_KEY, JSON.stringify(X_STATE.check));
  playSound("tap"); render();
}
function xToggleCheck(i) { X_STATE.check[i].d = !X_STATE.check[i].d; localStorage.setItem(X_CHECK_KEY, JSON.stringify(X_STATE.check)); playSound("toggle"); render(); }
function xDelCheck(i) { X_STATE.check.splice(i, 1); localStorage.setItem(X_CHECK_KEY, JSON.stringify(X_STATE.check)); playSound("tap"); render(); }
function xAddTripItem() {
  const n = (document.getElementById("xtName")?.value || "").trim();
  const p = parsePositiveAmount(document.getElementById("xtPrice")?.value) || 0;
  if (!n) return;
  X_STATE.trip.push({ n, p });
  localStorage.setItem(X_TRIP_KEY, JSON.stringify(X_STATE.trip));
  playSound("tap"); render();
}
function xDelTrip(i) { X_STATE.trip.splice(i, 1); localStorage.setItem(X_TRIP_KEY, JSON.stringify(X_STATE.trip)); playSound("tap"); render(); }
function xSavePayday() {
  const d = Math.max(1, Math.min(31, Math.round(xNum("xPaydayInp") || 10)));
  X_STATE.payday = d; localStorage.setItem(X_PAYDAY_KEY, String(d)); showToast(`Fizetésnap: ${d}.`); render();
}
function xDaysToPayday() {
  const now = new Date();
  let target = new Date(now.getFullYear(), now.getMonth(), X_STATE.payday);
  if (target < new Date(now.getFullYear(), now.getMonth(), now.getDate())) target = new Date(now.getFullYear(), now.getMonth() + 1, X_STATE.payday);
  return Math.ceil((target - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
}
function xRenderPlan() {
  const wishSum = X_STATE.wish.reduce((s, w) => s + w.p, 0);
  const doneChk = X_STATE.check.filter(c => c.d).length;
  const chkPct = X_STATE.check.length ? Math.round(doneChk / X_STATE.check.length * 100) : 0;
  const tripSum = X_STATE.trip.reduce((s, t) => s + t.p, 0);
  const now = new Date();
  const yearEnd = Math.ceil((new Date(now.getFullYear(), 11, 31) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
  return `
    <div class="x-card">
      <div class="x-title"><span>⏳ Visszaszámlálók</span></div>
      <div class="x-row"><span>Következő fizetésnap (${X_STATE.payday}.)</span><b class="tabular" style="color:var(--pos);">${xDaysToPayday()} nap</b></div>
      <div class="x-row"><span>Év végéig hátralévő napok</span><b class="tabular">${yearEnd} nap</b></div>
      <div class="x-inline-bar"><input id="xPaydayInp" type="number" min="1" max="31" value="${X_STATE.payday}"/><button class="x-mini-btn" onclick="xSavePayday()">Mentés</button></div>
    </div>
    <div class="x-card">
      <div class="x-title"><span>🎁 Kívánságlista</span><b class="tabular">${fmtFt(wishSum)}</b></div>
      <div class="x-inline-bar"><input id="xwName" placeholder="Termék"/><input id="xwPrice" type="number" placeholder="Ft" style="width:90px; flex:none;"/><select id="xwPrio" style="width:96px; flex:none;"><option>Magas</option><option selected>Közepes</option><option>Alacsony</option></select><button class="x-mini-btn" onclick="xAddWish()">＋</button></div>
      ${X_STATE.wish.map((w, i) => `<div class="x-row"><span><b>${escHtml(w.n)}</b> <span class="x-sub">(${w.pr})</span></span><div style="display:flex; gap:5px; align-items:center;"><b class="tabular">${fmtCompact(w.p)}</b><button class="btn-sm" onclick="xBuyWish(${i})">Vesz</button><button class="x-mini-btn" onclick="xDelWish(${i})">✕</button></div></div>`).join("")}
    </div>
    <div class="x-card">
      <div class="x-title"><span>✅ Pénzügyi checklist</span><span class="badge ok">${chkPct}%</span></div>
      <div class="x-bar-bg" style="margin-bottom:8px;"><div class="x-bar-fill" style="width:${chkPct}%;"></div></div>
      <div class="x-inline-bar"><input id="xckText" placeholder="Új teendő..."/><button class="x-mini-btn" onclick="xAddCheck()">＋</button></div>
      ${X_STATE.check.map((c, i) => `<div class="x-row"><label style="display:flex; align-items:center; gap:8px; cursor:pointer;"><input type="checkbox" ${c.d ? "checked" : ""} onchange="xToggleCheck(${i})" style="width:18px; min-height:18px;"/><span style="${c.d ? "text-decoration:line-through; opacity:0.5;" : ""}">${escHtml(c.t)}</span></label><button class="x-mini-btn" onclick="xDelCheck(${i})">✕</button></div>`).join("")}
    </div>
    <div class="x-card">
      <div class="x-title"><span>🧳 Program / Utazás tervező</span><b class="tabular">${fmtFt(tripSum)} (${fmtCompact(tripSum / 2)}/fő)</b></div>
      <div class="x-inline-bar"><input id="xtName" placeholder="Tétel (pl. Szállás)"/><input id="xtPrice" type="number" placeholder="Ft" style="width:100px; flex:none;"/><button class="x-mini-btn" onclick="xAddTripItem()">＋</button></div>
      ${X_STATE.trip.map((t, i) => `<div class="x-row"><span>${escHtml(t.n)}</span><div style="display:flex; gap:6px; align-items:center;"><b class="tabular">${fmtFt(t.p)}</b><button class="x-mini-btn" onclick="xDelTrip(${i})">✕</button></div></div>`).join("")}
    </div>
    <div class="x-card">
      <div class="x-title"><span>🗒️ Közös gyors jegyzet</span></div>
      <textarea class="x-textarea" placeholder="Bármit írhattok ide, automatikusan mentődik..." oninput="xSaveNote(this.value)">${escHtml(X_STATE.note)}</textarea>
    </div>
  `;
}

// === 6. EXTRÁK, HANGPRÓBA, KVÍZ, DÖNTÉSKERÉK ===
function xDecide() {
  const txt = document.getElementById("xDecideInp")?.value || X_STATE.decideItems;
  X_STATE.decideItems = txt; localStorage.setItem(X_DECIDE_KEY, txt);
  const arr = txt.split(",").map(s => s.trim()).filter(Boolean);
  if (!arr.length) return;
  X_STATE.decideRes = arr[Math.floor(Math.random() * arr.length)];
  playSound("success"); burstParticles(); render();
}
function xAnswerQuiz(i) {
  const q = X_QUIZ[X_STATE.quizIdx];
  if (i === q.a) { X_STATE.quizScore++; playSound("success"); } else { playSound("error"); }
  if (X_STATE.quizIdx + 1 < X_QUIZ.length) X_STATE.quizIdx++; else X_STATE.quizDone = true;
  render();
}
function xRenderFun() {
  const q = X_QUIZ[X_STATE.quizIdx];
  return `
    <div class="x-card">
      <div class="x-title"><span>💡 Napi tipp &amp; idézet</span></div>
      <button class="btn-secondary rpl" style="margin-top:0;" onclick="X_STATE.tip=X_TIPS[Math.floor(Math.random()*X_TIPS.length)]; X_STATE.quote=X_QUOTES[Math.floor(Math.random()*X_QUOTES.length)]; playSound('preset',1); render();">Új tipp &amp; idézet</button>
      ${X_STATE.tip ? `<div class="x-res">💡 ${escHtml(X_STATE.tip)}<br><i style="color:var(--muted);">„${escHtml(X_STATE.quote)}”</i></div>` : ""}
    </div>
    <div class="x-card">
      <div class="x-title"><span>🔊 Hangpróba (Soundboard)</span></div>
      <div class="x-sound-grid">
        ${[["tap","Katt"],["tab","Fül"],["sheetOpen","Nyit"],["sheetClose","Zár"],["preset","Gomb"],["toggle","Kapcs"],["refresh","Frissít"],["success","Siker"],["delete","Töröl"]].map(([k, l]) => `<button class="x-sound-btn" onclick="playSound('${k}',2)">${l}</button>`).join("")}
      </div>
    </div>
    <div class="x-card">
      <div class="x-title"><span>🎡 Döntéskerék (Hol együnk?)</span></div>
      <input id="xDecideInp" value="${escAttr(X_STATE.decideItems)}" placeholder="Pizza, Burger, Sushi..." />
      <button class="btn-primary rpl" style="margin-top:8px;" onclick="xDecide()">Sorsolás!</button>
      ${X_STATE.decideRes ? `<div class="x-res" style="text-align:center; font-size:1rem;">🎉 ${escHtml(X_STATE.decideRes)}</div>` : ""}
    </div>
    <div class="x-card">
      <div class="x-title"><span>🧠 Pénzügyi kvíz</span><span class="badge ok">${X_STATE.quizScore}/${X_QUIZ.length}</span></div>
      ${X_STATE.quizDone
        ? `<div class="x-res">Kész! Eredmény: <b>${X_STATE.quizScore}/${X_QUIZ.length}</b></div><button class="btn-secondary rpl" onclick="X_STATE.quizIdx=0; X_STATE.quizScore=0; X_STATE.quizDone=false; render();">Újra</button>`
        : `<div style="font-size:0.84rem; font-weight:700; margin-bottom:8px;">${escHtml(q.q)}</div>` + q.opts.map((o, i) => `<button class="btn-secondary rpl" style="margin-top:6px;" onclick="xAnswerQuiz(${i})">${escHtml(o)}</button>`).join("")}
    </div>
  `;
}

// === GLOBÁLIS EXTRA HOOKOK (Auto-kat, mini számológép, billentyűparancsok, scroll-top, online/offline) ===
function xAutoDetectCat(text) {
  if (state.ujTipus !== "kiadas" || !text) return;
  for (const r of X_AUTO_CAT_RULES) {
    if (r.re.test(text) && state.ujKiKat !== r.cat) {
      state.ujKiKat = r.cat;
      document.querySelectorAll("#sheetRoot .cat-chip").forEach(el => {
        el.classList.toggle("active", el.dataset.cat === r.cat);
      });
      break;
    }
  }
}

document.addEventListener("input", (e) => {
  if (e.target && e.target.id === "inpMegnev") {
    xAutoDetectCat(e.target.value);
  }
});

// Billentyűparancsok (desktop)
document.addEventListener("keydown", (e) => {
  if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) {
    if (e.key === "Escape" && state.activeSheet) closeSheet();
    return;
  }
  if (e.key === "Escape" && state.activeSheet) closeSheet();
  else if (e.key.toLowerCase() === "n") openSheet("add");
  else if (e.key === "/") { e.preventDefault(); go("lista"); setTimeout(() => document.querySelector(".search-input-wrap input")?.focus(), 80); }
  else if (e.key === "1") go("home");
  else if (e.key === "2") go("stat");
  else if (e.key === "3") go("otthon");
  else if (e.key === "4") go("lista");
  else if (e.key.toLowerCase() === "p") togglePrivacy();
});

// Scroll to top gomb
const xTopBtn = document.createElement("button");
xTopBtn.className = "x-scroll-top";
xTopBtn.textContent = "↑";
xTopBtn.title = "Ugrás a tetejére";
xTopBtn.onclick = () => { playSound("tap"); window.scrollTo({ top: 0, behavior: "smooth" }); };
document.body.appendChild(xTopBtn);
window.addEventListener("scroll", () => {
  xTopBtn.classList.toggle("show", window.scrollY > 420);
}, { passive: true });

// Online / Offline figyelő
window.addEventListener("online", () => { state.isOffline = false; showToast("Újra online! 🟢"); loadData(); });
window.addEventListener("offline", () => { state.isOffline = true; showToast("Offline mód ⚠️"); updateSyncDot(); });
