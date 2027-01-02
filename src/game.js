import * as THREE from 'three';
import { getCardTexture } from './cardTextures.js';

const TIER_TRACKS = ['market', 'upbeat', 'market', 'victories', 'march', 'vice', 'march', 'vendor', 'upbeat', 'victories'];

const JOB_DEFS = [
  { station: 'stock', label: 'STOCK THE SHELF — click the 3 jars', reward: 'shield' },
  { station: 'bag', label: 'PACK THE BAG — click the 3 groceries', reward: 'bonus' },
  { station: 'sample', label: 'SERVE SAMPLES — click the 3 cheese cubes', reward: 'shield' },
];

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function createGame({ decks, market, physics, banker, audio, ui, vfx }) {
  let deckList = decks.master;
  let deck = [];
  let discard = [];
  const hands = { player: [], banker: [] };
  const pile = [];
  const pileMeshes = [];
  const cardGeo = new THREE.BoxGeometry(0.62, 0.014, 0.93);
  const score = { player: 0, banker: 0 };
  const negative = { player: 0, banker: 0 };
  const wins = { player: 0, banker: 0 };

  let tier = 0;
  let callIndex = 0;
  let turn = 'player';
  let phase = 'idle';
  let started = false;
  let bankerTimer = 0;
  let slapWindow = null;   // { until, bankerAt, card, actor }
  let job = null;          // { station, label, reward, until, done }
  let shield = 0;
  let bonusSlam = 0;
  let playsSinceJob = 0;
  let tierWinner = null;
  let lastTick = 0;
  let lastPlay = null;
  let lastWhy = '';
  let mode = 'hand';
  const race = { player: 0, banker: 0, laps: 3, steps: 15 };

  const callCycle = decks.callCycle;

  function getCallWord() { return callCycle[callIndex % callCycle.length]; }

  function log(msg) { ui.log(msg); }

  function banner(msg, match = false) { ui.banner(msg, match); }

  function sync() {
    ui.stats({
      deck: deck.length, pile: pile.length,
      hand: hands.player.length, bankerHand: hands.banker.length,
      score: score.player, bankerScore: score.banker,
      shield, bonusSlam, tier, mode, race: { ...race },
      tableInfo: {
        lastPlay, pile: pile.length,
        pilePoints: pile.reduce((a, c) => a + (c.points || 0), 0),
        score: score.player, bankerScore: score.banker,
      },
      why: lastWhy,
    });
    ui.hand(hands.player);
    ui.call(getCallWord());
    ui.slapHot(!!slapWindow);
    ui.job(job);
  }

  function newRound(resetScores = false) {
    deck = shuffle(deckList.map(c => ({ ...c })));
    hands.player = []; hands.banker = [];
    discard = [];
    pile.length = 0;
    while (pileMeshes.length) {
      const m = pileMeshes.pop();
      m.parent?.remove(m);
      m.material?.dispose();
    }
    if (resetScores) {
      score.player = score.banker = 0;
      negative.player = negative.banker = 0;
      wins.player = wins.banker = 0;
    }
    callIndex = 0;
    turn = 'player';
    phase = 'choose';
    slapWindow = null;
    job = null;
    shield = 0;
    bonusSlam = 0;
    playsSinceJob = 0;
    tierWinner = null;
    lastPlay = null;
    lastWhy = `Tier ${tier + 1} begins. Call starts with ${getCallWord().toUpperCase()} — slap a matching card.`;
    for (let i = 0; i < 5; i++) {
      hands.player.push(deck.pop());
      hands.banker.push(deck.pop());
    }
    if (mode === 'racer') {
      race.player = 0; race.banker = 0;
      market.boardLoop.setRaceMode(true);
      market.boardLoop.setRacePositions(0, 0);
    } else {
      market.boardLoop.setRaceMode(false);
    }
    market.resetProps();
    market.setJobActive(null);
    banker.setTier(tier);
    audio.play(TIER_TRACKS[tier % TIER_TRACKS.length]);
    banner('Your turn — slap a card down!');
    log(`Tier ${tier + 1} begins. Call starts with ${getCallWord().toUpperCase()}.`);
    banker.taunt();
    sync();
  }

  function start() {
    started = true;
    newRound(true);
  }

  function setDeck(which) {
    deckList = which === 'deck1' ? decks.deck1 : decks.master;
    newRound(true);
    ui.log(`Deck switched to ${deckList.length} cards.`);
  }

  function setTier(t) {
    tier = Math.max(0, Math.min(9, t));
    market.setTier(tier);
    banker.setTier(tier);
    newRound(false);
  }

  function spawnCardMesh(card, actor) {
    const tex = getCardTexture(card);
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(cardGeo, mat);
    mesh.userData.isCard = true;
    mesh.castShadow = true;
    const from = actor === 'player'
      ? new THREE.Vector3(0, 1.15, 2.2)
      : new THREE.Vector3(0, 1.6, -1.9);
    mesh.position.copy(from);
    market.root.parent.add(mesh);
    pileMeshes.push(mesh);
    physics.addCardBody(mesh, from);
    return mesh;
  }

  function drawCard(actor, count = 1) {
    for (let i = 0; i < count; i++) {
      if (!deck.length) {
        if (!discard.length) break;
        deck = shuffle(discard.splice(0));
      }
      const c = deck.pop();
      if (c) hands[actor].push(c);
    }
  }

  const TIER_JOB_STATIONS = [
    ['stock', 'bag', 'sample'],
    ['sort', 'scan', 'conveyor'],
    ['deliver', 'tips', 'flyers'],
    ['weigh', 'balance', 'jackpot'],
    ['scoop', 'toppings', 'counter'],
    ['chakra', 'candles', 'tarot'],
    ['decorate', 'case', 'box'],
    ['taco', 'salsa', 'order'],
    ['blend', 'fruit', 'cups'],
    ['shelve', 'display', 'stamp'],
  ];
  const JOB_INTERVAL = [3, 4, 4, 3, 3, 4, 3, 3, 4, 3];

  function maybeStartJob() {
    if (job) return;
    playsSinceJob++;
    if (playsSinceJob < JOB_INTERVAL[tier]) return;
    playsSinceJob = 0;
    const station = TIER_JOB_STATIONS[tier][Math.floor(Math.random() * 3)];
    const reward = Math.random() < 0.55 ? 'shield' : 'bonus';
    market.resetProps();
    market.setJobActive(station);
    job = { station, reward, until: performance.now() + 12000, done: 0 };
    const label = market.jobLabel(station);
    log(`JOB: ${label} → +${reward === 'shield' ? 'Shield' : 'Bonus Slam'}`);
    banner(`JOB! ${label}`, false);
    audio.sfx.jobStart();
    sync();
  }

  function handlePropClick(prop) {
    if (!job || job.station !== prop.station || prop.done) return false;
    market.completeProp(prop);
    physics.placeProp(prop);
    audio.sfx.job();
    job.done++;
    if (job.done >= 3) {
      if (job.reward === 'shield') { shield++; log('Job complete! +1 Shield (cancels next penalty draw).'); }
      else { bonusSlam++; log('Job complete! +1 Bonus Slam (auto-wins next match).'); }
      lastWhy = job.reward === 'shield'
        ? 'Job complete! +1 Shield — cancels your next penalty draw.'
        : 'Job complete! +1 Bonus Slam — auto-wins your next match.';
      banner(job.reward === 'shield' ? 'SHIELD EARNED!' : 'BONUS SLAM EARNED!', true);
      audio.sfx.register();
      // Clear the active-job tint first so the celebration colour isn't overwritten.
      market.setJobActive(null);
      market.celebrateJob();
      vfx.spawnSteam(market.heroPos, 14);
      vfx.spawnConfetti(new THREE.Vector3(0, 1.4, 0), 24);
      vfx.flash('rgba(127,176,105,.24)');
      ui.pulse();
      job = null;
    }
    sync();
    return true;
  }

  function resolveAction(card, actor) {
    const other = actor === 'player' ? 'banker' : 'player';
    const text = (card.text || '').toLowerCase();
    if (text.includes('swap lives')) {
      [hands[actor], hands[other]] = [hands[other], hands[actor]];
      log(`WILD · SWAP LIVES! ${actor === 'player' ? 'You' : 'The Banker'} swapped entire hands.`);
      banner('SWAP LIVES!', true);
    } else if (text.includes('fortune hijack')) {
      const idx = hands[other].findIndex(c => c.type === 'fortune');
      if (idx >= 0) {
        const [stolen] = hands[other].splice(idx, 1);
        hands[actor].push(stolen);
        log(`WILD · FORTUNE HIJACK! Stole "${stolen.text}".`);
      } else log('WILD · FORTUNE HIJACK! No fortune to steal.');
      banner('FORTUNE HIJACK!', true);
    } else if (text.includes('pass misfortune')) {
      const idx = hands[actor].findIndex(c => c.type === 'vice' || c.type === 'badbreak');
      if (idx >= 0) {
        const [curse] = hands[actor].splice(idx, 1);
        hands[other].push(curse);
        log(`WILD · PASS MISFORTUNE! Passed "${curse.text}".`);
      } else log('WILD · PASS MISFORTUNE! Nothing to pass.');
      banner('PASS MISFORTUNE!', true);
    } else if (text.includes('bury the past')) {
      const idx = hands[actor].findIndex(c => c.type === 'vice');
      if (idx >= 0) {
        const [vice] = hands[actor].splice(idx, 1);
        vice.points = Math.abs(vice.points);
        vice.type = 'fortune';
        vice.text = 'Virtue Restored: ' + vice.text;
        deck.unshift(vice);
        log('WILD · BURY THE PAST! A Vice was buried and flips into a Virtue.');
      } else log('WILD · BURY THE PAST! No vice to bury.');
      banner('BURY THE PAST!', true);
    } else if (text.includes('virtue signal')) {
      const idx = hands[actor].findIndex(c => c.type === 'vice');
      if (idx >= 0) {
        const v = hands[actor][idx];
        v.type = 'fortune'; v.points = Math.abs(v.points);
        v.text = 'Virtue Signal: ' + v.text;
        log('WILD · VIRTUE SIGNAL! A Vice flipped into a Virtue.');
        banner('VICE → VIRTUE!', true);
      } else log('WILD · VIRTUE SIGNAL! No vice to flip.');
    } else {
      log(`WILD · ${card.text}!`);
      banner('WILD CARD!', true);
    }
    audio.sfx.wheel();
  }

  function playCard(cardId, actor = 'player') {
    if (!started || phase === 'tierEnd') return false;
    if (turn !== actor) return false;
    if (phase === 'slapWindow') return false;
    const hand = hands[actor];
    const idx = hand.findIndex(c => c.id === cardId);
    if (idx < 0) return false;

    const [card] = hand.splice(idx, 1);
    pile.push(card);
    spawnCardMesh(card, actor);
    audio.sfx.card();
    banker.reactToCall(card.type);

    const called = getCallWord();
    const isWild = card.type === 'action';
    const matched = card.type === called || isWild;
    const who = actor === 'player' ? 'You' : 'The Banker';
    const pts = card.points >= 0 ? `+${card.points}` : `${card.points}`;
    lastPlay = { who: actor, card };
    ui.focusPulse?.();
    lastWhy = matched
      ? `${who} played ${card.type.toUpperCase()} ${pts} — matches ${called.toUpperCase()}! Slam the pile to take ${pile.length} cards.`
      : `${who} played ${card.type.toUpperCase()} ${pts} — no match for ${called.toUpperCase()}. Call rotates.`;
    log(`${who} slap "${card.text}" (${card.points >= 0 ? '+' : ''}${card.points}) · called ${called.toUpperCase()}`);

    if (isWild) resolveAction(card, actor);

    if (matched) {
      phase = 'slapWindow';
      slapWindow = {
        until: performance.now() + 1350,
        bankerAt: performance.now() + banker.reactionDelay(tier),
        card, actor,
      };
      banker.setImpatient(true);
      banner(isWild ? 'WILD! SLAM THE PILE!' : 'MATCH! SLAM THE PILE!', true);
      audio.sfx.match();
      audio.play(TIER_TRACKS[(tier + 1) % TIER_TRACKS.length]);
    } else {
      callIndex = (callIndex + 1) % callCycle.length;
      turn = actor === 'player' ? 'banker' : 'player';
      banner(actor === 'player' ? 'No match — Banker’s turn' : 'No match — your turn!');
      maybeStartJob();
      checkHandEmpty(actor);
    }
    sync();
    return true;
  }

  function winPile(winner) {
    slapWindow = null;
    phase = 'choose';
    const gained = pile.splice(0);
    for (const m of pileMeshes) { m.parent?.remove(m); m.material?.dispose(); }
    pileMeshes.length = 0;
    const loser = winner === 'player' ? 'banker' : 'player';

    let sum = 0, negs = 0;
    for (const c of gained) {
      sum += c.points || 0;
      if (c.points < 0) negs++;
      discard.push(c);
    }
    lastPlay = null;
    const sign = sum >= 0 ? '+' : '';
    lastWhy = winner === 'player'
      ? `You won ${gained.length} cards (${sign}${sum} pts) → ${sign}${sum} added to YOUR BALANCE. Banker draws ${gained.length > 4 ? 2 : 1}.`
      : `Banker won ${gained.length} cards (${sign}${sum} pts) → ${sign}${sum} added to BANKER BALANCE. You draw ${gained.length > 4 ? 2 : 1}.`;
    if (shield > 0 && loser === 'player') lastWhy += ' Shield blocked the draw!';
    score[winner] += sum;
    negative[winner] += negs;
    wins[winner] += 1;
    if (winner === 'player') gained.forEach(c => ui.onCardWon?.(c));

    let penalty = gained.length > 4 ? 2 : 1;
    if (shield > 0 && loser === 'player') { shield--; penalty = 0; log('Shield blocked the penalty draw!'); }
    drawCard(loser, penalty);

    audio.sfx.slap(); audio.sfx.win(); physics.slapPile();
    vfx.spawnCoins(market.pilePos, Math.min(20, 8 + gained.length), winner === 'player' ? 0xf4cd68 : 0xc9a349);
    vfx.spawnCards(market.pilePos, 3);
    vfx.spawnRewardNumber(market.pilePos, sum, winner === 'player');
    vfx.flash(winner === 'player' ? 'rgba(244,205,104,.32)' : 'rgba(141,77,179,.28)');
    vfx.shakeScreen(winner === 'player' ? 0.07 : 0.045);
    ui.pulse();
    banker.setImpatient(false);

    if (mode === 'racer') {
      const advance = gained.some(c => c.type === 'action') ? 2 : 1;
      race[winner] = Math.min(race.steps, race[winner] + advance);
      market.boardLoop.setRacePositions(race.player, race.banker);
      log(`RACE: ${winner === 'player' ? 'You' : 'The Banker'} advance ${advance} — ${race.player}/${race.steps} to ${race.banker}/${race.steps}.`);
      if (race.player >= race.steps || race.banker >= race.steps) {
        endTier(race.player >= race.steps, 'RACE FINISH');
        return;
      }
    }
    if (winner === 'player') { banker.clap(); banner(`YOU WIN THE PILE! +${sum} pts`, true); log(`You won ${gained.length} cards (${sum >= 0 ? '+' : ''}${sum} pts).`); }
    else { banker.celebrate(); banner(`BANKER WINS THE PILE! ${sum} pts`, true); log(`The Banker won ${gained.length} cards (${sum} pts).`); }

    callIndex = (callIndex + 1) % callCycle.length;
    // Winner leads the next beat
    turn = winner;
    maybeStartJob();
    checkHandEmpty(winner);
    sync();
  }

  function slam(actor = 'player') {
    if (!slapWindow || phase !== 'slapWindow') return false;
    if (actor === 'player' && bonusSlam > 0) {
      bonusSlam--;
      log('Bonus Slam used — instant pile victory!');
      winPile('player');
      return true;
    }
    winPile(actor);
    return true;
  }

  function endTier(playerWins, reason = 'LIFE BALANCE') {
    phase = 'tierEnd';
    const pScore = score.player, bScore = score.banker;
    tierWinner = playerWins ? 'player' : 'banker';
    ui.onTierComplete?.(tier);
    banner(playerWins ? `${reason}! YOU WIN!` : `THE BANKER WINS — ${reason}`, true);
    audio.sfx.win();
    vfx.spawnConfetti(new THREE.Vector3(0, 2.0, 0), 56);
    vfx.flash('rgba(244,205,104,.4)');
    vfx.shakeScreen(0.1);
    ui.pulse();
    ui.tierEnd({
      tier, winner: tierWinner, playerScore: pScore, bankerScore: bScore,
      playerNeg: negative.player, bankerNeg: negative.banker,
      hasNext: tier < 9, reason,
    });
  }

  function checkHandEmpty(actor) {
    if (mode === 'racer') return; // races end on the track, not on an empty hand
    if (hands[actor].length > 0) return;
    drawCard(actor, Math.min(5, deck.length));
    if (hands[actor].length === 0) {
      const playerWins = score.player > score.banker ||
        (score.player === score.banker && negative.player <= negative.banker);
      endTier(playerWins);
    }
  }

  function update(dt, now) {
    if (!started || phase === 'tierEnd') return;

    // Job timer
    if (job && now > job.until) {
      market.setJobActive(null);
      log('Job expired — the market moves on.');
      job = null;
    }

    // Slap window
    if (slapWindow) {
      if (slapWindow.until - now < 420 && now - lastTick > 140) {
        lastTick = now;
        audio.sfx.tension();
      }
      if (now >= slapWindow.bankerAt) { banker.slap(); slam('banker'); return; }
      if (now >= slapWindow.until) {
        const lastActor = slapWindow.actor;
        banker.setImpatient(false);
        banker.angry();
        audio.sfx.fail();
        banner('Too slow! Both players draw.');
        log('Nobody slammed — both draw 1.');
        drawCard('player', 1); drawCard('banker', 1);
        slapWindow = null; phase = 'choose';
        callIndex = (callIndex + 1) % callCycle.length;
        turn = lastActor === 'banker' ? 'player' : 'banker';
        sync();
      }
      return;
    }

    // Banker AI turn
    if (turn === 'banker' && phase === 'choose') {
      bankerTimer -= dt;
      if (bankerTimer <= 0) {
        bankerTimer = 1.15 + Math.random() * 0.45;
        const called = getCallWord();
        let choice = hands.banker.find(c => c.type === called) || hands.banker.find(c => c.type === 'action');
        if (!choice || Math.random() < 0.35) choice = hands.banker[Math.floor(Math.random() * hands.banker.length)];
        if (choice) playCard(choice.id, 'banker');
        else { turn = 'player'; sync(); }
      }
    } else if (turn === 'player') {
      bankerTimer = 1.15 + Math.random() * 0.45;
    }
  }

  function spendPoints(n) {
    score.player = Math.max(0, score.player - n);
    sync();
  }

  function reward(kind) {
    if (kind === 'shield') shield++;
    else if (kind === 'bonus') bonusSlam++;
    else if (kind === 'draw') drawCard('player', 3);
    else if (kind === 'points') score.player += 25;
    sync();
  }

  function forceJob(station) {
    const st = station || TIER_JOB_STATIONS[tier][0];
    const reward = 'shield';
    market.resetProps();
    market.setJobActive(st);
    job = { station: st, reward, until: performance.now() + 12000, done: 0 };
    log(`JOB: ${market.jobLabel(st)} → +Shield`);
    sync();
  }

  return {
    start, sync, playCard, slam, handlePropClick, update, setDeck, setTier, newRound, forceJob, spendPoints, reward,
    setMode(m) {
      mode = m === 'racer' ? 'racer' : 'hand';
      newRound(false);
      banner(mode === 'racer' ? 'RUSH HOUR RACERS — first to 15 tiles wins!' : 'HAND RACE — empty your hand!');
      return mode;
    },
    get state() { return { phase, turn, call: getCallWord(), tier, score, negative, wins, job, slapWindow, mode, race: { ...race }, deck: deck.length, pile: pile.length, hand: hands.player.length, bankerHand: hands.banker.length, shield, bonusSlam }; },
  };
}
