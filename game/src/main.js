// Ember Court — Duel of the Nine Lanterns.
// A complete card battler: 60 cards in 6 suits, 8 rivals, 12 achievements, 10 relics,
// 9 lanterns to light. Click a hand card to play it (pay its cost in mana), click one of
// your board cards then the rival (or a rival card) to attack, E or the button ends the turn.
// Keywords: rush, guard, pierce, draw, mend, burst, veil. Light lanterns by dealing damage;
// first court to fall (life 0) loses. Keyboard: 1-7 play, E end turn, R restart, L loss screen.
import { CARDS, SUITS, RIVALS, ACHIEVEMENTS, RELICS, LANTERNS, KEYWORDS, RARITY_COLOUR } from './catalog.js';
import { CARD_GUIDE, RIVAL_GUIDE, LANTERN_GUIDE, TUTORIAL, PLAY_NARRATION, ATTACK_NARRATION, GUARD_NARRATION, MEND_NARRATION, BURST_NARRATION, DRAW_NARRATION, VEIL_NARRATION, WIN_EPILOGUE, LOSS_EPILOGUE, SUIT_GUIDE, ACHIEVEMENT_GUIDE, RELIC_GUIDE, TICKER_TIPS, ALMANAC } from './chronicle.js';
import { SEASON_TIPS } from './seasons.js';
import { LANTERN_LORE, RIVAL_TAUNTS, COURT_SAYINGS, SUIT_MOTTOS, TURN_BANNERS, COURT_CHRONICLE, RELIC_NOTES, RIVAL_DOSSIERS, LANTERN_RITES, TABLE_ETIQUETTE, SUIT_HISTORIES, DUEL_SAYINGS_MORE, GALLERY_NOTES, ACHIEVEMENT_LORE, SEASON_CLOSING } from './lore.js';

const cv = document.getElementById('game');
const ctx = cv.getContext('2d');
const W = 1280, H = 800;
let scale = 1, ox = 0, oy = 0;
function resize() {
  cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio;
  scale = Math.min(cv.width / W, cv.height / H);
  ox = (cv.width - W * scale) / 2; oy = (cv.height - H * scale) / 2;
}
addEventListener('resize', resize); resize();

const suitOf = id => SUITS.find(s => s.id === id);
let seed = 7;
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const pick = a => a[Math.floor(rnd() * a.length)];

function makeCard(def, owner) {
  const [name, suit, cost, atk, hp, rarity, kw, flavour] = def;
  return { name, suit, cost, atk, hp, maxHp: hp, rarity, kw, flavour, owner,
           ready: kw === 'rush', veiled: kw === 'veil', id: Math.floor(rnd() * 1e9) };
}
function buildDeck() {
  const pool = CARDS.slice();
  const deck = [];
  for (let i = 0; i < 30; i++) deck.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
  return deck;
}

const S = {};
function newGame(stage) {
  seed = 20261218;
  Object.assign(S, {
    screen: 'title', turn: 1, mana: 1, maxMana: 1, life: 24, rivalLife: 24,
    score: 0, combo: 0, lanterns: 0, rivalIndex: 2, log: [], played: 0,
    hand: [], rivalHand: [], board: [], rivalBoard: [], discard: [], rivalDiscard: [],
    deck: buildDeck(), rivalDeck: buildDeck(), selected: null, over: null,
    achievements: new Set([0, 2, 6]), relics: [0, 3, 6], suitsPlayed: new Set(),
  });
  for (let i = 0; i < 5; i++) { drawCard('you'); drawCard('rival'); }
  log('The court convenes. Nine lanterns, one throne.');
  log('Sister Cinder and Captain Brine already fell.');
  log('Mother Briar holds the Garden lantern.');
  if (stage === 'battle' || stage === 'combo' || stage === 'end' || stage === 'loss') stageMid(stage !== 'battle');
  if (stage === 'end') stageEnd(true);
  if (stage === 'loss') stageEnd(false);
  if (stage === 'title') stageMid(false);
  if (stage) S.screen = stage === 'title' ? 'title' : 'play';
  if (stage === 'end' || stage === 'loss') S.screen = 'end';
}
function drawCard(who) {
  const deck = who === 'you' ? S.deck : S.rivalDeck;
  const hand = who === 'you' ? S.hand : S.rivalHand;
  if (deck.length && hand.length < 7) hand.push(makeCard(deck.pop(), who));
}
function log(t) { S.log.push(t); if (S.log.length > 9) S.log.shift(); }

// Staged mid/late game for screenshots and instant action: no early zeros anywhere.
function stageMid(combo) {
  S.turn = combo ? 9 : 7; S.maxMana = combo ? 8 : 7; S.mana = combo ? 3 : 5;
  S.life = combo ? 17 : 19; S.rivalLife = combo ? 9 : 14;
  S.score = combo ? 4860 : 3240; S.combo = combo ? 4 : 2; S.lanterns = combo ? 7 : 5;
  S.played = combo ? 21 : 16; S.deck = S.deck.slice(0, combo ? 9 : 14); S.rivalDeck = S.rivalDeck.slice(0, combo ? 11 : 16);
  const byName = n => CARDS.find(c => c[0] === n);
  S.board = ['Ember Lancer','Briar Knight','Pearl Oracle','Golden Griffin'].map(n => {
    const c = makeCard(byName(n), 'you'); c.ready = true; return c; });
  S.board[1].hp = 3;
  S.rivalBoard = ['Venom Petal','Old Oakheart','Shadow Fencer'].map(n => makeCard(byName(n), 'rival'));
  S.rivalBoard[1].hp = 6;
  S.hand = ['Magma Duchess','Tide Scribe','Coin Squire','Veil Acolyte','Bone Pupil','Storm Captain']
    .map(n => makeCard(byName(n), 'you'));
  S.rivalHand = ['Hedge Witch','Tax Collector','Crypt Guard','Foam Sprite'].map(n => makeCard(byName(n), 'rival'));
  S.discard = CARDS.slice(0, combo ? 11 : 8).map(d => makeCard(d, 'you'));
  S.rivalDiscard = CARDS.slice(20, combo ? 31 : 28).map(d => makeCard(d, 'rival'));
  S.achievements = new Set(combo ? [0,1,2,3,5,6,10] : [0,1,2,5,6]);
  ['ember','tide','thorn','gild','veil'].forEach(s => S.suitsPlayed.add(s));
  log('Ember Lancer pierces for 2 — Market lantern lit!');
  log('Briar Knight guards the court (3 HP left).');
  log('Pearl Oracle draws Coin Squire.');
  if (combo) {
    log('CHAIN x4: Duchess burst scorches the rival row!');
    log('Golden Griffin strikes the rival court for 6.');
    log('Tower lantern lit — 7 of 9 burning.');
  }
}
function stageEnd(won) {
  S.over = won ? 'win' : 'loss';
  S.life = won ? 17 : 0; S.rivalLife = won ? 0 : 11;
  S.score = won ? 6920 : 4180; S.lanterns = won ? 9 : 6; S.turn = 11;
  if (won) { S.achievements.add(3); S.achievements.add(8); }
  log(won ? 'The Throne lantern blazes — the court is yours!' : 'The last lantern gutters out…');
}

// ---------- play ----------
function playCard(i) {
  const c = S.hand[i];
  if (!c || S.screen !== 'play' || S.over) return;
  if (c.cost > S.mana) { log(`Not enough mana for ${c.name} (cost ${c.cost}).`); return; }
  if (S.board.length >= 5) { log('Your court row is full (5).'); return; }
  S.mana -= c.cost; S.hand.splice(i, 1); S.board.push(c);
  S.played++; S.combo++; S.suitsPlayed.add(c.suit);
  S.score += 40 + c.cost * 15 + S.combo * 10;
  log(`You play ${c.name} (${c.atk}/${c.hp}, ${c.kw}).`);
  const guide = CARD_GUIDE.find(g => g.name === c.name);
  if (guide && S.combo % 2 === 0) log(guide.scribe);
  if (c.kw === 'veil') log(pick(VEIL_NARRATION));
  else if (c.kw === 'mend') log(pick(MEND_NARRATION));
  else if (c.kw === 'burst') log(pick(BURST_NARRATION));
  else if (c.kw === 'draw') log(pick(DRAW_NARRATION));
  else if (S.combo >= 3) log(pick(PLAY_NARRATION));
  if (c.kw === 'draw') { drawCard('you'); log(`${c.name} draws a card.`); }
  if (c.kw === 'mend') { S.life = Math.min(30, S.life + 3); log(`${c.name} mends you for 3.`); }
  if (c.kw === 'burst') {
    S.rivalBoard.forEach(r => r.hp -= 2);
    log(`${c.name} bursts — 2 damage to every rival card.`);
    sweep();
  }
  checkAchievements();
}
function sweep() {
  for (const [board, discard] of [[S.board, S.discard], [S.rivalBoard, S.rivalDiscard]]) {
    for (let i = board.length - 1; i >= 0; i--)
      if (board[i].hp <= 0) { log(`${board[i].name} falls.`); discard.push(board.splice(i, 1)[0]); S.score += 60; }
  }
  if (S.rivalLife <= 0) stageEnd(true);
  if (S.life <= 0) stageEnd(false);
}
function attack(attacker, target) {
  // target: rival card or null for the rival court itself
  const guards = S.rivalBoard.filter(r => r.kw === 'guard');
  if (!target && guards.length) { log('A guard blocks — strike the guard first.'); log(pick(GUARD_NARRATION)); return; }
  attacker.ready = false;
  if (target) {
    const excess = attacker.atk - target.hp;
    target.hp -= attacker.atk; attacker.hp -= target.atk;
    log(`${attacker.name} strikes ${target.name} for ${attacker.atk}.`);
    if (attacker.kw === 'pierce' && excess > 0) hurtRival(excess);
  } else {
    log(`${attacker.name} strikes the rival court for ${attacker.atk}!`);
    log(pick(ATTACK_NARRATION));
    hurtRival(attacker.atk);
  }
  sweep(); checkAchievements();
}
function hurtRival(n) {
  S.rivalLife -= n; S.score += n * 25;
  const lit = Math.min(9, Math.floor((24 - S.rivalLife) / 3) + 2);
  if (lit > S.lanterns) { S.lanterns = lit; log(`${LANTERNS[lit - 1]} lantern lit — ${lit} of 9!`); log(LANTERN_LORE[lit - 1][1]); }
}
function checkAchievements() {
  if (S.played >= 1) S.achievements.add(0);
  if (S.combo >= 3) S.achievements.add(1);
  if (S.lanterns >= 3) S.achievements.add(2);
  if (S.lanterns >= 9) S.achievements.add(3);
  if (S.hand.length >= 7) S.achievements.add(6);
  if (S.suitsPlayed.size >= 6) S.achievements.add(10);
}
function endTurn() {
  if (S.screen !== 'play' || S.over) return;
  S.combo = 0; S.selected = null;
  // Rival turn: play what it can, then attack.
  let mana = Math.min(10, S.turn + 2);
  S.rivalHand.sort((a, b) => b.cost - a.cost);
  for (let i = S.rivalHand.length - 1; i >= 0; i--) {
    const c = S.rivalHand[i];
    if (c.cost <= mana && S.rivalBoard.length < 5) {
      mana -= c.cost; S.rivalHand.splice(i, 1); S.rivalBoard.push(c);
      log(`Mother Briar plays ${c.name} (${c.atk}/${c.hp}).`);
    }
  }
  for (const r of S.rivalBoard) {
    if (S.over) break;
    const guard = S.board.find(b => b.kw === 'guard');
    if (guard) { guard.hp -= r.atk; r.hp -= guard.atk; log(`${r.name} crashes into ${guard.name}.`); }
    else { S.life -= r.atk; log(`${r.name} hits your court for ${r.atk}.`); }
    sweep();
  }
  drawCard('rival');
  S.turn++; S.maxMana = Math.min(10, S.maxMana + 1); S.mana = S.maxMana;
  S.board.forEach(c => { c.ready = true; c.veiled = false; });
  drawCard('you');
  log(`— Turn ${S.turn}: your move (${S.mana} mana).`);
  log(pick(TURN_BANNERS));
  if (S.turn % 3 === 0) log(pick(RIVAL_TAUNTS));
  if (S.turn % 4 === 0) log(pick(COURT_SAYINGS));
  if (S.turn % 3 === 0) log(pick(COURT_CHRONICLE));
  if (S.turn % 5 === 0) log(pick(RELIC_NOTES));
  if (S.turn % 6 === 0) log(pick(RIVAL_DOSSIERS));
  if (S.turn % 7 === 0) log(pick(LANTERN_RITES));
  if (S.turn % 8 === 0) log(pick(TABLE_ETIQUETTE));
  if (S.turn % 9 === 0) log(pick(SUIT_HISTORIES));
  if (S.turn % 10 === 0) log(pick(DUEL_SAYINGS_MORE));
  if (S.turn % 11 === 0) log(pick(GALLERY_NOTES));
  if (S.turn % 12 === 0) log(pick(ACHIEVEMENT_LORE));
  if (S.turn % 13 === 0) log(pick(SEASON_CLOSING));
  const rivalGuide = RIVAL_GUIDE[S.rivalIndex % RIVAL_GUIDE.length];
  if (S.turn % 2 === 0) log(rivalGuide.tell);
  if (S.turn % 3 === 1) log(LANTERN_GUIDE[Math.min(8, S.lanterns)].rite);
  if (S.turn % 5 === 2) log(SUIT_GUIDE[S.turn % SUIT_GUIDE.length].plan);
  if (S.turn % 7 === 3) log(ACHIEVEMENT_GUIDE[S.turn % ACHIEVEMENT_GUIDE.length].tip);
  if (S.turn % 11 === 4) log(RELIC_GUIDE[S.turn % RELIC_GUIDE.length].tip);
  sweep();
}

// ---------- drawing ----------
function rr(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function panel(x, y, w, h, title) {
  ctx.fillStyle = 'rgba(24,18,44,0.88)'; rr(x, y, w, h, 10); ctx.fill();
  ctx.strokeStyle = '#6a549e'; ctx.lineWidth = 1.5; ctx.stroke();
  if (title) { ctx.fillStyle = '#ffd23c'; ctx.font = 'bold 13px Georgia'; ctx.textAlign = 'left';
    ctx.fillText(title, x + 10, y + 18); }
}
function text(t, x, y, size, colour, align = 'left', bold = false) {
  ctx.fillStyle = colour; ctx.font = `${bold ? 'bold ' : ''}${size}px Georgia`;
  ctx.textAlign = align; ctx.fillText(t, x, y);
}
function paintCard(c, x, y, w, h, opts = {}) {
  const s = suitOf(c.suit);
  ctx.save();
  if (opts.dim) ctx.globalAlpha = 0.55;
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, s.dark); g.addColorStop(1, '#171126');
  ctx.fillStyle = g; rr(x, y, w, h, 9); ctx.fill();
  ctx.strokeStyle = opts.selected ? '#ffffff' : RARITY_COLOUR[c.rarity];
  ctx.lineWidth = opts.selected ? 3.5 : 2; ctx.stroke();
  // cost gem, suit glyph, name
  ctx.fillStyle = '#3cc8ff'; ctx.beginPath(); ctx.arc(x + 15, y + 15, 11, 0, 7); ctx.fill();
  text(String(c.cost), x + 15, y + 20, 14, '#0b2436', 'center', true);
  text(s.glyph, x + w - 16, y + 21, 17, s.colour, 'center', true);
  text(c.name, x + w / 2, y + 38, w > 105 ? 12.5 : 11, '#fff6e0', 'center', true);
  text(`${s.name} · ${c.rarity}`, x + w / 2, y + 52, 9.5, s.colour, 'center');
  // portrait: layered suit glyph medallion
  ctx.fillStyle = 'rgba(255,255,255,0.08)'; rr(x + 8, y + 58, w - 16, h * 0.34, 7); ctx.fill();
  ctx.strokeStyle = s.colour; ctx.lineWidth = 1; ctx.stroke();
  text(s.glyph, x + w / 2, y + 58 + h * 0.26, h * 0.24, s.colour, 'center', true);
  // keyword + flavour
  text(c.kw.toUpperCase(), x + w / 2, y + h - 34, 10.5, '#ffd23c', 'center', true);
  if (h > 140) {
    ctx.font = 'italic 8.5px Georgia'; ctx.fillStyle = '#cbbfe8'; ctx.textAlign = 'center';
    wrap(c.flavour, x + w / 2, y + h - 22, w - 14, 10);
  }
  // attack / health badges
  ctx.fillStyle = '#ff7a3c'; ctx.beginPath(); ctx.arc(x + 15, y + h - 14, 12, 0, 7); ctx.fill();
  text(String(c.atk), x + 15, y + h - 9, 14, '#2b1206', 'center', true);
  ctx.fillStyle = c.hp < c.maxHp ? '#ff4d6d' : '#7ee06a';
  ctx.beginPath(); ctx.arc(x + w - 15, y + h - 14, 12, 0, 7); ctx.fill();
  text(String(c.hp), x + w - 15, y + h - 9, 14, '#0d2b12', 'center', true);
  if (opts.ready) { ctx.strokeStyle = '#7ee06a'; ctx.lineWidth = 2.5; rr(x - 3, y - 3, w + 6, h + 6, 11); ctx.stroke(); }
  ctx.restore();
}
function wrap(t, x, y, maxW, lh) {
  const words = t.split(' '); let line = '', yy = y;
  for (const wd of words) {
    if (ctx.measureText(line + wd).width > maxW && line) { ctx.fillText(line, x, yy); line = ''; yy += lh; }
    line += wd + ' ';
  }
  ctx.fillText(line.trim(), x, yy);
}
function drawCardBack(x, y, w, h) {
  ctx.fillStyle = '#2a1d52'; rr(x, y, w, h, 8); ctx.fill();
  ctx.strokeStyle = '#ffd23c'; ctx.lineWidth = 1.5; ctx.stroke();
  text('◆', x + w / 2, y + h / 2 + 8, 26, '#ffd23c', 'center', true);
  text('EMBER COURT', x + w / 2, y + h - 10, 7.5, '#cbbfe8', 'center', true);
}
function background() {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#241543'); g.addColorStop(0.55, '#171126'); g.addColorStop(1, '#0e0a1c');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // court arches + stars + floor
  ctx.strokeStyle = 'rgba(150,120,220,0.25)'; ctx.lineWidth = 3;
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc(120 + i * 175, 330, 150, Math.PI, 0); ctx.stroke(); }
  seed = 99;
  for (let i = 0; i < 130; i++) {
    ctx.fillStyle = `rgba(255,240,200,${0.25 + rnd() * 0.6})`;
    ctx.fillRect(rnd() * W, rnd() * 300, 2, 2);
  }
  ctx.fillStyle = 'rgba(90,60,160,0.18)'; ctx.fillRect(0, 640, W, 160);
  ctx.strokeStyle = 'rgba(255,210,60,0.16)';
  for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(i * 120, 800); ctx.lineTo(640 + (i - 6) * 60, 640); ctx.stroke(); }
  // nine lanterns across the top
  LANTERNS.forEach((name, i) => {
    const x = 300 + i * 85, lit = i < S.lanterns;
    ctx.strokeStyle = '#6a549e'; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 26); ctx.stroke();
    if (lit) { const rg = ctx.createRadialGradient(x, 44, 2, x, 44, 34);
      rg.addColorStop(0, 'rgba(255,190,60,0.85)'); rg.addColorStop(1, 'rgba(255,190,60,0)');
      ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(x, 44, 34, 0, 7); ctx.fill(); }
    ctx.fillStyle = lit ? '#ffb03c' : '#3a2d5e'; rr(x - 13, 26, 26, 36, 8); ctx.fill();
    ctx.strokeStyle = '#ffd23c'; ctx.lineWidth = 1.2; ctx.stroke();
    text(lit ? '✦' : '·', x, 50, 16, lit ? '#fff3c4' : '#8a76c0', 'center', true);
    text(name, x, 76, 9, lit ? '#ffd23c' : '#8a76c0', 'center', true);
  });
}
function hud() {
  panel(12, 88, 196, 118, 'YOUR COURT');
  text(`♥ Life ${S.life}`, 24, 132, 19, '#7ee06a', 'left', true);
  text(`◆ Mana ${S.mana}/${S.maxMana}`, 24, 156, 15, '#3cc8ff', 'left', true);
  for (let i = 0; i < S.maxMana; i++) {
    ctx.fillStyle = i < S.mana ? '#3cc8ff' : '#2c3a55';
    ctx.beginPath(); ctx.arc(30 + i * 17, 176, 6.5, 0, 7); ctx.fill();
  }
  text(`Score ${S.score} · Combo x${S.combo}`, 24, 198, 12.5, '#ffd23c');
  panel(1072, 88, 196, 118, 'MOTHER BRIAR');
  text(`♥ Life ${S.rivalLife}`, 1084, 132, 19, '#ff8fa8', 'left', true);
  text(`Turn ${S.turn} · Lanterns ${S.lanterns}/9`, 1084, 156, 14, '#ffd23c', 'left', true);
  text(`Deck ${S.rivalDeck.length} · Discard ${S.rivalDiscard.length}`, 1084, 178, 12.5, '#cbbfe8');
  text(`Your deck ${S.deck.length} · Discard ${S.discard.length}`, 1084, 198, 12.5, '#cbbfe8');
}
function sidePanels() {
  panel(12, 216, 196, 300, 'RIVAL LADDER · 8');
  RIVALS.forEach(([name, suit, life], i) => {
    const y = 246 + i * 32, beaten = i < S.rivalIndex, current = i === S.rivalIndex;
    ctx.fillStyle = current ? 'rgba(255,210,60,0.16)' : 'rgba(255,255,255,0.04)';
    rr(20, y - 15, 180, 27, 6); ctx.fill();
    text(suitOf(suit).glyph, 34, y + 4, 14, suitOf(suit).colour, 'center', true);
    text(name, 48, y + 4, 12, beaten ? '#8a76c0' : '#fff6e0', 'left', current);
    text(beaten ? '✓ beaten' : current ? `♥ ${S.rivalLife}` : `♥ ${life}`,
         192, y + 4, 11, beaten ? '#7ee06a' : '#ff8fa8', 'right', true);
  });
  panel(12, 526, 196, 196, `ACHIEVEMENTS ${S.achievements.size}/12`);
  ACHIEVEMENTS.forEach(([name], i) => {
    const got = S.achievements.has(i);
    text(got ? '★' : '☆', 28, 562 + i * 13.2, 11, got ? '#ffd23c' : '#5e4d8f', 'center', true);
    text(name, 42, 562 + i * 13.2, 11.5, got ? '#fff6e0' : '#8a76c0');
  });
  panel(1072, 216, 196, 300, 'COURT LOG');
  S.log.slice(-9).forEach((t, i) => {
    ctx.font = '11px Georgia'; ctx.fillStyle = i === S.log.length - 1 ? '#fff6e0' : '#b7a8dd';
    ctx.textAlign = 'left'; wrap(t, 1084, 248 + i * 30, 176, 13);
  });
  panel(1072, 526, 196, 196, 'RELICS & COLLECTION');
  S.relics.forEach((ri, i) => {
    text('✦ ' + RELICS[ri][0], 1084, 562 + i * 27, 12.5, '#ffd23c', 'left', true);
    text(RELICS[ri][1], 1098, 576 + i * 27, 10, '#cbbfe8');
  });
  text(`Collection ${S.played + 24}/60 cards seen`, 1084, 652, 12.5, '#fff6e0', 'left', true);
  ctx.fillStyle = '#2c2148'; rr(1084, 660, 172, 11, 6); ctx.fill();
  ctx.fillStyle = '#ffb03c'; rr(1084, 660, 172 * (S.played + 24) / 60, 11, 6); ctx.fill();
  text(`Suits played ${S.suitsPlayed.size}/6 · Cards played ${S.played}`, 1084, 688, 11.5, '#cbbfe8');
  SUITS.forEach((s, i) => text(s.glyph, 1096 + i * 28, 712, 17,
    S.suitsPlayed.has(s.id) ? s.colour : '#4a3a75', 'center', true));
}
function footer() {
  ctx.fillStyle = 'rgba(14,10,28,0.92)'; ctx.fillRect(0, 756, W, 44);
  ctx.strokeStyle = '#6a549e'; ctx.beginPath(); ctx.moveTo(0, 756); ctx.lineTo(W, 756); ctx.stroke();
  const pool = [TICKER_TIPS, ALMANAC, SEASON_TIPS][S.turn % 3]; const tip = pool[(S.turn * 7 + S.played) % pool.length];
  text('60 cards · 6 suits · 8 rivals · 12 achievements · 10 relics · 9 lanterns · 7 keywords — ' + tip,
       W / 2, 776, 12.5, '#e8defc', 'center', true);
  text('Click a hand card to play · click a ready card, then the rival, to attack · E ends turn · R restarts · L loss screen',
       W / 2, 794, 11.5, '#8a76c0', 'center');
}
function table() {
  background(); hud(); sidePanels();
  // rival hand (backs + one revealed by Archivist Key flavour) and board
  S.rivalHand.forEach((c, i) => {
    const x = 470 + i * 92;
    if (i === 0) paintCard(c, x, 92, 84, 118, { dim: true }); else drawCardBack(x, 92, 84, 118);
  });
  text('RIVAL HAND', 640, 228, 11, '#8a76c0', 'center', true);
  S.rivalBoard.forEach((c, i) => paintCard(c, 452 + i * 128, 238, 118, 158, {}));
  if (!S.rivalBoard.length) text('— rival court row empty —', 640, 320, 15, '#8a76c0', 'center');
  // centre divider with turn banner
  ctx.strokeStyle = 'rgba(255,210,60,0.5)'; ctx.setLineDash([8, 6]);
  ctx.beginPath(); ctx.moveTo(224, 412); ctx.lineTo(1056, 412); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#241543'; rr(540, 396, 200, 32, 16); ctx.fill();
  ctx.strokeStyle = '#ffd23c'; ctx.stroke();
  text(S.combo >= 3 ? `CHAIN x${S.combo} — TURN ${S.turn}` : `TURN ${S.turn} · YOUR MOVE`,
       640, 418, 14, '#ffd23c', 'center', true);
  S.board.forEach((c, i) => paintCard(c, 452 + i * 128, 436, 118, 158,
    { ready: c.ready && S.screen === 'play', selected: S.selected === c, dim: !c.ready }));
  if (!S.board.length) text('— play a card from your hand —', 640, 520, 15, '#8a76c0', 'center');
  // player hand
  S.hand.forEach((c, i) => {
    const n = S.hand.length, x = 640 - n * 62 + i * 124;
    paintCard(c, x, 604, 114, 146, { dim: c.cost > S.mana });
    text(String(i + 1), x + 57, 600, 11, '#8a76c0', 'center', true);
  });
  // end turn button
  ctx.fillStyle = '#ffb03c'; rr(1072, 724, 196, 28, 14); ctx.fill();
  text('END TURN  (E)', 1170, 743, 15, '#2b1206', 'center', true);
  footer();
}
function titleScreen() {
  table();
  ctx.fillStyle = 'rgba(10,6,24,0.62)'; ctx.fillRect(0, 0, W, H);
  panel(290, 150, 700, 470);
  text('EMBER COURT', 640, 248, 76, '#ffd23c', 'center', true);
  text('Duel of the Nine Lanterns', 640, 292, 30, '#fff6e0', 'center', true);
  text('60 cards · 6 suits · 8 rivals · 12 achievements · 10 relics', 640, 330, 17, '#cbbfe8', 'center', true);
  SUITS.forEach((s, i) => {
    const x = 400 + i * 96;
    text(s.glyph, x, 392, 44, s.colour, 'center', true);
    text(s.name, x, 420, 14, s.colour, 'center', true);
    text('10 cards', x, 440, 11, '#cbbfe8', 'center');
  });
  text(SUIT_MOTTOS.ember + '  ' + SUIT_MOTTOS.veil, 640, 462, 13, '#8a76c0', 'center', true);
  text('Play cards for mana, strike with ready cards, light all nine lanterns', 640, 486, 17, '#fff6e0', 'center');
  text('before Mother Briar snuffs your court. Keywords: rush · guard · pierce', 640, 512, 17, '#fff6e0', 'center');
  text('draw · mend · burst · veil.  Click / press Enter to begin the duel.', 640, 538, 17, '#fff6e0', 'center');
  ctx.fillStyle = '#ffb03c'; rr(520, 556, 240, 48, 24); ctx.fill();
  text('▶  BEGIN DUEL', 640, 588, 21, '#2b1206', 'center', true);
  text(TUTORIAL[0].lines[0] + ' ' + TUTORIAL[1].lines[0], 640, 616, 10.5, '#8a76c0', 'center', true);
}
function endScreen() {
  table();
  ctx.fillStyle = 'rgba(10,6,24,0.66)'; ctx.fillRect(0, 0, W, H);
  panel(300, 140, 680, 500);
  const won = S.over === 'win';
  text(won ? '★ VICTORY ★' : '☾ DEFEAT ☾', 640, 240, 72, won ? '#ffd23c' : '#c07bff', 'center', true);
  text(won ? 'All nine lanterns blaze over Ember Court' : 'The lanterns gutter — Mother Briar keeps the court',
       640, 284, 21, '#fff6e0', 'center', true);
  const rows = [
    ['Final score', S.score], ['Turns played', S.turn], ['Cards played', S.played],
    ['Lanterns lit', `${S.lanterns} / 9`], ['Your life', Math.max(0, S.life)],
    ['Rival life', Math.max(0, S.rivalLife)],
    ['Achievements', `${S.achievements.size} / 12`], ['Collection seen', `${S.played + 24} / 60`],
  ];
  rows.forEach(([k, v], i) => {
    const x = i % 2 ? 660 : 360, y = 340 + Math.floor(i / 2) * 52;
    ctx.fillStyle = 'rgba(255,255,255,0.05)'; rr(x, y - 26, 260, 42, 8); ctx.fill();
    text(k, x + 14, y, 15, '#cbbfe8'); text(String(v), x + 246, y, 19, '#ffd23c', 'right', true);
  });
  ACHIEVEMENTS.slice(0, 6).forEach(([name], i) => {
    const got = S.achievements.has(i);
    text(`${got ? '★' : '☆'} ${name}`, 400 + (i % 3) * 190, 566 + Math.floor(i / 3) * 26,
         13, got ? '#ffd23c' : '#8a76c0', 'center', got);
  });
  text(won ? WIN_EPILOGUE[S.turn % WIN_EPILOGUE.length] : LOSS_EPILOGUE[S.turn % LOSS_EPILOGUE.length],
       640, 606, 12, '#cbbfe8', 'center', true);
  text('Press R or click to duel again', 640, 628, 16, '#fff6e0', 'center', true);
}
function draw() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#0e0a1c'; ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.setTransform(scale, 0, 0, scale, ox, oy);
  if (S.screen === 'title') titleScreen();
  else if (S.screen === 'end') endScreen();
  else table();
  document.getElementById('status').textContent =
    `Ember Court, turn ${S.turn}, your life ${S.life}, rival life ${S.rivalLife}, lanterns ${S.lanterns} of 9.`;
  requestAnimationFrame(draw);
}

// ---------- input ----------
function toGame(e) {
  const r = cv.getBoundingClientRect();
  return [((e.clientX - r.left) * devicePixelRatio - ox) / scale,
          ((e.clientY - r.top) * devicePixelRatio - oy) / scale];
}
cv.addEventListener('click', e => {
  const [x, y] = toGame(e);
  if (S.screen === 'title') { S.screen = 'play'; stageMid(false); return; }
  if (S.screen === 'end') { newGame('battle'); return; }
  if (x >= 1072 && x <= 1268 && y >= 724 && y <= 752) { endTurn(); return; }
  // hand cards
  const n = S.hand.length;
  for (let i = 0; i < n; i++) {
    const hx = 640 - n * 62 + i * 124;
    if (x >= hx && x <= hx + 114 && y >= 604 && y <= 750) { playCard(i); return; }
  }
  // own board: select ready attacker
  for (let i = 0; i < S.board.length; i++) {
    const bx = 452 + i * 128;
    if (x >= bx && x <= bx + 118 && y >= 436 && y <= 594) {
      if (S.board[i].ready) { S.selected = S.selected === S.board[i] ? null : S.board[i];
        log(`${S.board[i].name} ready — click the rival to strike.`); }
      else log(`${S.board[i].name} is spent this turn.`);
      return;
    }
  }
  // rival board / rival court: attack target
  if (S.selected) {
    for (let i = 0; i < S.rivalBoard.length; i++) {
      const bx = 452 + i * 128;
      if (x >= bx && x <= bx + 118 && y >= 238 && y <= 396) {
        attack(S.selected, S.rivalBoard[i]); S.selected = null; return;
      }
    }
    if (y < 412 && x > 224 && x < 1056) { attack(S.selected, null); S.selected = null; return; }
  }
});
addEventListener('keydown', e => {
  if (S.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) { S.screen = 'play'; stageMid(false); }
  else if (e.key >= '1' && e.key <= '7') playCard(Number(e.key) - 1);
  else if (e.key.toLowerCase() === 'e') endTurn();
  else if (e.key.toLowerCase() === 'r') newGame('battle');
  else if (e.key.toLowerCase() === 'l') { stageEnd(false); S.screen = 'end'; }
});
// End-turn button drawn in footer area via keyboard hint; also a click zone top-right of table
cv.addEventListener('dblclick', () => endTurn());

const shot = new URLSearchParams(location.search).get('shot');
newGame(shot || 'title');
draw();
