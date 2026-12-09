/* 股票技術指標：圖表、互動文字與章節內容（三語）
   Loaded by stock-indicators.html after the indicator maths. */

/* ═══════════════════════════════════════════════════════════
   Diagrams
   ═══════════════════════════════════════════════════════════ */
function candle(x, o, h, l, c, Y, w) {
  const col = c >= o ? C_UP() : C_DN(), top = Y(Math.max(o, c)), bot = Y(Math.min(o, c));
  return `<line x1="${x}" x2="${x}" y1="${Y(h)}" y2="${Y(l)}" stroke="${col}" stroke-width="2"/>` +
         `<rect x="${x - w / 2}" y="${top}" width="${w}" height="${Math.max(2, bot - top)}" rx="2" fill="${col}"/>`;
}

function diaAnatomy() {
  const L = {
    title:{zh:'一根K棒的四個價格', en:'Four prices in one candle', fr:'Quatre prix dans une bougie'},
    up:{zh:'收盤 > 開盤：上漲K棒', en:'Close > open: rising candle', fr:'Clôture > ouverture : bougie haussière'},
    dn:{zh:'收盤 < 開盤：下跌K棒', en:'Close < open: falling candle', fr:'Clôture < ouverture : bougie baissière'},
    H:{zh:'最高價', en:'High', fr:'Plus haut'}, Lo:{zh:'最低價', en:'Low', fr:'Plus bas'},
    O:{zh:'開盤價', en:'Open', fr:'Ouverture'}, C:{zh:'收盤價', en:'Close', fr:'Clôture'},
    us:{zh:'上影線', en:'Upper shadow', fr:'Mèche haute'}, body:{zh:'實體', en:'Real body', fr:'Corps'},
    ls:{zh:'下影線', en:'Lower shadow', fr:'Mèche basse'},
    colTW:{zh:'目前配色：紅漲綠跌（台股慣例）', en:'Current colours: red up, green down (Taiwan convention)', fr:'Couleurs actuelles : rouge hausse, vert baisse (usage taïwanais)'},
    colIntl:{zh:'目前配色：綠漲紅跌（歐美慣例）', en:'Current colours: green up, red down (European and US convention)', fr:'Couleurs actuelles : vert hausse, rouge baisse (usage européen et américain)'},
  };
  const Y = v => 300 - v * 2.4, w = 46;
  const lbl = (x, y, txt, anchor, col = '#f1f5f9', cls = 'val') => `<text x="${x}" y="${y + 4}" class="${cls}" text-anchor="${anchor}" style="fill:${col}">${txt}</text>`;
  const lead = (x1, x2, y) => `<line x1="${x1}" x2="${x2}" y1="${y}" y2="${y}" stroke="#475569" stroke-dasharray="3 3"/>`;
  let s = `<text x="0" y="22" class="lab">${t(L.title)}</text>`;
  // rising
  const a = { x: 250, o: 40, h: 100, l: 15, c: 80 };
  s += candle(a.x, a.o, a.h, a.l, a.c, Y, w);
  [[a.h, L.H], [a.c, L.C], [a.o, L.O], [a.l, L.Lo]].forEach(([v, k]) => s += lead(110, a.x - w / 2 - 4, Y(v)) + lbl(104, Y(v), t(k), 'end'));
  s += lbl(a.x + w / 2 + 14, Y(90), t(L.us), 'start', '#94a3b8', 'sub') + lbl(a.x + w / 2 + 14, Y(60), t(L.body), 'start', C_UP()) + lbl(a.x + w / 2 + 14, Y(27), t(L.ls), 'start', '#94a3b8', 'sub');
  s += `<text x="${a.x}" y="${Y(0) + 26}" class="val" text-anchor="middle" style="fill:${C_UP()}">${t(L.up)}</text>`;
  // falling
  const b = { x: 680, o: 85, h: 96, l: 10, c: 35 };
  s += candle(b.x, b.o, b.h, b.l, b.c, Y, w);
  [[b.h, L.H], [b.o, L.O], [b.c, L.C], [b.l, L.Lo]].forEach(([v, k]) => s += lead(540, b.x - w / 2 - 4, Y(v)) + lbl(534, Y(v), t(k), 'end'));
  s += lbl(b.x + w / 2 + 14, Y(91), t(L.us), 'start', '#94a3b8', 'sub') + lbl(b.x + w / 2 + 14, Y(60), t(L.body), 'start', C_DN()) + lbl(b.x + w / 2 + 14, Y(22), t(L.ls), 'start', '#94a3b8', 'sub');
  s += `<text x="${b.x}" y="${Y(0) + 26}" class="val" text-anchor="middle" style="fill:${C_DN()}">${t(L.dn)}</text>`;
  s += `<text x="900" y="22" class="sub" text-anchor="end">${t(upRed() ? L.colTW : L.colIntl)}</text>`;
  return `<svg class="dg" viewBox="0 0 900 340" role="img" aria-label="${t(L.title)}">${s}</svg>`;
}

function diaPatterns() {
  const P = [
    { n:{zh:'長紅K', en:'Long bullish', fr:'Grande haussière'}, b:'+', c:[[20,88,16,85]] },
    { n:{zh:'長黑K', en:'Long bearish', fr:'Grande baissière'}, b:'-', c:[[85,88,15,18]] },
    { n:{zh:'十字線', en:'Doji', fr:'Doji'}, b:'=', c:[[52,82,24,52.6]] },
    { n:{zh:'錘子線', en:'Hammer', fr:'Marteau'}, b:'+', c:[[66,74,18,72]] },
    { n:{zh:'流星線', en:'Shooting star', fr:'Étoile filante'}, b:'-', c:[[34,84,26,28]] },
    { n:{zh:'多頭吞噬', en:'Bullish engulfing', fr:'Avalement haussier'}, b:'+', c:[[56,59,40,42],[38,74,36,70]] },
    { n:{zh:'空頭吞噬', en:'Bearish engulfing', fr:'Avalement baissier'}, b:'-', c:[[44,62,42,60],[64,66,26,30]] },
    { n:{zh:'晨星', en:'Morning star', fr:'Étoile du matin'}, b:'+', c:[[82,84,46,49],[38,43,30,36],[42,80,40,77]] },
  ];
  const B = { '+':{zh:'偏多', en:'bullish', fr:'haussier'}, '-':{zh:'偏空', en:'bearish', fr:'baissier'}, '=':{zh:'多空猶豫', en:'indecision', fr:'indécision'} };
  const title = {zh:'常見的K線型態', en:'Common candlestick patterns', fr:'Figures de chandeliers courantes'};
  const cw = 120, Y = v => 200 - v * 1.5;
  let s = `<text x="0" y="22" class="lab">${t(title)}</text>`;
  P.forEach((p, i) => {
    const x0 = i * cw, k = p.c.length, gap = 26, mid = x0 + cw / 2;
    s += `<rect x="${x0 + 4}" y="40" width="${cw - 8}" height="196" rx="10" fill="#0f172a" fill-opacity="0.6" stroke="#1e293b"/>`;
    p.c.forEach((c, j) => s += candle(mid + (j - (k - 1) / 2) * gap, c[0], c[1], c[2], c[3], Y, 16));
    const col = p.b === '+' ? C_UP() : p.b === '-' ? C_DN() : '#cbd5e1';
    s += `<text x="${mid}" y="${258}" class="val" text-anchor="middle">${t(p.n)}</text>`;
    s += `<text x="${mid}" y="${276}" class="sub" text-anchor="middle" style="fill:${col};font-weight:800">${t(B[p.b])}</text>`;
  });
  return `<svg class="dg" viewBox="0 0 960 290" role="img" aria-label="${t(title)}">${s}</svg>`;
}

function diaChartPatterns() {
  const L = {
    title:{zh:'價格型態：先畫線，再等確認', en:'Chart patterns: draw the line, then wait for confirmation', fr:'Figures chartistes : tracer la ligne, puis attendre la confirmation'},
    hs:{zh:'頭肩頂', en:'Head and shoulders', fr:'Épaule-tête-épaule'},
    w:{zh:'W 底（雙重底）', en:'Double bottom (W)', fr:'Double creux (W)'},
    box:{zh:'箱型突破＋量增', en:'Range breakout on volume', fr:'Sortie de range avec volume'},
    gap:{zh:'跳空缺口', en:'Gap', fr:'Gap (écart)'},
    neck:{zh:'頸線', en:'neckline', fr:'ligne de cou'},
    res:{zh:'壓力', en:'resistance', fr:'résistance'}, sup:{zh:'支撐', en:'support', fr:'support'},
    gp:{zh:'缺口', en:'gap', fr:'gap'},
  };
  const pw = 225, top = 50, ph = 170;
  const frame = (i, ttl) => `<rect x="${i * pw + 4}" y="${top - 12}" width="${pw - 8}" height="${ph + 46}" rx="10" fill="#0f172a" fill-opacity="0.6" stroke="#1e293b"/>` +
    `<text x="${i * pw + pw / 2}" y="${top + ph + 56}" class="val" text-anchor="middle">${t(ttl)}</text>`;
  const mk = i => ({ X: x => i * pw + 22 + x / 10 * (pw - 44), Y: y => top + ph - y / 10 * (ph - 10) });
  const poly = (pts, m, col = '#e2e8f0') => `<path d="${pts.map((p, j) => (j ? 'L' : 'M') + m.X(p[0]).toFixed(1) + ' ' + m.Y(p[1]).toFixed(1)).join(' ')}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linejoin="round"/>`;
  const hl = (y, m, col, txt, left) => `<line x1="${m.X(0)}" x2="${m.X(10)}" y1="${m.Y(y)}" y2="${m.Y(y)}" stroke="${col}" stroke-dasharray="6 4" stroke-width="1.6"/><text x="${left ? m.X(0) : m.X(10)}" y="${m.Y(y) - 6}" class="sub" text-anchor="${left ? 'start' : 'end'}" style="fill:${col}">${txt}</text>`;
  let s = `<text x="0" y="22" class="lab">${t(L.title)}</text>`;
  // head and shoulders
  let m = mk(0); s += frame(0, L.hs) + hl(4.5, m, '#f87171', t(L.neck));
  s += poly([[0,2.5],[1.5,6],[2.6,4.5],[4.4,8.8],[5.9,4.5],[7.4,6.2],[8.4,4.5],[10,1.4]], m);
  s += `<path d="M${m.X(9.2)} ${m.Y(3.6)} l0 18 m-5 -6 l5 6 l5 -6" stroke="#f87171" stroke-width="2" fill="none"/>`;
  // double bottom
  m = mk(1); s += frame(1, L.w) + hl(6, m, '#4ade80', t(L.neck), true);
  s += poly([[0,8.4],[2,2.4],[4,6],[6,2.6],[8,6],[10,9]], m);
  s += `<path d="M${m.X(8.9)} ${m.Y(7.2)} l0 -18 m-5 6 l5 -6 l5 6" stroke="#4ade80" stroke-width="2" fill="none"/>`;
  // range breakout with volume bars
  m = mk(2); s += frame(2, L.box) + hl(6.6, m, '#f87171', t(L.res)) + hl(3.6, m, '#4ade80', t(L.sup));
  s += poly([[0,3.8],[1,6.4],[2,3.8],[3,6.4],[4,3.7],[5,6.3],[6,4],[7,6.2],[8,8.2],[10,9.4]], m);
  [1,1.2,.9,1.1,1,.8,1.1,.9,3.2,2.2,1.6].forEach((v, j) => { const x = m.X(j * 0.95 + 0.1);
    s += `<rect x="${x - 4}" y="${m.Y(0) - v * 9}" width="8" height="${v * 9}" fill="#67e8f9" fill-opacity="${j === 8 ? 0.9 : 0.35}"/>`; });
  // gap
  m = mk(3); s += frame(3, L.gap);
  const cs = [[2,3,1.6,2.8],[2.8,3.6,2.5,3.4],[3.4,3.8,2.9,3.1],[3.1,4.2,3,4],[5.4,6.6,5.2,6.4],[6.4,7.2,6,7],[7,8,6.7,7.8]];
  const Ym = y => m.Y(y);
  cs.forEach((c, j) => s += candle(m.X(0.7 + j * 1.35), c[0], c[1], c[2], c[3], Ym, 14));
  s += `<rect x="${m.X(4.75)}" y="${m.Y(5.2)}" width="${m.X(6.1) - m.X(4.75)}" height="${m.Y(4.2) - m.Y(5.2)}" fill="#facc15" fill-opacity="0.18" stroke="#facc15" stroke-dasharray="4 3"/>`;
  s += `<text x="${m.X(4.75) - 6}" y="${m.Y(4.7) + 4}" class="sub" text-anchor="end" style="fill:#facc15;font-weight:800">${t(L.gp)}</text>`;
  return `<svg class="dg" viewBox="0 0 900 300" role="img" aria-label="${t(L.title)}">${s}</svg>`;
}

function diaDivergence() {
  const L = {
    title:{zh:'頂背離：價格創新高，指標卻沒有', en:'Bearish divergence: price makes a new high, the indicator does not', fr:'Divergence baissière : le prix fait un plus haut, pas l’indicateur'},
    p:{zh:'股價', en:'Price', fr:'Prix'}, r:{zh:'RSI', en:'RSI', fr:'RSI'},
    hh:{zh:'更高的高點', en:'higher high', fr:'plus haut plus élevé'}, lh:{zh:'更低的高點', en:'lower high', fr:'plus haut plus bas'},
    note:{zh:'上漲動能減弱的警訊，不是賣出訊號本身；等價格跌破支撐或均線再確認。', en:'A warning that momentum is fading, not a sell signal in itself; wait for price to break support or a moving average.', fr:'Un signal d’essoufflement, pas un ordre de vente : attendez que le prix casse un support ou une moyenne mobile.'},
  };
  const W = 900, X = x => 70 + x / 10 * 700;
  const pr = [[0,3],[1.5,5],[2.5,6.8],[3.5,5.2],[4.5,4.6],[5.5,6],[6.5,7.6],[7.5,6],[8.5,4.8],[10,3.2]];
  const rs = [[0,45],[1.5,62],[2.5,78],[3.5,60],[4.5,50],[5.5,58],[6.5,66],[7.5,52],[8.5,42],[10,35]];
  const Yp = v => 190 - v * 18, Yr = v => 350 - v * 1.4;
  const curve = (pts, Y, col) => { let d = `M${X(pts[0][0])} ${Y(pts[0][1])}`;
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], mx = (X(a[0]) + X(b[0])) / 2;
      d += ` C${mx} ${Y(a[1])} ${mx} ${Y(b[1])} ${X(b[0])} ${Y(b[1])}`; }
    return `<path d="${d}" fill="none" stroke="${col}" stroke-width="2.6"/>`; };
  let s = `<text x="0" y="22" class="lab">${t(L.title)}</text>`;
  s += `<text x="60" y="${Yp(7)}" class="val" text-anchor="end">${t(L.p)}</text><text x="60" y="${Yr(60)}" class="val" text-anchor="end">${t(L.r)}</text>`;
  [70, 30].forEach(v => s += `<line x1="${X(0)}" x2="${X(10)}" y1="${Yr(v)}" y2="${Yr(v)}" class="grid"/><text x="${X(10) + 8}" y="${Yr(v) + 4}" class="sub">${v}</text>`);
  s += curve(pr, Yp, '#e2e8f0') + curve(rs, Yr, '#e879f9');
  s += `<line x1="${X(2.5)}" y1="${Yp(6.8)}" x2="${X(6.5)}" y2="${Yp(7.6)}" stroke="#facc15" stroke-width="2" stroke-dasharray="6 4"/>`;
  s += `<line x1="${X(2.5)}" y1="${Yr(78)}" x2="${X(6.5)}" y2="${Yr(66)}" stroke="#facc15" stroke-width="2" stroke-dasharray="6 4"/>`;
  [[2.5, Yp(6.8)], [6.5, Yp(7.6)], [2.5, Yr(78)], [6.5, Yr(66)]].forEach(([x, y]) => s += `<circle cx="${X(x)}" cy="${y}" r="5" fill="#facc15"/>`);
  s += `<text x="${X(6.5) + 12}" y="${Yp(7.6) - 6}" class="val" style="fill:#facc15">↗ ${t(L.hh)}</text>`;
  s += `<text x="${X(6.5) + 12}" y="${Yr(66) - 8}" class="val" style="fill:#facc15">↘ ${t(L.lh)}</text>`;
  s += `<text x="${X(0)}" y="392" class="sub">${t(L.note)}</text>`;
  return `<svg class="dg" viewBox="0 0 ${W} 400" role="img" aria-label="${t(L.title)}">${s}</svg>`;
}

const DIA = { anatomy: diaAnatomy, patterns: diaPatterns, chart: diaChartPatterns, divergence: diaDivergence };

/* ═══════════════════════════════════════════════════════════
   Lab and calculator strings
   ═══════════════════════════════════════════════════════════ */
const LABTXT = {
  ma:{zh:'均線 5／20／60', en:'MA 5 / 20 / 60', fr:'MM 5 / 20 / 60'},
  bb:{zh:'布林通道', en:'Bollinger Bands', fr:'Bandes de Bollinger'},
  sig:{zh:'標出 MA5／MA20 交叉', en:'Mark MA5 / MA20 crosses', fr:'Marquer les croisements MM5 / MM20'},
  oscL:{zh:'副圖', en:'Lower pane', fr:'Panneau bas'},
  osc:{ kd:{zh:'KD (9,3,3)', en:'Stochastic KD (9,3,3)', fr:'Stochastique KD (9,3,3)'},
        rsi:{zh:'RSI (14)', en:'RSI (14)', fr:'RSI (14)'},
        macd:{zh:'MACD (12,26,9)', en:'MACD (12,26,9)', fr:'MACD (12,26,9)'} },
  colTW:{zh:'紅漲綠跌', en:'Red up / green down', fr:'Rouge hausse / vert baisse'},
  colIntl:{zh:'綠漲紅跌', en:'Green up / red down', fr:'Vert hausse / rouge baisse'},
  newMkt:{zh:'換一檔隨機股票', en:'New random stock', fr:'Nouvelle action aléatoire'},
  replay:{zh:'回放：遮住未來', en:'Replay: hide the future', fr:'Rejouer : masquer le futur'},
  step:{zh:'下一根', en:'Next bar', fr:'Barre suivante'},
  day:{zh:'第', en:'Day', fr:'Jour'},
  o:{zh:'開', en:'O', fr:'O'}, h:{zh:'高', en:'H', fr:'H'}, l:{zh:'低', en:'L', fr:'B'}, c:{zh:'收', en:'C', fr:'C'},
  vol:{zh:'量', en:'Vol', fr:'Vol'}, lots:{zh:'張', en:'lots', fr:'lots'},
  aria:{zh:'互動K線圖', en:'Interactive candlestick chart', fr:'Graphique en chandeliers interactif'},
  note:{zh:'價格是用固定亂數產生的模擬走勢（有趨勢段、盤整段，大漲大跌時量會放大），不是任何真實股票。所有均線、布林通道、KD、RSI、MACD 都依本頁第十章的公式即時計算。滑鼠移到圖上可看當天數值；▲ 為 MA5 上穿 MA20（黃金交叉），▼ 為下穿（死亡交叉）。',
        en:'Prices come from a seeded random walk with trending and ranging phases, and volume swells on big moves. It is not any real stock. Every moving average, band, KD, RSI and MACD value is computed live with the formulas in chapter 10. Hover to read a day’s values; ▲ marks MA5 crossing above MA20 (golden cross), ▼ crossing below (death cross).',
        fr:'Les prix viennent d’une marche aléatoire à graine fixe, avec des phases de tendance et de range, et un volume qui gonfle lors des grands mouvements. Ce n’est aucune action réelle. Moyennes, bandes, KD, RSI et MACD sont calculés en direct avec les formules du chapitre 10. Survolez pour lire les valeurs ; ▲ marque la MM5 qui passe au-dessus de la MM20 (croisement doré), ▼ en dessous (croix de la mort).'},
};

const CALCTXT = {
  cap:{zh:'總資金', en:'Account size', fr:'Capital total'},
  risk:{zh:'單筆最多虧損 (%)', en:'Max risk per trade (%)', fr:'Risque max par position (%)'},
  entry:{zh:'進場價', en:'Entry price', fr:'Prix d’entrée'},
  stop:{zh:'停損價', en:'Stop price', fr:'Prix du stop'},
  target:{zh:'目標價', en:'Target price', fr:'Objectif'},
  disc:{zh:'手續費折數（0.6＝六折）', en:'Broker fee discount (0.6 = 40% off)', fr:'Remise sur frais (0,6 = −40 %)'},
  minFee:{zh:'手續費最低收費', en:'Minimum fee', fr:'Frais minimum'},
  tax:{zh:'賣出交易稅 (%)', en:'Tax on sale (%)', fr:'Taxe à la vente (%)'},
  oRisk:{zh:'這筆最多可以虧', en:'Money at risk', fr:'Montant risqué'},
  oShares:{zh:'建議股數', en:'Shares to buy', fr:'Nombre d’actions'},
  oPos:{zh:'部位金額', en:'Position value', fr:'Valeur de la position'},
  oRR:{zh:'風險報酬比', en:'Risk : reward', fr:'Risque : gain'},
  oLoss:{zh:'打到停損的虧損', en:'Loss if stopped out', fr:'Perte si stop touché'},
  oGain:{zh:'達到目標的獲利', en:'Gain at target', fr:'Gain à l’objectif'},
  oBE:{zh:'損益兩平需漲', en:'Break-even move', fr:'Hausse pour couvrir les frais'},
  oWin:{zh:'打平所需勝率', en:'Win rate to break even', fr:'Taux de réussite d’équilibre'},
  lot:{zh:'張', en:'lots', fr:'lots'}, odd:{zh:'股零股', en:'odd shares', fr:'actions hors lot'},
  ofCap:{zh:'的資金', en:'of capital', fr:'du capital'},
  capped:{zh:'已受資金上限限制', en:'capped by account size', fr:'limité par le capital'},
  rrLow:{zh:'低於 1.5，考慮放棄這筆', en:'Below 1.5: consider skipping', fr:'Sous 1,5 : envisagez de passer'},
  rrOk:{zh:'值得考慮', en:'Worth considering', fr:'À considérer'},
  inclCost:{zh:'已含手續費與交易稅', en:'after fees and tax', fr:'frais et taxe inclus'},
  beSub:{zh:'買進＋賣出成本占部位', en:'round-trip costs / position', fr:'frais aller-retour / position'},
  winSub:{zh:'以此風報比，勝率需高於此', en:'at this risk : reward', fr:'avec ce ratio'},
  bad:{zh:'停損價必須低於進場價，且資金與價格要大於 0。', en:'The stop must be below the entry, and amounts must be above zero.', fr:'Le stop doit être sous le prix d’entrée, et les montants supérieurs à zéro.'},
  note:{zh:'預設為台股現股做多：手續費 0.1425% 乘以折數，未滿最低收費以最低收費計；證券交易稅 0.3% 僅在賣出時收取（ETF 為 0.1%，現股當沖目前減半為 0.15%）。實際費率與最低收費依各券商與官方公告為準。',
        en:'Defaults are for buying Taiwan stocks: a 0.1425% broker fee times the discount, with a minimum per order, and a 0.3% securities transaction tax charged only on the sale (0.1% for ETFs, currently halved to 0.15% for day trades). Check your broker and the official rules for actual rates.',
        fr:'Valeurs par défaut pour un achat d’actions à Taïwan : frais de courtage de 0,1425 % multipliés par la remise, avec un minimum par ordre, et taxe sur les transactions de 0,3 % prélevée seulement à la vente (0,1 % pour les ETF, actuellement 0,15 % pour l’intraday). Pour la France, mettez vos frais de courtage et la TTF applicable à l’achat. Vérifiez les tarifs réels.'},
};

/* ═══════════════════════════════════════════════════════════
   Chapters
   ═══════════════════════════════════════════════════════════ */
const SECTIONS = [

/* ── 1. Candles ── */
{ id:'candles', i:'fa-chart-column', c:'#f87171',
  nav:{zh:'K線', en:'Candles', fr:'Bougies'},
  eyebrow:{zh:'第一章', en:'Chapter 1', fr:'Chapitre 1'},
  h2:{zh:'K線：一根K棒裡的多空故事', en:'Candlesticks: a battle told in one bar', fr:'Les chandeliers : un combat raconté en une barre'},
  blocks:[
  { type:'lead', p:{
    zh:'K線（蠟燭圖）源自日本米市，把一段時間內的<strong class="text-white">開盤、最高、最低、收盤</strong>四個價格畫成一根棒子。實體代表開盤到收盤的距離，影線代表盤中曾經到過、卻沒守住的價格。讀K線的重點不是背型態名稱，而是問：<strong class="text-white">這段時間誰贏了？贏多少？在什麼位置贏的？</strong>',
    en:'Candlesticks come from Japanese rice markets. Each bar packs four prices for a period: <strong class="text-white">open, high, low and close</strong>. The body runs from open to close; the shadows show prices reached during the session but not held. Reading candles is not about memorising names but asking: <strong class="text-white">who won this period, by how much, and where on the chart?</strong>',
    fr:'Les chandeliers viennent des marchés du riz japonais. Chaque barre résume quatre prix sur une période : <strong class="text-white">ouverture, plus haut, plus bas, clôture</strong>. Le corps va de l’ouverture à la clôture ; les mèches montrent les prix atteints mais non tenus. Lire une bougie, ce n’est pas réciter des noms mais se demander : <strong class="text-white">qui a gagné la séance, de combien, et à quel endroit du graphique ?</strong>'} },
  { type:'dia', k:'anatomy' },
  { type:'cards', cols:3, items:[
    { i:'fa-palette', t:{zh:'紅漲綠跌，還是綠漲紅跌？', en:'Red up or green up?', fr:'Rouge ou vert à la hausse ?'},
      p:{zh:'台灣、中國、日本、韓國用紅色代表上漲；歐美的看盤軟體預設綠色上漲、紅色下跌。用 TradingView 或海外券商時，記得到設定裡改成習慣的配色，免得看錯方向。', en:'Taiwan, mainland China, Japan and Korea colour rising candles red; European and US platforms default to green up, red down. On TradingView or a foreign broker, set the colours you are used to so you never misread the direction.', fr:'Taïwan, la Chine, le Japon et la Corée colorent la hausse en rouge ; les plateformes européennes et américaines utilisent vert pour la hausse. Sur TradingView ou un courtier étranger, réglez les couleurs pour ne jamais vous tromper de sens.'} },
    { i:'fa-calendar-week', t:{zh:'週期：分K、日K、週K、月K', en:'Timeframes: minute, day, week, month', fr:'Unités de temps : minute, jour, semaine, mois'},
      p:{zh:'同一檔股票換週期，故事可能完全不同。實務上常用「大週期定方向、小週期找進場」：週K判斷趨勢，日K找買點，當沖才看 1 分或 5 分K。', en:'The same stock can tell different stories on different timeframes. A common practice: the higher timeframe sets the direction, the lower one times the entry. Weekly for the trend, daily for entries, 1 to 5-minute bars only for day trading.', fr:'Une même action raconte des histoires différentes selon l’unité de temps. Règle courante : l’unité longue donne la direction, la courte le point d’entrée. Hebdomadaire pour la tendance, quotidien pour l’entrée, 1 à 5 minutes seulement pour l’intraday.'} },
    { i:'fa-arrows-up-down', t:{zh:'實體與影線怎麼讀', en:'Reading bodies and shadows', fr:'Lire le corps et les mèches'},
      p:{zh:'實體越長，收盤時一方的勝利越明確。長上影線表示價格衝上去被賣壓打回來；長下影線表示跌下去有人承接。影線出現在高檔或低檔時意義最大。', en:'The longer the body, the clearer one side’s win at the close. A long upper shadow means a push higher was sold back; a long lower shadow means a drop was bought. Shadows matter most at highs and lows.', fr:'Plus le corps est long, plus la victoire d’un camp est nette à la clôture. Une longue mèche haute : la hausse a été revendue ; une longue mèche basse : la baisse a été rachetée. Les mèches comptent surtout sur les sommets et les creux.'} },
    { i:'fa-scale-balanced', t:{zh:'漲跌幅限制與平盤', en:'Price limits and reference price', fr:'Limites de variation et cours de référence'},
      p:{zh:'台股單日漲跌幅限制為前一日收盤價的 ±10%，漲跌停時常是一字線或沒有實體。歐美股市沒有固定漲跌停，改用暫停交易機制（如 Euronext 的波動中斷）。', en:'Taiwan caps daily moves at ±10% of the previous close, so limit days often show a flat line with no body. European and US markets have no fixed daily limit and use volatility halts instead (such as Euronext’s trading interruptions).', fr:'Taïwan limite la variation quotidienne à ±10 % de la clôture précédente : les jours de limite montrent souvent un trait sans corps. Les marchés européens et américains n’ont pas de limite fixe et utilisent des interruptions de volatilité (comme sur Euronext).'} },
    { i:'fa-rotate', t:{zh:'還原權值', en:'Adjusted prices', fr:'Cours ajustés'},
      p:{zh:'除權息後股價會向下跳一段，不是真的下跌。看長期線圖、算均線或回測時，要開啟「還原權值」（adjusted），否則會出現假的跳空與假的死亡交叉。', en:'After a dividend or rights issue the price drops by that amount, which is not a real fall. For long charts, moving averages and backtests, switch on adjusted prices, otherwise you will see fake gaps and fake death crosses.', fr:'Après un dividende, le cours baisse mécaniquement de son montant, ce qui n’est pas une vraie baisse. Pour les graphiques longs, les moyennes et les backtests, utilisez les cours ajustés, sinon vous verrez de faux gaps et de fausses croix de la mort.'} },
    { i:'fa-location-crosshairs', t:{zh:'位置比形狀重要', en:'Location beats shape', fr:'L’emplacement prime sur la forme'},
      p:{zh:'同樣一根錘子線，出現在連跌後的支撐區是止跌訊號，出現在盤整中間幾乎沒有意義。看K線永遠先問：這根K棒在趨勢的哪裡、附近有沒有支撐壓力、量有沒有配合。', en:'The same hammer is a reversal clue after a fall into support and almost meaningless mid-range. Always ask first: where in the trend is this candle, is there support or resistance nearby, and does volume agree?', fr:'Un même marteau est un indice de retournement après une baisse sur un support, et presque rien au milieu d’un range. Demandez-vous d’abord : où se situe la bougie dans la tendance, y a-t-il un support ou une résistance, le volume confirme-t-il ?'} },
  ]},
  { type:'dia', k:'patterns' },
  { type:'table', head:[{zh:'型態', en:'Pattern', fr:'Figure'}, {zh:'長相', en:'Looks like', fr:'Aspect'}, {zh:'可能的意義', en:'What it may mean', fr:'Signification possible'}, {zh:'實務上怎麼確認', en:'How to confirm in practice', fr:'Comment confirmer'}], rows:[
    [{zh:'長紅K／長黑K', en:'Long bullish / bearish', fr:'Grande bougie haussière / baissière'}, {zh:'實體很長、影線短', en:'Long body, short shadows', fr:'Corps long, mèches courtes'}, {zh:'一方全面主導', en:'One side fully in control', fr:'Un camp domine totalement'}, {zh:'搭配量增；突破壓力的長紅比盤整中的長紅可靠', en:'Rising volume; a long bullish bar through resistance beats one inside a range', fr:'Volume en hausse ; plus fiable si elle casse une résistance'}],
    [{zh:'十字線', en:'Doji', fr:'Doji'}, {zh:'開盤≈收盤', en:'Open ≈ close', fr:'Ouverture ≈ clôture'}, {zh:'多空拉鋸、原趨勢可能暫停', en:'Tug of war; the trend may pause', fr:'Équilibre ; la tendance peut marquer une pause'}, {zh:'看隔天方向；高檔出現且隔日收黑才偏空', en:'Watch the next bar; at a high, bearish only if the next closes lower', fr:'Regarder la bougie suivante ; baissier en haut seulement si elle clôture en baisse'}],
    [{zh:'錘子線', en:'Hammer', fr:'Marteau'}, {zh:'小實體在上、下影線至少為實體兩倍', en:'Small body on top, lower shadow at least twice the body', fr:'Petit corps en haut, mèche basse au moins double'}, {zh:'低檔有買盤承接', en:'Buyers absorbed the selling at a low', fr:'Les acheteurs absorbent la vente sur un creux'}, {zh:'需在連跌後、靠近支撐；隔日收高於錘子實體', en:'After a decline near support; next close above the hammer’s body', fr:'Après une baisse, près d’un support ; clôture suivante au-dessus du corps'}],
    [{zh:'流星線', en:'Shooting star', fr:'Étoile filante'}, {zh:'小實體在下、長上影線', en:'Small body at the bottom, long upper shadow', fr:'Petit corps en bas, longue mèche haute'}, {zh:'高檔追價被賣壓打回', en:'A push higher sold back at a high', fr:'Une hausse revendue sur un sommet'}, {zh:'需在連漲後、靠近壓力；配合量大更可信', en:'After a rally near resistance; more credible on heavy volume', fr:'Après une hausse, près d’une résistance ; plus crédible avec du volume'}],
    [{zh:'吞噬', en:'Engulfing', fr:'Avalement'}, {zh:'第二根實體完全包住第一根', en:'Second body fully covers the first', fr:'Le second corps couvre entièrement le premier'}, {zh:'力量瞬間反轉', en:'Sudden shift in control', fr:'Renversement brutal du rapport de force'}, {zh:'出現在趨勢末端；第二根量大於第一根', en:'At the end of a trend, with more volume on the second bar', fr:'En fin de tendance, avec plus de volume sur la seconde'}],
    [{zh:'晨星／夜星', en:'Morning / evening star', fr:'Étoile du matin / du soir'}, {zh:'長K、小K（常跳空）、反向長K', en:'Long bar, small bar (often gapped), long bar the other way', fr:'Grande bougie, petite bougie (souvent en gap), grande bougie inverse'}, {zh:'較完整的三日反轉', en:'A fuller three-day reversal', fr:'Retournement plus complet sur trois séances'}, {zh:'第三根收過第一根實體一半以上', en:'Third bar closes beyond the middle of the first body', fr:'La troisième clôture au-delà du milieu du premier corps'}],
  ]},
  { type:'note', p:{zh:'單一K線的勝率本身並不高。實務上把它當成「注意」訊號：出現在關鍵位置時，再用成交量、均線或下一根K棒確認，確認後才動作，並且一開始就決定好停損在哪裡（通常是型態的最低點或最高點外面一點）。', en:'A single candle on its own is not very reliable. Treat it as a heads-up: at a key level, confirm it with volume, a moving average or the next bar, act only after confirmation, and decide the stop up front (usually just beyond the pattern’s low or high).', fr:'Une bougie isolée est peu fiable. Considérez-la comme une alerte : sur un niveau clé, confirmez-la par le volume, une moyenne mobile ou la bougie suivante, n’agissez qu’après confirmation, et fixez le stop dès le départ (en général juste au-delà du plus bas ou du plus haut de la figure).'} },
]},

/* ── 2. Volume ── */
{ id:'volume', i:'fa-signal', c:'#fbbf24',
  nav:{zh:'成交量', en:'Volume', fr:'Volume'},
  eyebrow:{zh:'第二章', en:'Chapter 2', fr:'Chapitre 2'},
  h2:{zh:'成交量：價格的油門', en:'Volume: the fuel behind price', fr:'Le volume : le carburant du prix'},
  blocks:[
  { type:'lead', p:{
    zh:'成交量是一段時間內成交的股數。台股以「張」為單位，1 張＝1,000 股；看盤軟體上的量通常就是張數。價格告訴你<strong class="text-white">往哪裡走</strong>，成交量告訴你<strong class="text-white">有多少人真的用錢投票</strong>。沒有量的上漲像沒油的車，走不遠。',
    en:'Volume is the number of shares traded in a period. Taiwan counts in lots of 1,000 shares, so the volume on a Taiwanese chart is usually lots. Price tells you <strong class="text-white">where the market goes</strong>; volume tells you <strong class="text-white">how many people actually voted with money</strong>. A rally without volume is a car without fuel.',
    fr:'Le volume est le nombre d’actions échangées sur une période. Taïwan compte en lots de 1 000 actions. Le prix dit <strong class="text-white">où va le marché</strong> ; le volume dit <strong class="text-white">combien d’acteurs ont réellement voté avec leur argent</strong>. Une hausse sans volume, c’est une voiture sans carburant.'} },
  { type:'table', head:[{zh:'量價組合', en:'Price and volume', fr:'Prix et volume'}, {zh:'常見解讀', en:'Usual reading', fr:'Lecture habituelle'}, {zh:'實務動作', en:'What to do', fr:'Que faire'}], rows:[
    [{zh:'價漲量增', en:'Price up, volume up', fr:'Prix en hausse, volume en hausse'}, {zh:'買盤積極，趨勢健康', en:'Eager buyers; a healthy trend', fr:'Acheteurs actifs ; tendance saine'}, {zh:'突破壓力時最有參考價值，可考慮順勢', en:'Most useful at a breakout; consider following it', fr:'Surtout utile lors d’une cassure ; suivre la tendance'}],
    [{zh:'價漲量縮', en:'Price up, volume down', fr:'Prix en hausse, volume en baisse'}, {zh:'追價意願下降，漲勢可能放緩', en:'Fewer buyers chasing; the rally may slow', fr:'Moins d’acheteurs ; la hausse peut ralentir'}, {zh:'不追高，等回檔或重新放量', en:'Do not chase; wait for a pullback or fresh volume', fr:'Ne pas courir après ; attendre un repli ou un regain de volume'}],
    [{zh:'價跌量增', en:'Price down, volume up', fr:'Prix en baisse, volume en hausse'}, {zh:'賣壓沉重，有人急著出場', en:'Heavy selling; holders rushing out', fr:'Forte pression vendeuse'}, {zh:'持股檢查停損；跌破支撐時更要小心', en:'Check your stops; be careful below support', fr:'Vérifier ses stops ; prudence sous un support'}],
    [{zh:'價跌量縮', en:'Price down, volume down', fr:'Prix en baisse, volume en baisse'}, {zh:'賣壓減輕，可能只是回檔', en:'Selling dries up; may just be a pullback', fr:'La vente s’essouffle ; simple repli possible'}, {zh:'多頭趨勢中的量縮回檔常是觀察買點', en:'In an uptrend, a quiet pullback is a classic entry zone', fr:'En tendance haussière, un repli calme est une zone d’entrée classique'}],
    [{zh:'高檔爆量不漲／爆量長黑', en:'Huge volume at a high, no progress or a long bearish bar', fr:'Volume record sur un sommet sans progression ou grande bougie baissière'}, {zh:'可能是大戶出貨', en:'Possible distribution by large holders', fr:'Possible distribution par les gros porteurs'}, {zh:'減碼或拉近停損', en:'Trim or tighten the stop', fr:'Alléger ou remonter le stop'}],
    [{zh:'低檔量縮止跌，再帶量上漲', en:'Quiet base at a low, then a rise on volume', fr:'Base calme sur un creux, puis hausse avec volume'}, {zh:'籌碼沉澱，可能打底完成', en:'Selling exhausted; a base may be complete', fr:'Vendeurs épuisés ; base possiblement achevée'}, {zh:'等帶量突破底部區間再進場', en:'Enter on a breakout of the base with volume', fr:'Entrer sur la cassure de la base avec volume'}],
  ]},
  { type:'cards', cols:3, items:[
    { i:'fa-chart-simple', t:{zh:'均量線', en:'Volume moving average', fr:'Moyenne du volume'},
      p:{zh:'成交量也能算均線，常用 5 日與 20 日均量。「今天量是 20 日均量的 2 倍以上」是比「今天量很大」更客觀的寫法，也方便寫成選股條件。', en:'Volume can be averaged too, usually over 5 and 20 days. “Today’s volume is at least twice the 20-day average” is more objective than “volume is big”, and easy to turn into a screening rule.', fr:'Le volume se lisse aussi, souvent sur 5 et 20 jours. « Volume du jour au moins double de la moyenne 20 jours » est plus objectif que « gros volume », et se transforme facilement en filtre.'} },
    { i:'fa-arrows-rotate', t:{zh:'周轉率', en:'Turnover rate', fr:'Taux de rotation'},
      p:{zh:'周轉率＝成交股數 ÷ 流通在外股數。大型股一天 0.3% 就算熱，小型股可能 10% 以上。比較不同股票的熱度時，看周轉率比看張數公平。', en:'Turnover = shares traded ÷ shares outstanding. For a large cap 0.3% a day is busy; a small cap can exceed 10%. Compare activity across stocks with turnover rather than raw volume.', fr:'Rotation = actions échangées ÷ actions en circulation. Pour une grande capitalisation, 0,3 % par jour est déjà actif ; une petite valeur peut dépasser 10 %. Comparez les titres par la rotation plutôt que par le volume brut.'} },
    { i:'fa-sack-dollar', t:{zh:'成交值', en:'Traded value', fr:'Capitaux échangés'},
      p:{zh:'成交值＝成交量 × 股價。一千元的股票成交 1,000 張和十元的股票成交 1,000 張，資金規模差一百倍。看大盤熱度或資金流向時，用成交值比用張數準確。', en:'Traded value = volume × price. 1,000 lots of a 1,000-dollar stock is a hundred times the money of 1,000 lots of a 10-dollar stock. For market heat and money flows, value is more telling than lots.', fr:'Capitaux = volume × prix. 1 000 lots d’une action à 1 000 représentent cent fois plus d’argent que 1 000 lots d’une action à 10. Pour mesurer l’activité, les capitaux sont plus parlants.'} },
    { i:'fa-water', t:{zh:'OBV 能量潮', en:'On-balance volume (OBV)', fr:'On-balance volume (OBV)'},
      p:{zh:'收漲日加上當日量、收跌日減掉當日量，累加成一條線。價格盤整但 OBV 持續走高，表示買盤在悄悄累積；兩者方向相反時要留意背離。', en:'Add the day’s volume on up closes, subtract it on down closes, and keep a running total. If price is flat while OBV climbs, buyers are quietly accumulating; watch for divergence when they disagree.', fr:'On ajoute le volume les jours de hausse et on le retranche les jours de baisse, en cumulant. Prix stable mais OBV en hausse : accumulation discrète ; surveillez les divergences.'} },
    { i:'fa-stopwatch', t:{zh:'盤中估計量', en:'Projected intraday volume', fr:'Volume estimé en séance'},
      p:{zh:'盤中不能直接拿「目前的量」比昨天全天。多數看盤軟體有「估計量」，依時間比例推算收盤時的總量。開盤半小時的量常占全天三成以上，推算時要知道這個偏差。', en:'During the session, current volume cannot be compared with yesterday’s full day. Most platforms show a projected volume based on elapsed time. The first half hour often carries 30% or more of the day, so early projections overshoot.', fr:'En séance, le volume courant ne se compare pas à la journée entière d’hier. La plupart des plateformes affichent un volume estimé. La première demi-heure porte souvent 30 % ou plus de la journée : les estimations matinales exagèrent.'} },
    { i:'fa-cubes', t:{zh:'零股與盤後', en:'Odd lots and after-hours', fr:'Odd lots et après-bourse'},
      p:{zh:'台股盤中零股與盤後零股的成交量另外統計，不會算進一般的張數。看小資族熱門股時，可以另外查零股成交，了解散戶參與程度。', en:'In Taiwan, intraday and after-hours odd-lot trades are reported separately and do not appear in the main lot volume. For popular retail stocks, odd-lot volume is a handy gauge of small investors’ activity.', fr:'À Taïwan, les échanges en odd lots (moins de 1 000 actions) sont publiés à part et n’entrent pas dans le volume principal. Pour les titres prisés des particuliers, c’est un bon indicateur de leur activité.'} },
  ]},
]},

/* ── 3. Moving averages ── */
{ id:'ma', i:'fa-wave-square', c:'#22d3ee',
  nav:{zh:'均線', en:'Moving averages', fr:'Moyennes mobiles'},
  eyebrow:{zh:'第三章', en:'Chapter 3', fr:'Chapitre 3'},
  h2:{zh:'均線：市場的平均成本', en:'Moving averages: the market’s average cost', fr:'Les moyennes mobiles : le coût moyen du marché'},
  blocks:[
  { type:'lead', p:{
    zh:'均線（MA）是最近 N 天收盤價的平均，可以看成<strong class="text-white">最近 N 天買進的人的平均成本</strong>。股價站在均線上，代表這段期間進場的人多半賺錢、比較抱得住；跌破均線，套牢的人變多，反彈時容易出現賣壓。均線把雜訊磨平，讓趨勢浮出來，但代價是<strong class="text-white">一定落後</strong>。',
    en:'A moving average (MA) is the mean close of the last N days, which you can read as <strong class="text-white">the average cost of everyone who bought in that window</strong>. Above the line, most recent buyers are in profit and willing to hold; below it, more are trapped and rallies meet selling. Averages smooth noise so the trend shows, at the price of <strong class="text-white">always lagging</strong>.',
    fr:'Une moyenne mobile (MM) est la moyenne des clôtures des N derniers jours, soit <strong class="text-white">le coût moyen de ceux qui ont acheté sur la période</strong>. Au-dessus, la plupart des acheteurs récents gagnent et conservent ; en dessous, plus d’entre eux sont piégés et les rebonds se heurtent à des ventes. La moyenne lisse le bruit pour révéler la tendance, au prix d’un <strong class="text-white">retard inévitable</strong>.'} },
  { type:'table', head:[{zh:'均線', en:'Average', fr:'Moyenne'}, {zh:'台股俗稱', en:'Nickname in Taiwan', fr:'Surnom à Taïwan'}, {zh:'用途', en:'Use', fr:'Usage'}], rows:[
    ['5 MA', {zh:'週線', en:'“weekly line” (5 trading days)', fr:'« ligne de la semaine » (5 séances)'}, {zh:'短線強弱，短打與當沖參考', en:'Short-term strength; swing and day traders', fr:'Force à court terme ; trading court'}],
    ['20 MA', {zh:'月線', en:'“monthly line”', fr:'« ligne du mois »'}, {zh:'波段多空分水嶺，最多人看', en:'The most-watched swing line between bull and bear', fr:'Ligne de partage la plus suivie pour le swing'}],
    ['60 MA', {zh:'季線', en:'“quarterly line”', fr:'« ligne du trimestre »'}, {zh:'中期趨勢，法人常用；俗稱「生命線」', en:'Medium-term trend, watched by institutions; called the “lifeline”', fr:'Tendance moyenne, suivie par les institutionnels'}],
    ['120 / 240 MA', {zh:'半年線／年線', en:'“half-year / yearly line”', fr:'« semestre / année »'}, {zh:'長期多空；跌破年線常被視為轉弱。歐美較常用 50 日與 200 日', en:'Long-term trend; US and European traders prefer the 50 and 200-day', fr:'Tendance longue ; en Europe et aux États-Unis on préfère 50 et 200 jours'}],
  ]},
  { type:'cards', cols:3, items:[
    { i:'fa-equals', t:{zh:'SMA 與 EMA', en:'SMA and EMA', fr:'MMS et MME'},
      p:{zh:'SMA 每天權重相同；EMA 給近期價格較高權重（權重係數 2÷(N＋1)），轉彎比較快，但也比較容易被假動作騙。MACD 就是用 EMA 算的。', en:'An SMA weights every day equally; an EMA weights recent prices more (factor 2 ÷ (N + 1)), so it turns faster and is fooled more easily. MACD is built from EMAs.', fr:'La MMS pondère chaque jour également ; la MME privilégie les prix récents (facteur 2 ÷ (N + 1)) : elle tourne plus vite mais se laisse plus facilement piéger. Le MACD repose sur des MME.'} },
    { i:'fa-shuffle', t:{zh:'黃金交叉／死亡交叉', en:'Golden and death crosses', fr:'Croisement doré et croix de la mort'},
      p:{zh:'短均線由下往上穿過長均線稱黃金交叉，反之為死亡交叉。在趨勢明確時有用，在盤整時會反覆交叉、來回被巴。到第七章的實驗室點「換一檔隨機股票」幾次，親眼看看成功與失敗的比例。', en:'A short average crossing above a long one is a golden cross; below, a death cross. Useful in clear trends, they whipsaw in ranges. Click “New random stock” in the chapter 7 lab a few times to see how often they work.', fr:'Une moyenne courte qui passe au-dessus d’une longue forme un croisement doré ; en dessous, une croix de la mort. Utiles en tendance, ils multiplient les faux signaux en range. Testez « Nouvelle action aléatoire » dans le labo du chapitre 7.'} },
    { i:'fa-layer-group', t:{zh:'多頭排列與空頭排列', en:'Bullish and bearish alignment', fr:'Alignement haussier et baissier'},
      p:{zh:'股價 > 5MA > 20MA > 60MA，且均線都向上，稱多頭排列，是最單純的強勢定義；反過來是空頭排列。很多人的第一條選股規則就是「只做多頭排列的股票」。', en:'Price > 5MA > 20MA > 60MA, all rising, is a bullish alignment, the simplest definition of strength; the reverse is bearish. Many traders’ first screening rule is “only buy stocks in bullish alignment”.', fr:'Prix > MM5 > MM20 > MM60, toutes montantes : alignement haussier, la définition la plus simple de la force ; l’inverse est baissier. Beaucoup de traders n’achètent que des titres alignés à la hausse.'} },
    { i:'fa-compress', t:{zh:'均線糾結', en:'Converging averages', fr:'Moyennes resserrées'},
      p:{zh:'短中長期均線擠在一起，代表各期間的平均成本接近，市場還沒決定方向。糾結越久，之後突破的力道常越大，是等待帶量突破的好位置。', en:'When short, medium and long averages bunch together, buyers of every horizon have similar costs and the market has not decided. The longer the squeeze, the stronger the eventual breakout tends to be; wait for one on volume.', fr:'Quand les moyennes courtes, moyennes et longues se resserrent, les coûts sont proches et le marché hésite. Plus le resserrement dure, plus la cassure est souvent forte ; attendez-la avec du volume.'} },
    { i:'fa-ruler-vertical', t:{zh:'乖離率 BIAS', en:'Distance from the average (BIAS)', fr:'Écart à la moyenne (BIAS)'},
      p:{zh:'乖離率＝(股價 − N日均線) ÷ N日均線。漲得離均線太遠，獲利了結的賣壓會把它拉回來。每檔股票正常的乖離範圍不同，先在歷史圖上量出它常見的極值再用。', en:'BIAS = (price − N-day MA) ÷ N-day MA. When price runs too far from its average, profit-taking pulls it back. Each stock has its own normal range, so measure its usual extremes on past charts first.', fr:'BIAS = (prix − MM N jours) ÷ MM N jours. Quand le prix s’éloigne trop de sa moyenne, les prises de bénéfices le ramènent. Chaque titre a sa plage normale : mesurez d’abord ses extrêmes passés.'} },
    { i:'fa-sliders', t:{zh:'參數沒有標準答案', en:'There are no perfect settings', fr:'Pas de réglage parfait'},
      p:{zh:'5、20、60 是因為一週五天、一月約二十個交易日，不是因為它們特別準。與其找「最強參數」，不如固定一組、長期觀察同一組，熟悉它在不同行情下的表現。', en:'5, 20 and 60 exist because a week has five trading days and a month about twenty, not because they are magic. Rather than hunting for the best settings, keep one set and learn how it behaves in different markets.', fr:'5, 20 et 60 existent parce qu’une semaine compte cinq séances et un mois une vingtaine, pas parce qu’ils sont magiques. Gardez un jeu de réglages et apprenez son comportement dans différents marchés.'} },
  ]},
  { type:'h3', t:{zh:'葛蘭碧八大法則（以 200 日或季線為準的經典用法）', en:'Granville’s eight rules (classically with a long average)', fr:'Les huit règles de Granville (avec une moyenne longue)'} },
  { type:'table', head:[{zh:'訊號', en:'Signal', fr:'Signal'}, {zh:'情境', en:'Situation', fr:'Situation'}, {zh:'意義', en:'Meaning', fr:'Signification'}], rows:[
    [{zh:'買 1：突破', en:'Buy 1: breakout', fr:'Achat 1 : cassure'}, {zh:'均線走平或翻揚，股價由下往上突破', en:'Average flattens or turns up, price crosses above it', fr:'Moyenne à plat ou montante, le prix la franchit'}, {zh:'新多頭的起點', en:'Start of a new uptrend', fr:'Début de tendance haussière'}],
    [{zh:'買 2：回測不破', en:'Buy 2: pullback holds', fr:'Achat 2 : repli tenu'}, {zh:'均線上揚，股價回檔跌破後很快站回', en:'Rising average; price dips below and quickly recovers', fr:'Moyenne montante ; le prix passe dessous puis revient vite'}, {zh:'假跌破，趨勢延續', en:'False break; trend continues', fr:'Fausse cassure ; la tendance continue'}],
    [{zh:'買 3：回檔有撐', en:'Buy 3: bounce off the average', fr:'Achat 3 : rebond sur la moyenne'}, {zh:'均線上揚，股價回到均線附近未跌破又上漲', en:'Rising average; price pulls back to it without breaking and rises again', fr:'Moyenne montante ; le prix s’en approche sans la casser et repart'}, {zh:'最常見的順勢加碼點', en:'The classic add-on point in a trend', fr:'Point de renforcement classique'}],
    [{zh:'買 4：超跌反彈', en:'Buy 4: oversold bounce', fr:'Achat 4 : rebond de survente'}, {zh:'均線下彎，股價急跌遠離均線', en:'Falling average; price plunges far below it', fr:'Moyenne baissière ; le prix chute loin en dessous'}, {zh:'只適合短線搶反彈，風險高', en:'Short-term bounce only; high risk', fr:'Rebond court terme seulement ; risqué'}],
    [{zh:'賣 1：跌破', en:'Sell 1: breakdown', fr:'Vente 1 : cassure baissière'}, {zh:'均線走平或下彎，股價由上往下跌破', en:'Average flattens or turns down, price crosses below', fr:'Moyenne à plat ou baissière, le prix passe dessous'}, {zh:'新空頭的起點', en:'Start of a new downtrend', fr:'Début de tendance baissière'}],
    [{zh:'賣 2：反彈不過', en:'Sell 2: rally fails', fr:'Vente 2 : rebond avorté'}, {zh:'均線下彎，股價反彈站上後很快跌回', en:'Falling average; price pops above and quickly drops back', fr:'Moyenne baissière ; le prix la dépasse puis retombe vite'}, {zh:'假突破，空頭延續', en:'False breakout; downtrend continues', fr:'Fausse cassure ; la baisse continue'}],
    [{zh:'賣 3：反彈遇壓', en:'Sell 3: rally meets the average', fr:'Vente 3 : rebond sous la moyenne'}, {zh:'均線下彎，股價反彈到均線附近又下跌', en:'Falling average; price rallies up to it and turns down', fr:'Moyenne baissière ; le prix remonte vers elle puis rechute'}, {zh:'反彈減碼點', en:'A place to lighten up', fr:'Point d’allègement'}],
    [{zh:'賣 4：超漲拉回', en:'Sell 4: overextended', fr:'Vente 4 : excès haussier'}, {zh:'均線上揚，股價急漲遠離均線', en:'Rising average; price spikes far above it', fr:'Moyenne montante ; le prix s’envole loin au-dessus'}, {zh:'短線獲利了結，不追高', en:'Take some profit; do not chase', fr:'Prendre des bénéfices ; ne pas poursuivre'}],
  ]},
  { type:'warn', p:{zh:'均線最大的弱點：盤整時會反覆交叉，連續停損。先用均線的「斜率」判斷有沒有趨勢（均線走平＝沒有趨勢），沒有趨勢時，改用支撐壓力或擺盪指標，或乾脆不做。', en:'The big weakness of moving averages: in a range they cross back and forth and stop you out repeatedly. Check the slope first (a flat average means no trend); without a trend, switch to support and resistance or an oscillator, or stay out.', fr:'Le grand défaut des moyennes : en range, elles se croisent sans cesse et déclenchent des stops à répétition. Regardez d’abord la pente (moyenne plate = pas de tendance) ; sans tendance, passez aux supports et résistances ou aux oscillateurs, ou restez à l’écart.'} },
]},

/* ── 4. Trend and patterns ── */
{ id:'trend', i:'fa-route', c:'#4ade80',
  nav:{zh:'趨勢型態', en:'Trends & patterns', fr:'Tendances & figures'},
  eyebrow:{zh:'第四章', en:'Chapter 4', fr:'Chapitre 4'},
  h2:{zh:'趨勢、支撐壓力與價格型態', en:'Trends, support, resistance and chart patterns', fr:'Tendances, supports, résistances et figures'},
  blocks:[
  { type:'lead', p:{
    zh:'道氏理論給趨勢最簡單的定義：<strong class="text-white">高點越來越高、低點越來越高＝上升趨勢</strong>；反之為下降趨勢；高低點沒有方向就是盤整。所有指標都是在幫你回答一個問題：現在是哪一種？然後才決定用什麼工具。',
    en:'Dow theory gives the simplest definition: <strong class="text-white">higher highs and higher lows make an uptrend</strong>; the reverse a downtrend; no direction in the swings is a range. Every indicator ultimately helps answer one question, which of the three is this, before you pick a tool.',
    fr:'La théorie de Dow donne la définition la plus simple : <strong class="text-white">des sommets et des creux de plus en plus hauts forment une tendance haussière</strong> ; l’inverse une tendance baissière ; sans direction, c’est un range. Tous les indicateurs aident à répondre à une question : lequel des trois ? Ensuite seulement on choisit l’outil.'} },
  { type:'dia', k:'chart' },
  { type:'cards', cols:3, items:[
    { i:'fa-grip-lines', t:{zh:'支撐與壓力', en:'Support and resistance', fr:'Supports et résistances'},
      p:{zh:'前波高點、前波低點、大量成交的價位、整數關卡（如 100 元、1,000 元）都是常見的支撐壓力。壓力被突破後常轉為支撐，支撐被跌破後常轉為壓力。', en:'Prior highs and lows, high-volume price zones and round numbers (100, 1,000) are common levels. Broken resistance often becomes support, and broken support becomes resistance.', fr:'Anciens sommets et creux, zones de fort volume et chiffres ronds (100, 1 000) sont des niveaux courants. Une résistance cassée devient souvent support, et inversement.'},
      l:[{zh:'畫「區域」而不是一條精準的線', en:'Draw zones, not razor-thin lines', fr:'Tracez des zones, pas des lignes au centime'},
         {zh:'被測試越多次、成交越大的位置越重要', en:'The more tests and volume, the stronger the level', fr:'Plus un niveau est testé et échangé, plus il compte'}] },
    { i:'fa-arrow-trend-up', t:{zh:'趨勢線與通道', en:'Trendlines and channels', fr:'Droites de tendance et canaux'},
      p:{zh:'上升趨勢線連接兩個以上逐步墊高的低點，下降趨勢線連接逐步降低的高點。再畫一條平行線就成為通道。跌破上升趨勢線是趨勢轉弱的早期警訊。', en:'An uptrend line joins two or more rising lows; a downtrend line joins falling highs. Add a parallel line for a channel. A break of the uptrend line is an early warning that the trend is weakening.', fr:'Une oblique haussière relie au moins deux creux ascendants ; une baissière relie des sommets descendants. Une parallèle forme un canal. La cassure de l’oblique haussière est un premier signal d’affaiblissement.'} },
    { i:'fa-person', t:{zh:'頭肩頂／頭肩底', en:'Head and shoulders', fr:'Épaule-tête-épaule'},
      p:{zh:'三個高點、中間最高，兩個低點連成頸線。跌破頸線才算完成；常見的滿足點估算：頭部到頸線的距離，從頸線往下量一次。頭肩底則上下顛倒。', en:'Three peaks with the middle one highest; the two troughs form the neckline. The pattern completes only on a close below the neckline; a common target is the head-to-neckline distance projected down. The inverse version marks bottoms.', fr:'Trois sommets, celui du milieu le plus haut ; les deux creux forment la ligne de cou. La figure n’est validée qu’à la clôture sous cette ligne ; objectif courant : la hauteur tête-ligne reportée vers le bas. La version inversée marque les creux.'} },
    { i:'fa-w', t:{zh:'W 底與 M 頭', en:'Double bottoms and tops', fr:'Doubles creux et doubles sommets'},
      p:{zh:'兩次測試同一低點都守住，形成 W 底；突破中間反彈高點（頸線）並放量才確認。第二隻腳的量比第一隻小，代表賣壓減輕，是加分條件。M 頭反之。', en:'Two tests of the same low that hold make a W; it is confirmed by a break above the middle peak (neckline) on volume. Lower volume on the second low shows selling fading. An M top is the mirror image.', fr:'Deux tests du même creux qui tiennent forment un W, confirmé par la cassure du sommet intermédiaire (ligne de cou) avec volume. Un volume plus faible sur le second creux montre l’essoufflement des vendeurs. Le M est l’inverse.'} },
    { i:'fa-box', t:{zh:'箱型整理與突破', en:'Ranges and breakouts', fr:'Ranges et cassures'},
      p:{zh:'股價在固定區間上下震盪。箱內可以低買高賣，突破時看三件事：收盤站上壓力、成交量明顯放大（如均量 1.5 倍以上）、之後回測不跌回箱內。', en:'Price bounces inside a fixed band. Inside, buy low and sell high; on a breakout check three things: a close above resistance, a clear volume surge (say 1.5× average or more), and a retest that holds above the box.', fr:'Le prix oscille dans une bande. À l’intérieur, acheter bas et vendre haut ; à la cassure, vérifier trois choses : clôture au-dessus de la résistance, volume nettement supérieur (1,5 fois la moyenne ou plus), et retest qui tient au-dessus.'} },
    { i:'fa-arrows-left-right-to-line', t:{zh:'缺口', en:'Gaps', fr:'Gaps'},
      p:{zh:'今天最低價高於昨天最高價（或相反）就留下缺口。突破缺口出現在型態突破時，逃逸缺口在趨勢途中，竭盡缺口在行情末端並常很快被回補。缺口本身也是支撐壓力。', en:'When today’s low is above yesterday’s high (or the reverse), a gap is left. Breakaway gaps come with pattern breakouts, runaway gaps mid-trend, exhaustion gaps near the end and are often filled quickly. Gaps act as support and resistance too.', fr:'Quand le plus bas du jour dépasse le plus haut de la veille (ou l’inverse), il reste un gap. Gap de cassure à la sortie d’une figure, de continuation en milieu de tendance, d’épuisement en fin de mouvement, souvent vite comblé. Les gaps servent aussi de supports et résistances.'} },
  ]},
  { type:'warn', p:{zh:'假突破非常常見。降低被騙機率的做法：等收盤確認而不是盤中一碰就追；要求量能配合；或等「突破後回測不破」再進場，犧牲一點價格換取確認。', en:'False breakouts are very common. To reduce them: wait for the close rather than chasing an intraday touch, require volume, or wait for the post-breakout retest to hold, trading a little price for confirmation.', fr:'Les fausses cassures sont très fréquentes. Pour les limiter : attendre la clôture plutôt que réagir en séance, exiger du volume, ou attendre que le retest tienne, en sacrifiant un peu de prix pour une confirmation.'} },
]},

/* ── 5. Oscillators ── */
{ id:'osc', i:'fa-gauge-high', c:'#e879f9',
  nav:{zh:'擺盪指標', en:'Oscillators', fr:'Oscillateurs'},
  eyebrow:{zh:'第五章', en:'Chapter 5', fr:'Chapitre 5'},
  h2:{zh:'KD、RSI、MACD、布林通道與 ATR', en:'KD, RSI, MACD, Bollinger Bands and ATR', fr:'KD, RSI, MACD, bandes de Bollinger et ATR'},
  blocks:[
  { type:'lead', p:{
    zh:'擺盪指標把價格轉成固定範圍的數字，用來衡量<strong class="text-white">動能</strong>與<strong class="text-white">相對位置</strong>。它們都是從開高低收算出來的，不含新資訊，所以不要同時疊五個指標，挑一兩個熟透比較有用。',
    en:'Oscillators turn price into a bounded number that measures <strong class="text-white">momentum</strong> and <strong class="text-white">relative position</strong>. They are all computed from open, high, low and close and add no new information, so rather than stacking five, master one or two.',
    fr:'Les oscillateurs transforment le prix en un nombre borné qui mesure <strong class="text-white">l’élan</strong> et <strong class="text-white">la position relative</strong>. Tous dérivent de l’ouverture, du plus haut, du plus bas et de la clôture, sans information nouvelle : mieux vaut en maîtriser un ou deux que d’en empiler cinq.'} },
  { type:'cards', cols:3, items:[
    { i:'fa-k', t:{zh:'KD 隨機指標', en:'Stochastic KD', fr:'Stochastique KD'}, tag:{zh:'台股最常見：9,3,3', en:'Taiwan default: 9, 3, 3', fr:'Réglage taïwanais : 9, 3, 3'},
      p:{zh:'RSV＝(今收 − 9日最低) ÷ (9日最高 − 9日最低) × 100；K＝⅔ 前K ＋ ⅓ RSV；D＝⅔ 前D ＋ ⅓ K。衡量收盤價在最近區間的相對位置。', en:'RSV = (close − 9-day low) ÷ (9-day high − 9-day low) × 100; K = ⅔ prior K + ⅓ RSV; D = ⅔ prior D + ⅓ K. It measures where the close sits within the recent range.', fr:'RSV = (clôture − plus bas 9 j) ÷ (plus haut 9 j − plus bas 9 j) × 100 ; K = ⅔ K préc. + ⅓ RSV ; D = ⅔ D préc. + ⅓ K. Mesure la place de la clôture dans le range récent.'},
      l:[{zh:'K > 80 超買、K < 20 超賣', en:'K > 80 overbought, K < 20 oversold', fr:'K > 80 surachat, K < 20 survente'},
         {zh:'低檔 K 上穿 D（黃金交叉）較有意義', en:'K crossing above D in the low zone matters most', fr:'K qui croise D au-dessus en zone basse compte le plus'},
         {zh:'高檔鈍化：強勢股 K 連續多天 > 80 反而代表很強，不能看到超買就賣', en:'Stuck high: a strong stock can hold K > 80 for days; overbought is not a sell signal by itself', fr:'Saturation : une action forte peut rester > 80 longtemps ; surachat ≠ vente'}] },
    { i:'fa-r', t:{zh:'RSI 相對強弱', en:'RSI', fr:'RSI'}, tag:{zh:'國際常用 14；台股也常見 6 與 12', en:'Usually 14; 6 and 12 are common in Taiwan', fr:'14 en général ; 6 et 12 à Taïwan'},
      p:{zh:'RSI＝100 − 100 ÷ (1 ＋ 平均漲幅 ÷ 平均跌幅)。比較一段期間上漲力道與下跌力道，介於 0 到 100。', en:'RSI = 100 − 100 ÷ (1 + average gain ÷ average loss). It compares the strength of up days with down days, from 0 to 100.', fr:'RSI = 100 − 100 ÷ (1 + hausse moyenne ÷ baisse moyenne). Compare la force des hausses et des baisses, de 0 à 100.'},
      l:[{zh:'> 70 超買、< 30 超賣', en:'> 70 overbought, < 30 oversold', fr:'> 70 surachat, < 30 survente'},
         {zh:'多頭市場 RSI 常在 40～80 之間，跌到 40 附近反而是買點', en:'In bull markets RSI tends to range 40 to 80; a dip near 40 can be a buy zone', fr:'En marché haussier, le RSI oscille souvent entre 40 et 80 ; un repli vers 40 peut être une zone d’achat'},
         {zh:'最有價值的用法是背離（見下圖）', en:'Its most valuable use is divergence (see below)', fr:'Son meilleur usage : la divergence (voir plus bas)'}] },
    { i:'fa-m', t:{zh:'MACD', en:'MACD', fr:'MACD'}, tag:{zh:'12, 26, 9', en:'12, 26, 9', fr:'12, 26, 9'},
      p:{zh:'DIF＝12日EMA − 26日EMA；MACD（訊號線）＝DIF 的 9日EMA；柱狀體 OSC＝DIF − MACD。歐美軟體把 DIF 叫 MACD line、訊號線叫 signal、柱狀體叫 histogram，名稱不同但算法一樣。', en:'DIF = 12-day EMA − 26-day EMA; the signal line = 9-day EMA of DIF; histogram = DIF − signal. Taiwanese software calls them DIF, MACD and OSC; Western platforms say MACD line, signal and histogram. Same maths.', fr:'DIF = MME 12 − MME 26 ; ligne de signal = MME 9 de la DIF ; histogramme = DIF − signal. Les logiciels taïwanais disent DIF, MACD et OSC ; les plateformes occidentales MACD, signal et histogramme. Même calcul.'},
      l:[{zh:'DIF 在 0 軸上方＝中期偏多', en:'DIF above zero: medium-term bullish', fr:'DIF au-dessus de zéro : biais haussier'},
         {zh:'0 軸上的黃金交叉比 0 軸下的可靠', en:'Golden crosses above zero beat those below', fr:'Les croisements au-dessus de zéro sont plus fiables'},
         {zh:'柱狀體縮短代表動能減弱，通常早於交叉', en:'A shrinking histogram shows fading momentum, usually before the cross', fr:'Un histogramme qui rétrécit annonce l’essoufflement, avant le croisement'}] },
    { i:'fa-bars-staggered', t:{zh:'布林通道', en:'Bollinger Bands', fr:'Bandes de Bollinger'}, tag:{zh:'20 日均線 ± 2 倍標準差', en:'20-day MA ± 2 standard deviations', fr:'MM 20 ± 2 écarts-types'},
      p:{zh:'中軌是 20MA，上下軌是中軌加減 2 倍標準差。通道寬度代表波動大小：收窄（壓縮）後常出現大行情，方向要看突破哪一邊。', en:'The middle band is the 20MA; the outer bands sit two standard deviations away. Width tracks volatility: a squeeze is often followed by a big move, and the breakout side tells the direction.', fr:'La bande centrale est la MM20, les bandes extérieures à deux écarts-types. La largeur suit la volatilité : un resserrement précède souvent un grand mouvement, dont la direction se lit à la cassure.'},
      l:[{zh:'盤整時：碰上軌賣、碰下軌買', en:'In ranges: sell the upper band, buy the lower', fr:'En range : vendre la bande haute, acheter la basse'},
         {zh:'趨勢中：沿著上軌走是強勢，不是賣訊', en:'In trends: walking the upper band is strength, not a sell', fr:'En tendance : longer la bande haute est un signe de force'}] },
    { i:'fa-arrows-up-down-left-right', t:{zh:'ATR 平均真實波幅', en:'ATR (average true range)', fr:'ATR (true range moyen)'}, tag:{zh:'14 日', en:'14 days', fr:'14 jours'},
      p:{zh:'真實波幅＝max(今高−今低, |今高−昨收|, |今低−昨收|)，再取平均。ATR 不判斷方向，只告訴你「這檔股票一天正常會動多少」，是設停損最實用的工具。', en:'True range = max(high − low, |high − previous close|, |low − previous close|), then averaged. ATR says nothing about direction, only how much the stock normally moves in a day, which makes it the most practical tool for setting stops.', fr:'True range = max(haut − bas, |haut − clôture préc.|, |bas − clôture préc.|), puis moyenné. L’ATR ne dit rien de la direction, seulement l’amplitude normale d’une séance : l’outil le plus pratique pour placer un stop.'},
      l:[{zh:'停損放在進場價 − 2×ATR，就不容易被正常波動洗掉', en:'A stop at entry − 2 × ATR is rarely hit by normal noise', fr:'Un stop à entrée − 2 × ATR résiste au bruit normal'}] },
    { i:'fa-circle-half-stroke', t:{zh:'怎麼組合', en:'How to combine them', fr:'Comment les combiner'},
      p:{zh:'挑「不同類型」互補：一個趨勢工具（均線或 MACD）＋一個擺盪工具（KD 或 RSI）＋成交量。KD、RSI 都是擺盪類，同時用只是重複確認同一件事。', en:'Combine different kinds: one trend tool (moving averages or MACD), one oscillator (KD or RSI) and volume. KD and RSI are both oscillators; using both just confirms the same thing twice.', fr:'Associez des familles différentes : un outil de tendance (moyennes ou MACD), un oscillateur (KD ou RSI) et le volume. KD et RSI sont tous deux des oscillateurs : les cumuler revient à confirmer deux fois la même chose.'} },
  ]},
  { type:'dia', k:'divergence' },
  { type:'table', head:[{zh:'指標', en:'Indicator', fr:'Indicateur'}, {zh:'類型', en:'Type', fr:'Type'}, {zh:'最適合', en:'Best in', fr:'Idéal en'}, {zh:'最常見的錯誤', en:'Most common mistake', fr:'Erreur la plus fréquente'}], rows:[
    [{zh:'均線', en:'Moving averages', fr:'Moyennes mobiles'}, {zh:'趨勢', en:'Trend', fr:'Tendance'}, {zh:'趨勢盤', en:'Trending markets', fr:'Marchés en tendance'}, {zh:'盤整時照交叉訊號進出', en:'Trading every cross in a range', fr:'Suivre chaque croisement en range'}],
    ['MACD', {zh:'趨勢＋動能', en:'Trend + momentum', fr:'Tendance + élan'}, {zh:'中期波段', en:'Medium-term swings', fr:'Swings moyens'}, {zh:'忽略 0 軸位置', en:'Ignoring where the zero line is', fr:'Ignorer la ligne zéro'}],
    ['KD', {zh:'擺盪', en:'Oscillator', fr:'Oscillateur'}, {zh:'盤整盤、短線', en:'Ranges, short term', fr:'Range, court terme'}, {zh:'強勢股一到 80 就賣', en:'Selling strong stocks as soon as K hits 80', fr:'Vendre une action forte dès que K touche 80'}],
    ['RSI', {zh:'擺盪', en:'Oscillator', fr:'Oscillateur'}, {zh:'找背離', en:'Spotting divergence', fr:'Repérer les divergences'}, {zh:'把超賣當成「一定會反彈」', en:'Treating oversold as “must bounce”', fr:'Croire qu’une survente « doit » rebondir'}],
    [{zh:'布林通道', en:'Bollinger Bands', fr:'Bandes de Bollinger'}, {zh:'波動', en:'Volatility', fr:'Volatilité'}, {zh:'抓壓縮後的突破', en:'Catching post-squeeze breakouts', fr:'Saisir la cassure après un resserrement'}, {zh:'趨勢中碰上軌就放空', en:'Shorting every upper-band touch in a trend', fr:'Vendre à découvert chaque contact en tendance'}],
    ['ATR', {zh:'波動', en:'Volatility', fr:'Volatilité'}, {zh:'停損與部位大小', en:'Stops and position size', fr:'Stops et taille de position'}, {zh:'用固定金額停損，不管股性', en:'Fixed-amount stops regardless of how the stock moves', fr:'Stop à montant fixe sans tenir compte du titre'}],
  ]},
  { type:'warn', p:{zh:'所有技術指標都是「機率」而不是「預言」，而且都落後於價格。重大消息（財報、法說會、總體事件）出現時，指標會瞬間失效；遇到這類日子，先看部位大小與停損，而不是看指標。', en:'Every technical indicator is a probability, not a prophecy, and all of them lag price. Major news (earnings, investor calls, macro events) can invalidate them instantly; on such days, look at your position size and stop before any indicator.', fr:'Tout indicateur technique est une probabilité, pas une prophétie, et tous sont en retard sur le prix. Une nouvelle majeure (résultats, réunion investisseurs, macro) peut les invalider en un instant ; ces jours-là, regardez d’abord la taille de position et le stop.'} },
]},

/* ── 6. Chips (Taiwan) ── */
{ id:'chips', i:'fa-people-group', c:'#fb923c',
  nav:{zh:'籌碼面', en:'Positioning', fr:'Positionnement'},
  eyebrow:{zh:'第六章', en:'Chapter 6', fr:'Chapitre 6'},
  h2:{zh:'籌碼面：誰在買、誰在賣', en:'Positioning data: who is buying and selling', fr:'Le positionnement : qui achète, qui vend'},
  blocks:[
  { type:'lead', p:{
    zh:'台股公開的交易資料特別詳細，形成獨特的「籌碼分析」：每天盤後就能查到法人買賣超、融資融券增減，每週能看到大戶持股比例。技術面告訴你價格怎麼走，籌碼面補上<strong class="text-white">是誰推動的</strong>。',
    en:'Taiwan publishes unusually detailed trading data, which has given rise to “chip analysis”: every evening you can see institutional net buying and margin changes, and every week the share held by large holders. Technicals show how price moves; positioning adds <strong class="text-white">who is moving it</strong>.',
    fr:'Taïwan publie des données de marché très détaillées, d’où une « analyse des jetons » propre au pays : chaque soir, les achats nets des institutionnels et les variations de marge ; chaque semaine, la part des gros porteurs. L’analyse technique montre comment le prix bouge ; le positionnement montre <strong class="text-white">qui le fait bouger</strong>.'} },
  { type:'cards', cols:3, items:[
    { i:'fa-building-columns', t:{zh:'三大法人', en:'The three institutional groups', fr:'Les trois groupes institutionnels'},
      p:{zh:'外資、投信、自營商。外資資金大、影響權值股；投信（國內基金）偏好中小型股，季底常有作帳行情；自營商部分含避險部位，參考性較低。看「連續買超天數」比看單日數字有意義。', en:'Foreign investors, investment trusts (domestic funds) and dealers. Foreigners move the heavyweights; trusts favour small and mid caps and often window-dress at quarter-end; dealer flows include hedging and say less. Consecutive days of net buying matter more than one day.', fr:'Investisseurs étrangers, sociétés de gestion locales et courtiers pour compte propre. Les étrangers font bouger les poids lourds ; les fonds locaux préfèrent les petites et moyennes valeurs et embellissent souvent en fin de trimestre ; les flux des courtiers incluent de la couverture. Les séries d’achats nets comptent plus qu’un seul jour.'} },
    { i:'fa-hand-holding-dollar', t:{zh:'融資', en:'Margin buying', fr:'Achat sur marge'},
      p:{zh:'向券商借錢買股票，多為散戶。股價上漲但融資大增，代表散戶追價、籌碼變亂；股價下跌融資卻減少，代表斷頭或停損賣壓出清，有時反而是底部訊號。', en:'Borrowing from the broker to buy, mostly by retail. Rising price with surging margin means retail is chasing and ownership is getting shaky; falling price with shrinking margin means forced selling is clearing out, sometimes a bottoming clue.', fr:'Emprunter au courtier pour acheter, surtout chez les particuliers. Prix en hausse avec marge en forte hausse : les particuliers courent après, la structure se fragilise ; prix en baisse avec marge en recul : les ventes forcées se purgent, parfois signe de creux.'} },
    { i:'fa-arrow-down-wide-short', t:{zh:'融券與券資比', en:'Short selling and short ratio', fr:'Vente à découvert et ratio'},
      p:{zh:'融券是借股票來賣（放空）。券資比＝融券餘額 ÷ 融資餘額。券資比高的股票若持續上漲，空方被迫回補會推升股價，稱為軋空。除權息前後有強制回補日，可以留意。', en:'Short selling means borrowing shares to sell. Short ratio = short balance ÷ margin balance. When a heavily shorted stock keeps rising, forced covering pushes it higher: a short squeeze. Taiwan forces covering before dividend dates, which is worth watching.', fr:'Vendre à découvert, c’est emprunter des titres pour les vendre. Ratio = encours vendeur ÷ encours acheteur à crédit. Si une action très shortée continue de monter, les rachats forcés l’accélèrent : short squeeze. À Taïwan, les positions courtes doivent être rachetées avant les dates de dividende.'} },
    { i:'fa-chart-pie', t:{zh:'集保大戶持股', en:'Large-holder share', fr:'Part des gros porteurs'},
      p:{zh:'集保結算所每週公布股權分散表。常見看法：持股 400 張或 1,000 張以上的大戶比例持續上升，散戶比例下降，代表籌碼集中，是偏多的背景條件。', en:'Taiwan’s depository (TDCC) publishes a weekly shareholding distribution. A common reading: the share held by accounts with 400 or 1,000+ lots rising while retail falls means ownership is concentrating, a bullish backdrop.', fr:'Le dépositaire taïwanais (TDCC) publie chaque semaine la répartition de l’actionnariat. Lecture courante : si la part des comptes de 400 ou 1 000 lots et plus augmente pendant que celle des petits porteurs baisse, la détention se concentre, contexte favorable.'} },
    { i:'fa-magnifying-glass-chart', t:{zh:'分點券商', en:'Broker-branch flows', fr:'Flux par agence de courtage'},
      p:{zh:'可以查到每家券商分點在某檔股票的買賣張數，用來追蹤「主力」。但同一分點可能是很多不同客戶，解讀要保守；短期集中大量買進的陌生分點，也可能是隔日沖。', en:'You can see each broker branch’s buying and selling in a stock, which people use to track “main players”. A branch serves many clients, so read it cautiously; an unfamiliar branch buying heavily may be an overnight flipper.', fr:'On peut voir les achats et ventes de chaque agence de courtage sur un titre, pour suivre les « gros joueurs ». Une agence sert de nombreux clients : prudence ; une agence inconnue qui achète massivement peut être un spéculateur qui revend le lendemain.'} },
    { i:'fa-earth-europe', t:{zh:'在歐美怎麼看', en:'Equivalents in Europe and the US', fr:'Équivalents en Europe et aux États-Unis'},
      p:{zh:'歐美沒有每日法人買賣超。可參考：美國的放空比例（short interest，每月兩次）、13F 機構持股（每季）、內部人申報；法國 AMF 會公布持有 0.5% 以上淨空單的部位。', en:'Europe and the US have no daily institutional net-buying data. Look instead at short interest (US, twice a month), 13F institutional holdings (quarterly), insider filings, and in France the AMF’s list of net short positions of 0.5% or more.', fr:'Pas de données quotidiennes d’achats institutionnels en Europe ni aux États-Unis. On regarde plutôt le short interest (États-Unis, deux fois par mois), les déclarations 13F (trimestrielles), les déclarations des dirigeants et, en France, les positions courtes nettes de 0,5 % et plus publiées par l’AMF.'} },
  ]},
  { type:'table', head:[{zh:'資料', en:'Data', fr:'Donnée'}, {zh:'官方來源', en:'Official source', fr:'Source officielle'}, {zh:'更新頻率', en:'Frequency', fr:'Fréquence'}, {zh:'方便查詢的地方', en:'Easy to read at', fr:'Où la lire facilement'}], rows:[
    [{zh:'三大法人買賣超', en:'Institutional net buying', fr:'Achats nets institutionnels'}, {zh:'證交所 TWSE、櫃買中心 TPEx', en:'TWSE, TPEx', fr:'TWSE, TPEx'}, {zh:'每個交易日盤後', en:'Every trading day after the close', fr:'Chaque séance après clôture'}, {zh:'券商 App、Yahoo 股市、Goodinfo', en:'Broker apps, Yahoo Finance Taiwan, Goodinfo', fr:'Applis de courtage, Yahoo Taïwan, Goodinfo'}],
    [{zh:'融資融券餘額', en:'Margin and short balances', fr:'Encours de marge et de découvert'}, {zh:'證交所、櫃買中心', en:'TWSE, TPEx', fr:'TWSE, TPEx'}, {zh:'每個交易日盤後', en:'Every trading day after the close', fr:'Chaque séance après clôture'}, {zh:'券商 App、Goodinfo', en:'Broker apps, Goodinfo', fr:'Applis de courtage, Goodinfo'}],
    [{zh:'股權分散表', en:'Shareholding distribution', fr:'Répartition de l’actionnariat'}, {zh:'集保結算所 TDCC', en:'TDCC', fr:'TDCC'}, {zh:'每週', en:'Weekly', fr:'Hebdomadaire'}, {zh:'集保網站、Goodinfo、各籌碼網站', en:'TDCC website, Goodinfo, positioning sites', fr:'Site TDCC, Goodinfo'}],
    [{zh:'重大訊息、月營收、財報', en:'Material news, monthly sales, statements', fr:'Informations importantes, CA mensuel, comptes'}, {zh:'公開資訊觀測站 MOPS', en:'MOPS', fr:'MOPS'}, {zh:'即時／每月 10 日前／每季', en:'Real time / by the 10th monthly / quarterly', fr:'Temps réel / avant le 10 du mois / trimestriel'}, {zh:'MOPS、券商 App', en:'MOPS, broker apps', fr:'MOPS, applis de courtage'}],
    [{zh:'法國淨空單', en:'Net short positions (France)', fr:'Positions courtes nettes (France)'}, {zh:'AMF', en:'AMF', fr:'AMF'}, {zh:'申報即公布', en:'When declared', fr:'À chaque déclaration'}, {zh:'AMF 網站', en:'AMF website', fr:'Site de l’AMF'}],
  ]},
  { type:'note', p:{zh:'籌碼是「背景」而不是「訊號」：最好的組合是技術面出現買點（例如帶量突破），同時籌碼面支持（法人連續買超、融資沒有暴增），兩者方向一致時再進場。', en:'Positioning is context, not a trigger. The best setups line up a technical entry (say, a breakout on volume) with supportive positioning (institutions buying for several days, margin not exploding) before you act.', fr:'Le positionnement est un contexte, pas un déclencheur. Les meilleures configurations combinent un signal technique (cassure avec volume) et un positionnement favorable (achats institutionnels répétés, marge stable) avant d’agir.'} },
]},

/* ── 7. Lab ── */
{ id:'lab-sec', i:'fa-flask', c:'#22d3ee',
  nav:{zh:'互動實驗室', en:'Chart lab', fr:'Labo'},
  eyebrow:{zh:'第七章', en:'Chapter 7', fr:'Chapitre 7'},
  h2:{zh:'互動實驗室：把指標疊上去，親手驗證', en:'Chart lab: overlay the indicators and test them yourself', fr:'Labo : superposez les indicateurs et testez-les'},
  blocks:[
  { type:'lead', p:{
    zh:'下面是一張可以操作的K線圖：勾選均線與布林通道、切換副圖指標，拖動「回放」滑桿把未來遮起來，一根一根往前推，練習在<strong class="text-white">不知道結果</strong>的情況下做判斷。',
    en:'Below is a live candlestick chart: switch on averages and bands, change the lower indicator, and drag the replay slider to hide the future and step forward one bar at a time, practising decisions <strong class="text-white">without knowing the outcome</strong>.',
    fr:'Voici un graphique interactif : activez moyennes et bandes, changez l’indicateur du bas, et faites glisser le curseur de relecture pour masquer le futur et avancer barre par barre, afin de décider <strong class="text-white">sans connaître la suite</strong>.'} },
  { type:'lab' },
  { type:'h3', t:{zh:'練習任務', en:'Exercises', fr:'Exercices'} },
  { type:'steps', items:[
    { t:{zh:'判斷趨勢', en:'Name the trend', fr:'Identifier la tendance'}, p:{zh:'把滑桿拉到第 150 天左右，只看均線排列與斜率，寫下：多頭、空頭還是盤整？然後按「下一根」二十次，看看你對不對。', en:'Drag to about day 150. Using only the order and slope of the averages, write down: up, down or range? Then press “Next bar” twenty times and check.', fr:'Placez-vous vers le jour 150. Avec seulement l’ordre et la pente des moyennes, notez : haussier, baissier ou range ? Puis appuyez vingt fois sur « Barre suivante ».'} },
    { t:{zh:'有量與沒量的交叉', en:'Crosses with and without volume', fr:'Croisements avec et sans volume'}, p:{zh:'找出圖上所有 ▲，比較交叉當天量有沒有超過黃色的 5 日均量。有量的交叉之後走勢比較好嗎？', en:'Find every ▲ and check whether volume that day beat the yellow 5-day average. Did crosses with volume work out better?', fr:'Repérez chaque ▲ et vérifiez si le volume du jour dépassait la moyenne jaune sur 5 jours. Les croisements avec volume ont-ils mieux fonctionné ?'} },
    { t:{zh:'KD 高檔鈍化', en:'KD stuck high', fr:'KD saturé en zone haute'}, p:{zh:'副圖選 KD，找一段 K 值連續多天在 80 以上的期間。如果一進入 80 就賣，會錯過多少漲幅？', en:'Choose KD and find a stretch where K stays above 80 for days. How much of the rise would you have missed by selling at 80?', fr:'Choisissez KD et trouvez une période où K reste au-dessus de 80. Combien de hausse auriez-vous manqué en vendant à 80 ?'} },
    { t:{zh:'布林壓縮', en:'Bollinger squeeze', fr:'Resserrement de Bollinger'}, p:{zh:'打開布林通道，找通道最窄的地方，看之後是不是出現較大的行情，以及方向是否由第一根突破通道的K棒決定。', en:'Turn on the bands, find the narrowest point, and see whether a bigger move followed and whether the first bar to break out set its direction.', fr:'Activez les bandes, trouvez le point le plus étroit, et observez si un grand mouvement a suivi et si la première bougie sortie en a donné la direction.'} },
    { t:{zh:'MACD 與 0 軸', en:'MACD and the zero line', fr:'MACD et la ligne zéro'}, p:{zh:'副圖選 MACD，比較在 0 軸上方與下方出現的黃金交叉，各自之後的表現。', en:'Choose MACD and compare golden crosses above and below the zero line: which did better afterwards?', fr:'Choisissez le MACD et comparez les croisements au-dessus et en dessous de zéro : lesquels ont mieux fonctionné ?'} },
    { t:{zh:'統計勝率', en:'Count the win rate', fr:'Compter le taux de réussite'}, p:{zh:'按「換一檔隨機股票」十次，每次記下 ▲ 出現後 10 根K棒是漲是跌。你會發現單靠一個訊號，勝率常常接近五成，這就是為什麼停損與風報比比訊號更重要。', en:'Press “New random stock” ten times and record whether price was higher 10 bars after each ▲. A single signal often lands near 50%, which is why stops and risk : reward matter more than signals.', fr:'Appuyez dix fois sur « Nouvelle action aléatoire » et notez si le prix est plus haut 10 barres après chaque ▲. Un signal isolé tourne souvent autour de 50 % : d’où l’importance des stops et du ratio gain/risque.'} },
  ]},
]},

/* ── 8. Real cases: TSMC, MediaTek, Hon Hai, LVMH ── */
{ id:'tsmc', i:'fa-microchip', c:'#f472b6',
  nav:{zh:'個股實例', en:'Real cases', fr:'Cas réels'},
  eyebrow:{zh:'第八章', en:'Chapter 8', fr:'Chapitre 8'},
  h2:{zh:'實戰案例：用真實資料解讀台積電、聯發科、鴻海與法國 LVMH', en:'Real cases: reading TSMC, MediaTek, Hon Hai and France’s LVMH with real data', fr:'Cas réels : lire TSMC, MediaTek, Hon Hai et le français LVMH avec de vraies données'},
  blocks:[
  { type:'lead', p:{
    zh:'這一章用五段真實走勢練習讀圖：台積電兩段、聯發科、鴻海，以及一檔法國股票 LVMH。台股的圖都是<strong class="text-white">證交所公布的真實日成交資料</strong>，法股來自 <strong class="text-white">Euronext Paris</strong>；均線、20 日均量與 KD 都由本頁依公式計算。黃色編號是關鍵的一天，下方逐日說明當時圖上看得到什麼、可以怎麼應對。用上方的按鈕切換案例，建議先只看圖、自己判斷，再對照解讀。',
    en:'This chapter practises on five real stretches: two for TSMC, one each for MediaTek and Hon Hai, and one French stock, LVMH. Taiwan charts use <strong class="text-white">the Taiwan Stock Exchange’s official daily data</strong>, the French one <strong class="text-white">Euronext Paris</strong> data; moving averages, 20-day average volume and KD are computed on this page. Yellow numbers mark key days, explained below: what the chart showed then and how one might respond. Switch cases with the buttons; try reading the chart yourself first, then compare.',
    fr:'Ce chapitre s’exerce sur cinq épisodes réels : deux pour TSMC, un pour MediaTek, un pour Hon Hai et une action française, LVMH. Les graphiques taïwanais utilisent <strong class="text-white">les données quotidiennes officielles de la Bourse de Taïwan</strong>, le français celles d’<strong class="text-white">Euronext Paris</strong> ; moyennes mobiles, volume moyen sur 20 jours et KD sont calculés sur cette page. Les numéros jaunes marquent les jours clés, commentés plus bas. Changez de cas avec les boutons ; essayez d’abord de lire le graphique vous-même.'} },
  { type:'h3', t:{zh:'台股：台積電、聯發科、鴻海', en:'Taiwan: TSMC, MediaTek, Hon Hai', fr:'Taïwan : TSMC, MediaTek, Hon Hai'} },
  { type:'cases', g:'tw', keys:['y2024', 'y2025', 'mtk2025', 'hh2024'] },
  { type:'h3', t:{zh:'法國：LVMH（巴黎泛歐交易所）', en:'France: LVMH (Euronext Paris)', fr:'France : LVMH (Euronext Paris)'} },
  { type:'case', k:'lvmh2025' },
  { type:'points', k:'lvmh2025' },
  { type:'table', head:[{zh:'項目', en:'Item', fr:'Point'}, {zh:'台股', en:'Taiwan', fr:'Taïwan'}, {zh:'法股（Euronext Paris）', en:'France (Euronext Paris)', fr:'France (Euronext Paris)'}], rows:[
    [{zh:'漲跌幅限制', en:'Daily price limit', fr:'Limite quotidienne'}, {zh:'±10%，會出現一字漲停或跌停', en:'±10%, so locked limit-up or limit-down days occur', fr:'±10 %, d’où des séances bloquées à la limite'}, {zh:'沒有；價格大幅變動時只會短暫暫停撮合', en:'None; large moves only trigger brief trading halts', fr:'Aucune ; seules de brèves interruptions en cas de forte variation'}],
    [{zh:'成交量單位', en:'Volume unit', fr:'Unité de volume'}, {zh:'張（1 張＝1,000 股），零股另計', en:'Lots of 1,000 shares; odd lots counted separately', fr:'Lots de 1 000 actions ; lots impairs à part'}, {zh:'股', en:'Shares', fr:'Actions'}],
    [{zh:'K線配色', en:'Candle colours', fr:'Couleurs'}, {zh:'紅漲綠跌', en:'Red up, green down', fr:'Rouge en hausse, vert en baisse'}, {zh:'綠漲紅跌', en:'Green up, red down', fr:'Vert en hausse, rouge en baisse'}],
    [{zh:'財報公布時間', en:'Results timing', fr:'Publication des résultats'}, {zh:'多在盤後，部分在盤中', en:'Mostly after the close, some during trading', fr:'Surtout après la clôture, parfois en séance'}, {zh:'多在收盤後（17:35 之後）或開盤前，不在盤中，所以反應集中在開盤跳空', en:'Usually after the 17:35 close or before the open, not during trading, so the reaction shows up as an opening gap', fr:'Généralement après la clôture de 17 h 35 ou avant l’ouverture, pas en séance : la réaction se lit dans le gap d’ouverture'}],
    [{zh:'交易成本', en:'Trading costs', fr:'Frais'}, {zh:'手續費 0.1425%（常有折扣）＋賣出證交稅 0.3%', en:'0.1425% commission (often discounted) plus 0.3% tax on sales', fr:'Commission de 0,1425 % (souvent remisée) et taxe de 0,3 % à la vente'}, {zh:'券商手續費＋買進時 0.4% 金融交易稅（市值超過 10 億歐元的法國公司）', en:'Broker fees plus 0.4% financial transaction tax on purchases (French companies above €1bn)', fr:'Frais de courtage et taxe sur les transactions financières de 0,4 % à l’achat (sociétés françaises de plus d’un milliard d’euros)'}],
    [{zh:'期貨與選擇權結算日', en:'Derivatives expiry', fr:'Échéances des dérivés'}, {zh:'每月第三個星期三', en:'Third Wednesday of each month', fr:'Troisième mercredi du mois'}, {zh:'每月第三個星期五（季月量特別大）', en:'Third Friday of each month (heaviest in quarter-end months)', fr:'Troisième vendredi du mois (plus marqué en fin de trimestre)'}],
  ]},
  { type:'h3', t:{zh:'自己查：抓台股與法股的日資料', en:'Look it up yourself: daily data for Taiwan and French stocks', fr:'À vous : les données quotidiennes des actions taïwanaises et françaises'} },
  { type:'code', t:{zh:'Python：從證交所抓一個月的日成交資料（上市股票）', en:'Python: one month of daily data from the TWSE (listed stocks)', fr:'Python : un mois de données quotidiennes depuis la TWSE (actions cotées)'}, src:
`import requests, pandas as pd

def twse_month(stock="2330", yyyymm="202504"):
    url = "https://www.twse.com.tw/rwd/zh/afterTrading/STOCK_DAY"
    j = requests.get(url, params={"date": yyyymm + "01", "stockNo": stock, "response": "json"}).json()
    df = pd.DataFrame(j["data"], columns=j["fields"])
    num = lambda s: pd.to_numeric(s.str.replace(",", ""), errors="coerce")
    df["lots"] = (num(df["成交股數"]) / 1000).round()  # 1 lot = 1,000 shares
    for col in ["開盤價", "最高價", "最低價", "收盤價"]:
        df[col] = num(df[col])
    return df

print(twse_month("2330", "202504").tail())
# Query politely: one request every few seconds, or the site blocks you for a while.
# OTC (TPEx) stocks are served by the TPEx website instead.` },
  { type:'code', t:{zh:'Python：從 Euronext 下載法股日資料（以 LVMH 為例）', en:'Python: daily data for a French stock from Euronext (LVMH example)', fr:'Python : données quotidiennes d’une action française depuis Euronext (exemple LVMH)'}, src:
`import io, requests, pandas as pd

def euronext(isin="FR0000121014", mic="XPAR", start="2025-01-01", end="2025-07-31"):
    # ISIN: LVMH FR0000121014, TotalEnergies FR0000120271, BNP Paribas FR0000131104
    url = f"https://live.euronext.com/en/ajax/AwlHistoricalPrice/getFullDownloadAjax/{isin}-{mic}"
    params = {"format": "csv", "decimal_separator": ".", "date_form": "Y-m-d",
              "adjusted": "N", "startdate": start, "enddate": end}
    text = requests.get(url, params=params).text
    df = pd.read_csv(io.StringIO(text), sep=";", skiprows=3)  # 3 title lines before the header
    df["Date"] = pd.to_datetime(df["Date"], dayfirst=True)
    return df.sort_values("Date")[["Date", "Open", "High", "Low", "Close", "Number of Shares"]]

print(euronext().tail())
# Euronext only serves roughly the last two years of daily history.` },
  { type:'note', p:{zh:'換成其他股票練習：台股可以試 2308（台達電）、2881（富邦金）或 0050（元大台灣50），法股可以試 TTE（TotalEnergies）或 BNP（法國巴黎銀行）。挑一段大漲或大跌，依照本章的順序問自己：均線排列如何？關鍵K棒的量是均量的幾倍？有沒有缺口？KD 在哪一區？同族群裡誰先站回季線？每一個進場點的停損會放在哪裡？', en:'Practise on other stocks: in Taiwan try 2308 (Delta Electronics), 2881 (Fubon Financial) or 0050 (Yuanta Taiwan 50); in Paris try TTE (TotalEnergies) or BNP (BNP Paribas). Pick a big rise or fall and ask in the order of this chapter: how are the averages aligned? How many times average volume did the key candles trade? Are there gaps? Where is KD? Which stock in the sector reclaimed its 60-day line first? Where would the stop go for each entry?', fr:'Entraînez-vous sur d’autres titres : à Taïwan 2308 (Delta Electronics), 2881 (Fubon Financial) ou 0050 (Yuanta Taiwan 50) ; à Paris TTE (TotalEnergies) ou BNP (BNP Paribas). Choisissez une forte hausse ou baisse et demandez-vous, dans l’ordre du chapitre : comment les moyennes sont-elles alignées ? Combien de fois le volume moyen les bougies clés ont-elles échangé ? Y a-t-il des gaps ? Où est le KD ? Quel titre du secteur a repris sa MM60 le premier ? Où placer le stop à chaque entrée ?'} },
  { type:'warn', p:{zh:'以上是事後回顧，用來學習讀圖，不是對任何個股的買賣建議。事後看每個訊號都很清楚，當下卻常同時出現互相矛盾的訊號；這正是需要事先寫好停損與部位大小的原因。', en:'This is a look back for learning to read charts, not a recommendation on any stock. In hindsight every signal looks obvious; in real time signals often conflict, which is exactly why stops and position size must be set in advance.', fr:'Il s’agit d’une relecture a posteriori pour apprendre à lire un graphique, pas d’une recommandation sur aucun titre. Après coup, chaque signal paraît évident ; sur le moment, ils se contredisent souvent, d’où la nécessité de fixer stops et taille de position à l’avance.'} },
]},

/* ── 9. Tools ── */
{ id:'tools', i:'fa-toolbox', c:'#38bdf8',
  nav:{zh:'看盤工具', en:'Tools', fr:'Outils'},
  eyebrow:{zh:'第九章', en:'Chapter 9', fr:'Chapitre 9'},
  h2:{zh:'看盤工具：在哪裡看、怎麼設定', en:'Charting tools: where to look and how to set up', fr:'Outils graphiques : où regarder et comment configurer'},
  blocks:[
  { type:'table', head:[{zh:'工具', en:'Tool', fr:'Outil'}, {zh:'適合做什麼', en:'Good for', fr:'Idéal pour'}, {zh:'費用', en:'Cost', fr:'Coût'}, {zh:'實務小技巧', en:'Practical tip', fr:'Astuce'}], rows:[
    ['TradingView', {zh:'畫線、疊指標、多市場（台股、美股、歐股、加密貨幣）、價格警示、Pine Script 自寫指標', en:'Drawing, indicators, many markets (Taiwan, US, Europe, crypto), alerts, custom Pine Script indicators', fr:'Tracés, indicateurs, nombreux marchés (Taïwan, États-Unis, Europe, crypto), alertes, indicateurs Pine Script'}, {zh:'免費版可用，指標數與警示數有限；付費解鎖更多', en:'Free tier with limited indicators and alerts; paid plans unlock more', fr:'Gratuit avec limites d’indicateurs et d’alertes ; offres payantes'}, {zh:'把常用版面存成模板；在設定裡把K線顏色改成紅漲綠跌', en:'Save your layout as a template; set the candle colours you are used to', fr:'Enregistrez votre mise en page ; réglez les couleurs des bougies'}],
    [{zh:'券商 App', en:'Broker apps', fr:'Applis de courtage'}, {zh:'即時報價、下單、法人籌碼、條件單與觸價單', en:'Real-time quotes, orders, positioning data, conditional and stop orders', fr:'Cotations en temps réel, ordres, données de positionnement, ordres conditionnels'}, {zh:'開戶即可免費使用', en:'Free with an account', fr:'Gratuit avec un compte'}, {zh:'學會設「觸價停損單」，讓停損不靠意志力', en:'Learn to place stop orders so exits do not rely on willpower', fr:'Apprenez les ordres stop pour ne pas dépendre de votre volonté'}],
    [{zh:'XQ 全球贏家', en:'XQ (Taiwan)', fr:'XQ (Taïwan)'}, {zh:'台股選股、盤中警示、XS 腳本寫自訂指標與策略回測', en:'Taiwan stock screening, intraday alerts, XS scripts for custom indicators and backtests', fr:'Filtrage d’actions taïwanaises, alertes, scripts XS et backtests'}, {zh:'部分券商提供免費版，進階功能付費', en:'Free versions through some brokers; advanced features paid', fr:'Versions gratuites via certains courtiers ; fonctions avancées payantes'}, {zh:'用選股條件每天自動篩出「帶量突破月線」的名單', en:'Screen daily for “breaking the 20MA on volume”', fr:'Filtrer chaque jour « cassure de la MM20 avec volume »'}],
    [{zh:'Yahoo 股市／Goodinfo', en:'Yahoo Finance / Goodinfo', fr:'Yahoo Finance / Goodinfo'}, {zh:'快速查K線、法人、融資融券、財報與股利歷史', en:'Quick charts, institutional flows, margin, financials and dividend history', fr:'Graphiques rapides, flux institutionnels, marge, comptes et dividendes'}, {zh:'免費', en:'Free', fr:'Gratuit'}, {zh:'Goodinfo 的表格可匯出，方便自己整理', en:'Goodinfo tables can be exported for your own analysis', fr:'Les tableaux Goodinfo s’exportent facilement'}],
    [{zh:'證交所、櫃買中心、MOPS', en:'TWSE, TPEx, MOPS', fr:'TWSE, TPEx, MOPS'}, {zh:'官方原始數據：每日收盤行情、法人、融資融券、重大訊息', en:'Official raw data: daily prices, institutional flows, margin, material news', fr:'Données officielles brutes : cours, flux, marge, informations'}, {zh:'免費', en:'Free', fr:'Gratuit'}, {zh:'數字有疑問時以官方為準', en:'When numbers disagree, the official source wins', fr:'En cas de doute, la source officielle prime'}],
    [{zh:'Boursorama／ABC Bourse', en:'Boursorama / ABC Bourse', fr:'Boursorama / ABC Bourse'}, {zh:'法股與歐股報價、技術圖、新聞、論壇', en:'French and European quotes, charts, news, forums', fr:'Cours français et européens, graphiques, actualités, forums'}, {zh:'免費', en:'Free', fr:'Gratuit'}, {zh:'法股代號如 MC（LVMH）、TTE（TotalEnergies）', en:'French tickers such as MC (LVMH), TTE (TotalEnergies)', fr:'Codes comme MC (LVMH), TTE (TotalEnergies)'}],
    [{zh:'Google 試算表', en:'Google Sheets', fr:'Google Sheets'}, {zh:'用 GOOGLEFINANCE 抓價格，自己算均線、做交易日誌', en:'Pull prices with GOOGLEFINANCE, compute averages, keep a trading journal', fr:'Récupérer les cours via GOOGLEFINANCE, calculer des moyennes, tenir un journal'}, {zh:'免費', en:'Free', fr:'Gratuit'}, {zh:'資料可能延遲或缺漏，只適合日線等級', en:'Data may be delayed or patchy; fine for daily work', fr:'Données parfois retardées : adapté au quotidien'}],
    ['Python', {zh:'批次計算、選股、回測', en:'Batch calculations, screening, backtesting', fr:'Calculs en masse, filtrage, backtests'}, {zh:'免費（yfinance、pandas 等開源套件）', en:'Free (open-source yfinance, pandas, etc.)', fr:'Gratuit (yfinance, pandas, etc.)'}, {zh:'yfinance 為非官方資料來源，重要決策請交叉比對', en:'yfinance is unofficial; cross-check before important decisions', fr:'yfinance n’est pas officiel : recoupez'}],
  ]},
  { type:'h3', t:{zh:'設定一個實用的看盤版面（以 TradingView 或券商軟體為例）', en:'Set up a practical chart layout (TradingView or a broker platform)', fr:'Configurer un espace graphique pratique (TradingView ou plateforme de courtier)'} },
  { type:'steps', items:[
    { t:{zh:'選日K、開還原權值', en:'Daily candles, adjusted prices', fr:'Bougies quotidiennes, cours ajustés'}, p:{zh:'週期選「日」，在設定中開啟還原權值（TradingView 是 Adjust for dividends），避免除息造成的假跳空。', en:'Pick the daily timeframe and switch on dividend adjustment (TradingView: “Adjust for dividends”) to remove fake gaps.', fr:'Choisissez l’unité quotidienne et activez l’ajustement des dividendes (« Adjust for dividends » sur TradingView).'} },
    { t:{zh:'加三條均線', en:'Add three averages', fr:'Ajouter trois moyennes'}, p:{zh:'MA 5、20、60（或 20、60、240），用固定顏色，例如短黃、中藍、長紫，久了一眼就能看出排列。', en:'MA 5, 20 and 60 (or 20, 60, 240) in fixed colours, say short yellow, medium blue, long purple, so the alignment reads at a glance.', fr:'MM 5, 20 et 60 (ou 20, 60, 240) en couleurs fixes, par exemple jaune, bleu, violet, pour lire l’alignement d’un coup d’œil.'} },
    { t:{zh:'成交量加均量', en:'Volume with its average', fr:'Volume et sa moyenne'}, p:{zh:'成交量副圖加上 5 日或 20 日均量線，一眼判斷今天是不是放量。', en:'Add a 5 or 20-day average to the volume pane to see instantly whether today is heavy.', fr:'Ajoutez une moyenne 5 ou 20 jours au volume pour voir aussitôt si la séance est chargée.'} },
    { t:{zh:'只加一個擺盪指標', en:'Add a single oscillator', fr:'Un seul oscillateur'}, p:{zh:'KD 或 RSI 二選一，或改用 MACD。版面越乾淨，判斷越快。', en:'KD or RSI, or MACD instead. The cleaner the chart, the faster the decision.', fr:'KD ou RSI, ou bien le MACD. Plus le graphique est épuré, plus la décision est rapide.'} },
    { t:{zh:'畫水平支撐壓力', en:'Draw horizontal levels', fr:'Tracer les niveaux horizontaux'}, p:{zh:'在週K上畫出前高、前低與大量區，再切回日K。這些線比任何指標都重要。', en:'Mark prior highs, lows and high-volume zones on the weekly chart, then return to daily. These lines matter more than any indicator.', fr:'Marquez anciens sommets, creux et zones de volume sur l’hebdomadaire, puis revenez au quotidien. Ces lignes comptent plus que tout indicateur.'} },
    { t:{zh:'設警示，不要盯盤', en:'Set alerts, stop staring', fr:'Poser des alertes'}, p:{zh:'在突破價與停損價設價格警示，讓軟體通知你。盯盤越久，衝動交易越多。', en:'Put price alerts at the breakout and stop levels and let the software notify you. The longer you watch, the more you trade on impulse.', fr:'Placez des alertes au niveau de cassure et au stop. Plus on regarde l’écran, plus on agit sur un coup de tête.'} },
  ]},
]},

/* ── 10. Code ── */
{ id:'code', i:'fa-code', c:'#a78bfa',
  nav:{zh:'自己動手算', en:'Compute it', fr:'Le calculer'},
  eyebrow:{zh:'第十章', en:'Chapter 10', fr:'Chapitre 10'},
  h2:{zh:'自己動手算：Python、試算表與 Pine Script', en:'Compute it yourself: Python, spreadsheets and Pine Script', fr:'Calculez vous-même : Python, tableur et Pine Script'},
  blocks:[
  { type:'lead', p:{
    zh:'自己算一次指標，是理解它最快的方法，也能做選股與回測。以下三段程式碼可以直接複製使用；台股代號在 Yahoo Finance 加 <code>.TW</code>（上市）或 <code>.TWO</code>（上櫃），法股加 <code>.PA</code>。',
    en:'Computing an indicator once is the fastest way to understand it, and it opens the door to screening and backtesting. The three snippets below are ready to copy. On Yahoo Finance, Taiwan tickers take <code>.TW</code> (TWSE) or <code>.TWO</code> (TPEx), Paris tickers <code>.PA</code>.',
    fr:'Calculer un indicateur une fois est le moyen le plus rapide de le comprendre, et cela ouvre la voie au filtrage et aux backtests. Les trois extraits ci-dessous sont prêts à copier. Sur Yahoo Finance, les codes taïwanais prennent <code>.TW</code> ou <code>.TWO</code>, ceux de Paris <code>.PA</code>.'} },
  { type:'code', t:{zh:'Python：抓資料並計算均線、RSI、KD、MACD、ATR', en:'Python: fetch data and compute MA, RSI, KD, MACD, ATR', fr:'Python : récupérer les données et calculer MM, RSI, KD, MACD, ATR'}, src:
`# pip install yfinance pandas
import yfinance as yf
import pandas as pd

df = yf.Ticker("2330.TW").history(period="2y", auto_adjust=True)   # adjusted OHLCV
c, h, l, v = df["Close"], df["High"], df["Low"], df["Volume"]

# Moving averages and volume average
for n in (5, 20, 60):
    df[f"MA{n}"] = c.rolling(n).mean()
df["VMA20"] = v.rolling(20).mean()

# RSI 14 (Wilder smoothing = EMA with alpha 1/14)
d = c.diff()
gain = d.clip(lower=0).ewm(alpha=1/14, adjust=False).mean()
loss = (-d.clip(upper=0)).ewm(alpha=1/14, adjust=False).mean()
df["RSI14"] = 100 - 100 / (1 + gain / loss)

# KD (9,3,3): K = 2/3 K_prev + 1/3 RSV, D = 2/3 D_prev + 1/3 K
rsv = (c - l.rolling(9).min()) / (h.rolling(9).max() - l.rolling(9).min()) * 100
df["K"] = rsv.ewm(alpha=1/3, adjust=False).mean()
df["D"] = df["K"].ewm(alpha=1/3, adjust=False).mean()

# MACD (12,26,9)
df["DIF"] = c.ewm(span=12, adjust=False).mean() - c.ewm(span=26, adjust=False).mean()
df["MACD"] = df["DIF"].ewm(span=9, adjust=False).mean()
df["OSC"] = df["DIF"] - df["MACD"]

# ATR 14 and Bollinger Bands (20, 2)
tr = pd.concat([h - l, (h - c.shift()).abs(), (l - c.shift()).abs()], axis=1).max(axis=1)
df["ATR14"] = tr.ewm(alpha=1/14, adjust=False).mean()
sd = c.rolling(20).std(ddof=0)
df["BB_up"], df["BB_dn"] = df["MA20"] + 2 * sd, df["MA20"] - 2 * sd

# Screen: golden cross on at least 1.5x average volume
cross = (df["MA5"] > df["MA20"]) & (df["MA5"].shift() <= df["MA20"].shift())
signal = cross & (v > 1.5 * df["VMA20"])
print(df.loc[signal, ["Close", "MA5", "MA20", "Volume"]].tail(10))` },
  { type:'code', t:{zh:'Google 試算表：抓股價並算 20 日均線', en:'Google Sheets: pull prices and a 20-day average', fr:'Google Sheets : cours et moyenne 20 jours'}, src:
`A1:  =GOOGLEFINANCE("TPE:2330", "all", TODAY()-200, TODAY())
     -> columns: Date | Open | High | Low | Close | Volume
G21: =AVERAGE(E2:E21)                       // 20-day MA, drag down
H21: =IF(AND(E21>G21, E20<=G20), "cross up", "")
I21: =F21 / AVERAGE(F2:F21)                 // volume vs 20-day average
// Paris example: =GOOGLEFINANCE("EPA:MC", "close", TODAY()-200, TODAY())` },
  { type:'code', t:{zh:'TradingView Pine Script：放量黃金交叉＋警示', en:'TradingView Pine Script: golden cross on volume, with alert', fr:'Pine Script TradingView : croisement doré avec volume et alerte'}, src:
`//@version=6
indicator("MA cross with volume", overlay=true)
fast  = ta.sma(close, 5)
slow  = ta.sma(close, 20)
volOk = volume > ta.sma(volume, 20) * 1.5
up    = ta.crossover(fast, slow) and volOk
dn    = ta.crossunder(fast, slow)
plot(fast, "MA5", color.orange)
plot(slow, "MA20", color.aqua)
plotshape(up, "Cross up", shape.triangleup, location.belowbar, color.red, size=size.small)
plotshape(dn, "Cross down", shape.triangledown, location.abovebar, color.gray, size=size.small)
alertcondition(up, "Golden cross on volume", "MA5 crossed above MA20 on 1.5x volume")` },
  { type:'note', p:{zh:'不同軟體算出來的 KD、RSI 可能差一點點，原因通常是起始值（KD 的第一個值設 50 或直接用 RSV）、是否還原權值、以及資料長度。差異會隨天數增加而消失，不影響判讀；但做回測時要固定一種算法。', en:'KD and RSI can differ slightly between platforms, usually because of the starting value (KD seeded at 50 or at the first RSV), price adjustment and data length. The gap fades with more history and does not change the reading, but a backtest should stick to one method.', fr:'KD et RSI peuvent légèrement différer selon les logiciels, à cause de la valeur de départ (KD initialisé à 50 ou au premier RSV), de l’ajustement des cours et de la profondeur d’historique. L’écart disparaît avec le temps, mais un backtest doit garder une seule méthode.'} },
]},

/* ── 11. Practice ── */
{ id:'practice', i:'fa-clipboard-check', c:'#facc15',
  nav:{zh:'實戰與風控', en:'Practice & risk', fr:'Pratique & risque'},
  eyebrow:{zh:'第十一章', en:'Chapter 11', fr:'Chapitre 11'},
  h2:{zh:'實戰流程：從選股到出場，以及怎麼控制風險', en:'In practice: from screening to exit, and how to control risk', fr:'En pratique : du filtrage à la sortie, et la maîtrise du risque'},
  blocks:[
  { type:'lead', p:{
    zh:'指標只回答「什麼時候可能有機會」。真正決定長期成敗的，是<strong class="text-white">每次虧多少、賺多少、做多大</strong>。一筆交易進場前，就要能用一句話說完：「因為＿＿進場，跌破＿＿出場，目標＿＿，買＿＿股。」',
    en:'Indicators only answer “when might there be an opportunity”. What decides long-run results is <strong class="text-white">how much you lose, how much you make and how big you trade</strong>. Before entering, you should be able to say in one sentence: “I buy because ___, I exit below ___, my target is ___, and I buy ___ shares.”',
    fr:'Les indicateurs répondent seulement à « quand une occasion peut-elle se présenter ». Ce qui décide du résultat à long terme, c’est <strong class="text-white">combien on perd, combien on gagne et quelle taille on prend</strong>. Avant d’entrer, il faut pouvoir dire : « J’achète parce que ___, je sors sous ___, mon objectif est ___, j’achète ___ actions. »'} },
  { type:'steps', items:[
    { t:{zh:'盤前（約 10 分鐘）', en:'Before the open (about 10 min)', fr:'Avant l’ouverture (10 min)'}, p:{zh:'看美股收盤與台指期夜盤，確認今天有沒有持股的重大訊息或除權息，檢查每檔持股的停損價還在不在。', en:'Check the overnight US close and index futures, any material news or dividend dates for your holdings, and that each position still has its stop.', fr:'Regardez la clôture américaine et les contrats à terme, les nouvelles ou dates de dividende de vos titres, et vérifiez que chaque position a son stop.'} },
    { t:{zh:'盤中：只處理警示', en:'During the session: alerts only', fr:'En séance : seulement les alertes'}, p:{zh:'不盯盤。警示響了，對照計畫執行：觸及停損就出，突破成立才進。計畫外的衝動交易，記在日誌裡檢討。', en:'Do not watch every tick. When an alert fires, follow the plan: stop hit means out, a confirmed breakout means in. Write any impulse trade in your journal for review.', fr:'Ne surveillez pas chaque tick. Quand une alerte sonne, suivez le plan : stop touché, on sort ; cassure confirmée, on entre. Notez tout achat impulsif dans le journal.'} },
    { t:{zh:'盤後（約 20 分鐘）', en:'After the close (about 20 min)', fr:'Après la clôture (20 min)'}, p:{zh:'跑一次選股條件（例如：多頭排列＋帶量突破＋法人買超），挑三到五檔放進觀察清單，畫好支撐壓力、設好隔天的警示。', en:'Run your screen (for example: bullish alignment + breakout on volume + institutional buying), pick three to five names for the watchlist, draw levels and set tomorrow’s alerts.', fr:'Lancez votre filtre (par exemple : alignement haussier + cassure avec volume + achats institutionnels), retenez trois à cinq titres, tracez les niveaux et posez les alertes du lendemain.'} },
    { t:{zh:'每週：檢討日誌', en:'Weekly: review the journal', fr:'Chaque semaine : relire le journal'}, p:{zh:'統計勝率、平均獲利、平均虧損，找出最常犯的錯誤。數字會告訴你哪一種進場方式真的適合你。', en:'Tally win rate, average gain and average loss, and find your most frequent mistake. The numbers show which setups actually work for you.', fr:'Calculez taux de réussite, gain moyen et perte moyenne, et repérez votre erreur la plus fréquente. Les chiffres disent quelles configurations vous conviennent vraiment.'} },
  ]},
  { type:'h3', t:{zh:'交易計畫範本', en:'Trade plan template', fr:'Modèle de plan de trade'} },
  { type:'table', head:[{zh:'欄位', en:'Field', fr:'Champ'}, {zh:'範例', en:'Example', fr:'Exemple'}, {zh:'為什麼重要', en:'Why it matters', fr:'Pourquoi c’est important'}], rows:[
    [{zh:'進場理由', en:'Reason to enter', fr:'Raison d’entrer'}, {zh:'多頭排列，帶量（2 倍均量）突破 3 個月箱型上緣 100 元', en:'Bullish alignment; breakout above a 3-month range at 100 on twice average volume', fr:'Alignement haussier ; cassure d’un range de 3 mois à 100 avec deux fois le volume moyen'}, {zh:'寫不出理由就不要進場', en:'If you cannot write it, do not trade it', fr:'Si on ne peut pas l’écrire, on ne le fait pas'}],
    [{zh:'停損', en:'Stop', fr:'Stop'}, {zh:'94 元（跌回箱內且低於 2×ATR）', en:'94 (back inside the range, beyond 2 × ATR)', fr:'94 (retour dans le range, au-delà de 2 × ATR)'}, {zh:'證明自己錯了的價格，進場前就決定', en:'The price that proves you wrong, set before entry', fr:'Le prix qui prouve qu’on a tort, fixé avant l’entrée'}],
    [{zh:'目標', en:'Target', fr:'Objectif'}, {zh:'112 元（箱高 12 元往上量一次）', en:'112 (range height of 12 projected up)', fr:'112 (hauteur du range de 12 reportée)'}, {zh:'算出風報比，太低就放棄', en:'Gives the risk : reward; skip if too low', fr:'Donne le ratio ; passer s’il est trop faible'}],
    [{zh:'部位大小', en:'Position size', fr:'Taille'}, {zh:'總資金 1% 風險 ÷ 每股風險 6 元', en:'1% of capital at risk ÷ 6 per share', fr:'1 % du capital ÷ 6 par action'}, {zh:'讓任何一筆虧損都不致命', en:'Keeps any single loss survivable', fr:'Aucune perte isolée n’est fatale'}],
    [{zh:'出場後紀錄', en:'After the exit', fr:'Après la sortie'}, {zh:'結果、是否照計畫、情緒、截圖', en:'Result, plan followed or not, emotions, screenshot', fr:'Résultat, plan suivi ou non, émotions, capture'}, {zh:'日誌是唯一能讓你進步的資料', en:'The journal is the only data that makes you better', fr:'Le journal est la seule donnée qui fait progresser'}],
  ]},
  { type:'h3', t:{zh:'部位大小與成本計算器', en:'Position size and cost calculator', fr:'Calculateur de taille et de coûts'} },
  { type:'calc' },
  { type:'cards', cols:3, items:[
    { i:'fa-hand', t:{zh:'三種停損方法', en:'Three ways to set a stop', fr:'Trois façons de placer un stop'},
      p:{zh:'技術停損：跌破型態低點、頸線或關鍵均線。波動停損：進場價減 2 倍 ATR。百分比停損：固定虧損 7%～8% 出場。最好以技術位為主，再用 ATR 檢查是否太近。', en:'Technical: below the pattern low, neckline or a key average. Volatility: entry minus 2 × ATR. Percentage: a fixed 7 to 8% loss. Lead with the technical level and use ATR to check it is not too tight.', fr:'Technique : sous le plus bas de la figure, la ligne de cou ou une moyenne clé. Volatilité : entrée moins 2 × ATR. Pourcentage : perte fixe de 7 à 8 %. Partez du niveau technique et vérifiez avec l’ATR qu’il n’est pas trop serré.'} },
    { i:'fa-percent', t:{zh:'1% 法則', en:'The 1% rule', fr:'La règle du 1 %'},
      p:{zh:'每筆交易最多虧總資金的 1%～2%。連續虧十次也只少一成左右，還有機會翻身；若每次押 20%，連虧三次就難以回本。', en:'Risk at most 1 to 2% of capital per trade. Ten losses in a row cost about 10% and you can recover; betting 20% each time, three losses leave a hole that is very hard to climb out of.', fr:'Ne risquez que 1 à 2 % du capital par position. Dix pertes d’affilée coûtent environ 10 % et l’on s’en remet ; à 20 % par pari, trois pertes creusent un trou difficile à combler.'} },
    { i:'fa-scale-unbalanced-flip', t:{zh:'風報比與勝率', en:'Risk : reward and win rate', fr:'Ratio et taux de réussite'},
      p:{zh:'風報比 1:2 時，勝率只要超過約 33% 就能打平（未計成本）；風報比 1:1 時勝率要超過 50%。好的交易者往往勝率不高，但賺的時候賺得比賠的時候多。', en:'At 1 : 2 you break even above about a 33% win rate before costs; at 1 : 1 you need over 50%. Good traders often win less than half the time but make more on winners than they lose on losers.', fr:'Avec un ratio de 1 : 2, l’équilibre est atteint à environ 33 % de réussite hors frais ; à 1 : 1, il faut plus de 50 %. Les bons traders gagnent souvent moins d’une fois sur deux, mais gagnent plus qu’ils ne perdent.'} },
    { i:'fa-vial-circle-check', t:{zh:'回測與前測', en:'Backtest, then forward test', fr:'Backtest, puis test en réel'},
      p:{zh:'先用歷史資料回測規則（至少涵蓋多頭、空頭、盤整各一段），再用小金額或模擬單實際跑幾個月。回測漂亮、前測失敗，通常是參數過度最佳化。', en:'Backtest the rules on history covering at least one bull, one bear and one range, then run them for a few months with small money or paper trades. Great backtest, poor forward test usually means overfitting.', fr:'Testez les règles sur un historique couvrant au moins une hausse, une baisse et un range, puis appliquez-les quelques mois avec de petites sommes ou en simulation. Beau backtest, mauvais test réel : souvent du surajustement.'} },
    { i:'fa-book', t:{zh:'交易日誌', en:'Trading journal', fr:'Journal de trading'},
      p:{zh:'用試算表就夠：日期、代號、進場理由、進出價、停損、股數、損益、是否照計畫、情緒與截圖。三個月後回頭看，會比任何指標都有用。', en:'A spreadsheet is enough: date, ticker, reason, entry and exit, stop, shares, P&L, plan followed, emotions and a screenshot. Three months later it will teach you more than any indicator.', fr:'Un tableur suffit : date, code, raison, entrée et sortie, stop, quantité, résultat, plan suivi, émotions et capture. Trois mois plus tard, il vous apprendra plus que n’importe quel indicateur.'} },
    { i:'fa-brain', t:{zh:'心理與紀律', en:'Psychology and discipline', fr:'Psychologie et discipline'},
      p:{zh:'最常見的失敗不是指標選錯，而是：不停損、虧了加碼攤平、賺一點就跑、連虧後想一次賺回來。把規則寫下來，用觸價單自動執行，減少臨場決定。', en:'Most failures come not from the wrong indicator but from skipping stops, averaging down on losers, cutting winners early and trying to win it all back after a losing streak. Write the rules down and automate exits with stop orders.', fr:'La plupart des échecs ne viennent pas du mauvais indicateur, mais de stops ignorés, de moyennes à la baisse, de gains coupés trop tôt et de la volonté de tout récupérer après une série de pertes. Écrivez vos règles et automatisez les sorties par des ordres stop.'} },
  ]},
  { type:'warn', p:{zh:'技術分析適合有明確規則與停損的短中期交易。若你的目標是長期累積資產，低成本、分散的指數投資（見「投資理財」卷）通常比頻繁交易更有效率；交易成本與稅會大幅侵蝕短線報酬。', en:'Technical analysis suits short to medium-term trading with clear rules and stops. If your goal is long-term wealth, low-cost diversified index investing (see the Personal Investing volume) is usually more efficient than frequent trading; costs and tax eat heavily into short-term returns.', fr:'L’analyse technique convient au trading court et moyen terme avec des règles et des stops clairs. Pour constituer un patrimoine à long terme, l’investissement indiciel diversifié et peu coûteux (voir le volume Investir) est souvent plus efficace ; frais et impôts rongent fortement les gains de court terme.'} },
]},

/* ── 12. Glossary ── */
{ id:'glossary', i:'fa-language', c:'#94a3b8',
  nav:{zh:'名詞表', en:'Glossary', fr:'Glossaire'},
  eyebrow:{zh:'附錄', en:'Appendix', fr:'Annexe'},
  h2:{zh:'三語名詞表', en:'Trilingual glossary', fr:'Glossaire trilingue'},
  blocks:[
  { type:'table', head:['中文', 'English', 'Français'], rows:[
    ['K線／K棒', 'Candlestick', 'Chandelier japonais, bougie'],
    ['開高低收', 'OHLC (open, high, low, close)', 'OHLC (ouverture, plus haut, plus bas, clôture)'],
    ['上影線／下影線', 'Upper / lower shadow (wick)', 'Mèche haute / basse'],
    ['成交量／成交值', 'Volume / traded value', 'Volume / capitaux échangés'],
    ['周轉率', 'Turnover rate', 'Taux de rotation'],
    ['均線', 'Moving average (SMA, EMA)', 'Moyenne mobile (MMS, MME)'],
    ['黃金交叉／死亡交叉', 'Golden cross / death cross', 'Croisement doré / croix de la mort'],
    ['多頭排列', 'Bullish alignment', 'Alignement haussier'],
    ['乖離率', 'Deviation from average (BIAS)', 'Écart à la moyenne'],
    ['支撐／壓力', 'Support / resistance', 'Support / résistance'],
    ['趨勢線', 'Trendline', 'Droite de tendance, oblique'],
    ['頭肩頂', 'Head and shoulders', 'Épaule-tête-épaule (ETE)'],
    ['W 底／M 頭', 'Double bottom / double top', 'Double creux / double sommet'],
    ['頸線', 'Neckline', 'Ligne de cou'],
    ['突破／假突破', 'Breakout / false breakout', 'Cassure / fausse cassure'],
    ['跳空缺口', 'Gap', 'Gap, écart'],
    ['超買／超賣', 'Overbought / oversold', 'Surachat / survente'],
    ['鈍化', 'Indicator pinned at an extreme', 'Indicateur saturé'],
    ['背離', 'Divergence', 'Divergence'],
    ['隨機指標 KD', 'Stochastic oscillator', 'Oscillateur stochastique'],
    ['相對強弱指標', 'Relative Strength Index (RSI)', 'Indice de force relative (RSI)'],
    ['布林通道', 'Bollinger Bands', 'Bandes de Bollinger'],
    ['平均真實波幅', 'Average True Range (ATR)', 'True range moyen (ATR)'],
    ['三大法人', 'Institutional investors (foreign, trusts, dealers)', 'Investisseurs institutionnels'],
    ['融資／融券', 'Margin buying / short selling', 'Achat à crédit / vente à découvert'],
    ['軋空', 'Short squeeze', 'Short squeeze'],
    ['停損／停利', 'Stop-loss / take-profit', 'Stop de protection / prise de bénéfices'],
    ['風險報酬比', 'Risk : reward ratio', 'Ratio gain / risque'],
    ['部位', 'Position', 'Position'],
    ['回測', 'Backtest', 'Backtest, test rétrospectif'],
    ['當沖', 'Day trading', 'Trading intraday'],
    ['還原權值', 'Dividend-adjusted price', 'Cours ajusté des dividendes'],
  ]},
]},
];

/* ═══════════════════════════════════════════════════════════
   UI strings
   ═══════════════════════════════════════════════════════════ */
const I18N = {
zh:{
 'doc.title':'股票技術指標 | K線、成交量與實戰工具',
 'hdr.badge':'技術分析實戰','hdr.title':'股票技術指標：K線、成交量與實戰工具',
 'intro':'技術分析不是算命，而是用價格與成交量整理出「目前誰占上風」的線索，再搭配明確的停損與部位控管，把每一筆交易變成可以檢討、可以改進的決定。這一卷從一根K棒讀起，一路到成交量、均線、型態、擺盪指標與台股特有的籌碼面，每一章都附上實務上怎麼用、在哪個工具上設定。',
 'intro2':'第七章是可以操作的互動K線圖，所有指標都依公式即時計算，還能遮住未來一根一根練習；第八章用台積電、聯發科、鴻海與法國 LVMH 的真實日K資料，逐日解讀五段走勢；第十章提供 Python、Google 試算表與 TradingView 的現成程式碼；第十一章整理每日流程、交易計畫範本與部位大小計算器；最後附三語名詞表。',
 'footer':'本頁為技術分析教育參考，不構成任何投資建議或個股推薦。技術指標只代表機率，可能失效；投資與交易都有虧損本金的風險。手續費、交易稅與市場規則以各券商、證交所、櫃買中心、AMF 等官方公告為準。實驗室中的價格為隨機模擬，與任何真實股票無關。'
},
en:{
 'doc.title':'Stock indicators: candles, volume and practical tools',
 'hdr.badge':'TECHNICAL ANALYSIS IN PRACTICE','hdr.title':'Stock indicators: candles, volume and practical tools',
 'intro':'Technical analysis is not fortune-telling. It reads price and volume for clues about who currently has the upper hand, then pairs them with clear stops and position sizing so that every trade becomes a decision you can review and improve. This volume starts with a single candle and moves through volume, moving averages, chart patterns, oscillators and Taiwan’s positioning data, with each chapter showing how it is used in practice and where to set it up.',
 'intro2':'Chapter 7 is a live candlestick chart whose indicators are computed from their formulas, with a replay mode that hides the future. Chapter 8 reads five real stretches day by day: TSMC, MediaTek, Hon Hai and France’s LVMH. Chapter 10 gives ready-to-use Python, Google Sheets and TradingView code; chapter 11 covers a daily routine, a trade plan template and a position-size calculator; a trilingual glossary closes the volume.',
 'footer':'An educational reference on technical analysis; nothing here is investment advice or a recommendation of any stock. Indicators express probabilities and can fail; investing and trading can lose capital. Fees, transaction taxes and market rules are those published by your broker and by official bodies such as TWSE, TPEx and the AMF. Lab prices are random simulations unrelated to any real stock.'
},
fr:{
 'doc.title':'Indicateurs boursiers : bougies, volume et outils pratiques',
 'hdr.badge':'ANALYSE TECHNIQUE EN PRATIQUE','hdr.title':'Indicateurs boursiers : bougies, volume et outils pratiques',
 'intro':'L’analyse technique n’est pas de la divination. Elle lit le prix et le volume pour savoir qui a l’avantage, puis s’appuie sur des stops et une taille de position claires pour que chaque trade devienne une décision que l’on peut analyser et améliorer. Ce volume part d’une seule bougie et passe par le volume, les moyennes mobiles, les figures, les oscillateurs et les données de positionnement taïwanaises, chaque chapitre montrant l’usage concret et l’outil où le configurer.',
 'intro2':'Le chapitre 7 propose un graphique interactif dont les indicateurs sont calculés par leurs formules, avec un mode de relecture qui masque le futur. Le chapitre 8 décrypte jour par jour cinq épisodes réels : TSMC, MediaTek, Hon Hai et le français LVMH. Le chapitre 10 fournit du code prêt à l’emploi pour Python, Google Sheets et TradingView ; le chapitre 11 présente une routine quotidienne, un modèle de plan de trade et un calculateur de taille de position ; un glossaire trilingue termine le volume.',
 'footer':'Référence pédagogique sur l’analyse technique ; rien ici ne constitue un conseil en investissement ni une recommandation de titre. Les indicateurs expriment des probabilités et peuvent échouer ; investir et trader comportent un risque de perte en capital. Frais, taxes et règles de marché : se référer à votre courtier et aux organismes officiels (TWSE, TPEx, AMF). Les prix du labo sont des simulations aléatoires sans lien avec une action réelle.'
}};
