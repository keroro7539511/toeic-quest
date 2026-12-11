(() => {
  'use strict';

  // ───────────────────────── 工具 ─────────────────────────
  const $ = (s) => document.querySelector(s);
  const app = () => $('#app');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const pad = (n) => String(n).padStart(2, '0');
  const dateStr = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => dateStr(new Date());
  const addDays = (s, n) => { const d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() + n); return dateStr(d); };
  const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const LETTERS = ['A', 'B', 'C', 'D'];
  const sayBtn = (text) => `<button class="say" data-say="${esc(text)}" title="朗讀">🔊</button>`;

  // ───────────────────────── 題庫 ─────────────────────────
  const CAT_NAMES = {
    office: '🏢 辦公室', meeting: '🤝 會議', travel: '✈️ 出差旅遊', hr: '👔 人事',
    finance: '💰 財務', marketing: '📣 行銷業務', production: '🏭 製造採購', general: '⭐ 常考詞',
  };
  const WORDS = window.VOCAB.map(([w, pos, zh, ex, cat, tier]) => ({ id: 'v:' + w, w, pos, zh, ex, cat, tier: tier || 2 }));
  const WORD_BY_LOWER = Object.fromEntries(WORDS.map((w) => [w.w.toLowerCase(), w]));
  const WORD_BY_ID = Object.fromEntries(WORDS.map((x) => [x.id, x]));
  const P5 = window.PART5.map((x, i) => ({ ...x, id: 'p5:' + i }));
  const P2 = window.PART2.map((x, i) => ({ ...x, id: 'p2:' + i }));
  const P3 = window.PART3.map((x, i) => ({ ...x, id: 'p3:' + i }));
  const P1 = (window.PART1 || []).map((x, i) => ({ ...x, id: 'p1:' + i }));
  const P4 = (window.PART4 || []).map((x, i) => ({ ...x, id: 'p4:' + i }));
  const P6 = (window.PART6 || []).map((x, i) => ({ ...x, id: 'p6:' + i }));
  const P7 = (window.PART7 || []).map((x, i) => ({ ...x, id: 'p7:' + i }));
  const LISTENING_SECTIONS = ['part1', 'part2', 'part3', 'part4', 'dict'];
  const READING_SECTIONS = ['vocab', 'part5', 'part6', 'part7'];
  const GIST = (window.GIST || []).map((x, i) => ({ ...x, id: 'g:' + i }));
  const SCENES = window.SCENES || [];
  const SCENE_BY_ID = Object.fromEntries(SCENES.map((x) => [x.id, x]));
  const TRANS = window.TRANS || {};
  // 句子中文翻譯（data/trans/zh_*.js）：key 是英文原句；P5 用含 ______ 的題目當 key，翻譯是填入答案後的整句
  const zhOf = (t) => (window.ZH || {})[t] || '';
  const zhDiv = (t) => { const z = zhOf(t); return z ? `<div class="zh">${esc(z)}</div>` : ''; };

  // ───────────────────────── 存檔 ─────────────────────────
  const STORE_KEY = 'toeicQuest.v1';
  const defaultState = () => ({
    xp: 0, streak: 0, lastGoalDate: null, maxCombo: 0,
    daily: { date: today(), count: 0, correct: 0 },
    stats: Object.fromEntries(['vocab', 'part1', 'part2', 'part3', 'part4', 'part5', 'part6', 'part7', 'dict', 'gist'].map((k) => [k, { c: 0, t: 0 }])),
    recent: { listening: [], reading: [] },
    srs: {}, seen: {}, mistakes: {}, badges: {},
    monstersDefeated: 0, bossesDefeated: 0, dictPerfect: 0, perfectRounds: 0, exams: [],
    history: {},      // 每天的練習紀錄 { '2026-11-19': { n, c, xp, sec: { part5: {c,t} }, skill: {...} } }
    skill: {},        // 各 Part 實力分數（Elo，題目難度 簡單 1200／中等 1400／困難 1600）
    tasks: { date: null, done: {} },   // 今日任務完成狀態
    collected: {},    // 從題目收進單字本的字
    log: [],          // 每回合練習紀錄（給學習回報用）{ ts, d, mode, n, c, sec, avg, slow, trap, half, wrong }
    traps: { seen: 0, fell: 0, same: 0, sound: 0, yesno: 0 },   // Part 2 陷阱統計
    reportAt: null,   // 上次產生學習回報的時間（ms）
    vocabDay: { date: null, newCount: 0 },   // 今天已經學了幾個新字
    vocabQueue: {},   // 從答錯的題目挑出來、優先學的單字 { 'v:proceed': { from: 'Part 5', at: '2026-12-05' } }
    settings: { rate: 1, accent: 'mixed', dailyGoal: 30, sound: true, aiVoice: true, examFeedback: true, preview: 15, adaptive: true, examDate: null, newWords: null },
  });
  const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x);
  function merge(base, over) {
    for (const k in over) base[k] = isObj(base[k]) && isObj(over[k]) ? merge(base[k], over[k]) : over[k];
    return base;
  }
  // 舊資料整理：單字的錯題怪物移除（單字有自己的複習排程，不用重複複習）
  function tidy(st) {
    for (const id of Object.keys(st.mistakes || {})) if (id.startsWith('v:')) delete st.mistakes[id];
    return st;
  }
  function load() {
    try { const raw = JSON.parse(localStorage.getItem(STORE_KEY)); if (raw) return tidy(merge(defaultState(), raw)); } catch (e) { /* 壞檔就重來 */ }
    return defaultState();
  }
  // 本週（週一開始）的 XP：每次存檔時把 XP 的增加量記到這週，排行榜用
  const weekId = (d = new Date()) => { const x = new Date(d); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return dateStr(x); };
  function dayLog() {
    const t = today();
    if (!S.history[t]) S.history[t] = { n: 0, c: 0, xp: 0, sec: {} };
    return S.history[t];
  }
  function save() {
    const wk = weekId();
    if (!S.week || S.week.id !== wk) S.week = { id: wk, xp: 0 };
    if (S.xpSeen != null && S.xp > S.xpSeen) { S.week.xp += S.xp - S.xpSeen; dayLog().xp += S.xp - S.xpSeen; }
    if (Object.keys(S.skill).length) dayLog().skill = { ...S.skill };
    S.xpSeen = S.xp;
    S.savedAt = Date.now();
    try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { /* 無痕模式等 */ }
    if (window.Cloud) window.Cloud.onSave();
  }
  const RATES = [0.5, 0.75, 1, 1.25];
  let S = load();
  if (!RATES.includes(S.settings.rate)) {
    S.settings.rate = RATES.reduce((a, b) => (Math.abs(b - S.settings.rate) < Math.abs(a - S.settings.rate) ? b : a));
  }

  function rollDaily() { if (S.daily.date !== today()) S.daily = { date: today(), count: 0, correct: 0 }; }
  function currentStreak() {
    return S.lastGoalDate === today() || S.lastGoalDate === addDays(today(), -1) ? S.streak : 0;
  }

  // ───────────────────────── 等級 / 分數 ─────────────────────────
  const xpForLevel = (n) => 50 * n * (n - 1);
  function levelInfo(xp) {
    let n = 1;
    while (xp >= xpForLevel(n + 1)) n++;
    const cur = xpForLevel(n), next = xpForLevel(n + 1);
    return { level: n, cur: xp - cur, need: next - cur, pct: (xp - cur) / (next - cur) };
  }
  const RANKS = [[1, '🐣', '多益新手'], [3, '📎', '實習生'], [5, '💼', '職場新人'], [7, '📊', '專案助理'], [9, '🚀', '業務主力'], [12, '🏅', '部門經理'], [15, '👑', '多益勇者']];
  function rankOf(level) { let r = RANKS[0]; for (const x of RANKS) if (level >= x[0]) r = x; return r; }

  // ── 粗估分數（盡量貼近真實）──
  // 練習會自動挑「約 80% 答得對」的題目，直接用答對率會高估，所以：
  // 1. 練習：用各 Part 實力分數（已考慮題目難度）推算在正式考試難度分布（簡單 30%／中等 40%／困難 30%）下的答對率。
  //    練習可以重播、看提示，權重比模擬考低。
  // 2. 模擬考：各 Part 實際答對率，權重高、每 3 週減半；中途放棄（作答不到一半）的 Part 不算。
  // 3. 依正式考試題數加權成原始分數，再用模擬考同一張換算表換成分數。缺任何一個 Part 的資料就不估。
  const EXAM_PARTS = { L: { part1: 6, part2: 25, part3: 39, part4: 30 }, R: { part5: 30, part6: 16, part7: 54 } };
  const MOCK_RANGES = { 1: [1, 6], 2: [7, 31], 3: [32, 70], 4: [71, 100], 5: [101, 130], 6: [131, 146], 7: [147, 200] };
  const EXAM_MIX = { 1: 0.3, 2: 0.4, 3: 0.3 };
  function partEvidence(sec) {
    let sw = 0, sa = 0;
    const st = S.stats[sec] || { t: 0 };
    if (st.t >= 10) {
      const k = skillOf(sec);
      const acc = [1, 2, 3].reduce((a, d) => a + EXAM_MIX[d] * pCorrect(k, d), 0);
      const w = Math.min(st.t, 60) * 0.4;
      sw += w; sa += w * acc;
    }
    const p = sec.slice(4);
    for (const e of S.exams) {
      const x = e.parts && e.parts[p];
      if (!x || !x.t) continue;
      let answered = x.a;
      if (answered == null) {   // 舊紀錄沒有存每個 Part 作答幾題：完整模擬考用題號範圍算，小模考當作都有作答
        const r = MOCK_RANGES[p];
        answered = e.testId === 'MINI' ? x.t : Object.keys(e.ans || {}).filter((n) => n >= r[0] && n <= r[1]).length;
      }
      if (answered < x.t / 2) continue;
      const age = Math.max(0, (new Date(today()) - new Date(e.date)) / 864e5);
      const w = x.t * 0.5 ** (age / 21);
      sw += w; sa += w * (x.c / x.t);
    }
    return sw ? sa / sw : null;
  }
  function estimate() {
    const sect = (key) => {
      const parts = EXAM_PARTS[key], missing = [];
      let raw = 0;
      for (const [sec, n] of Object.entries(parts)) {
        const acc = partEvidence(sec);
        if (acc == null) missing.push(sec.replace('part', 'Part ')); else raw += acc * n;
      }
      if (missing.length) return { score: null, missing };
      const sc = window.Exam && window.Exam.scale ? window.Exam.scale(Math.round(raw), key) : Math.round((raw * 4.7 + 20) / 5) * 5;
      return { score: sc, missing };
    };
    const L = sect('L'), R = sect('R');
    return { l: L.score, r: R.score, total: L.score != null && R.score != null ? L.score + R.score : null, missing: [...L.missing, ...R.missing] };
  }

  // ───────────────────────── 成就 ─────────────────────────
  // ── 各 Part 實力分數：答對率約 50% 的題目難度就是你的實力；答對越難的題目進步越多 ──
  const LEVEL_RATING = { 1: 1200, 2: 1400, 3: 1600 };
  const PARTS7 = ['part1', 'part2', 'part3', 'part4', 'part5', 'part6', 'part7'];
  const itemLevel = (id) => (window.DIFF || {})[String(id).split('.')[0]] || 2;
  const pCorrect = (skill, level) => 1 / (1 + 10 ** ((LEVEL_RATING[level] - skill) / 400));
  function skillOf(sec) {
    if (S.skill[sec] == null) {
      const st = S.stats[sec] || { c: 0, t: 0 };
      // 第一次：用過去的答對率估（平均題目難度約中等）
      const acc = st.t >= 10 ? Math.min(0.92, Math.max(0.15, st.c / st.t)) : 0.5;
      S.skill[sec] = Math.round(1350 + 400 * Math.log10(acc / (1 - acc)));
    }
    return S.skill[sec];
  }
  function updateSkill(q, correct) {
    if (!PARTS7.includes(q.section)) return;
    const k = skillOf(q.section), p = pCorrect(k, itemLevel(q.id));
    S.skill[q.section] = Math.round(Math.max(900, Math.min(1900, k + 28 * ((correct ? 1 : 0) - p))));
  }
  const skillLabel = (k) => (k < 1250 ? '起步' : k < 1350 ? '基礎' : k < 1450 ? '穩定' : k < 1550 ? '進階' : '高手');
  // 自動調整：挑「預估答對率接近 80%」的難度，混一點其他難度
  function levelWeights(sec) {
    const k = skillOf(sec), w = {};
    let sum = 0;
    for (const d of [1, 2, 3]) { w[d] = Math.exp(-(((pCorrect(k, d) - 0.8) / 0.13) ** 2)) + 0.06; sum += w[d]; }
    for (const d of [1, 2, 3]) w[d] /= sum;
    return w;
  }
  function pickAdaptive(list, n, sec, exclude = new Set()) {
    const w = levelWeights(sec), out = [];
    const pool = list.filter((x) => !exclude.has(x.id));
    while (out.length < n && out.length < pool.length) {
      let r = Math.random(), d = 3;
      for (const x of [1, 2, 3]) { if ((r -= w[x]) < 0) { d = x; break; } }
      const left = pool.filter((x) => !out.includes(x));
      const same = left.filter((x) => itemLevel(x.id) === d);
      out.push(...leastSeen(same.length ? same : left, 1));
    }
    return out;
  }
  const adaptiveOn = () => S.settings.adaptive !== false;

  // 熟練：通過間隔 7 天以上的複習（box ≥ 5），連續答對 3 天不算
  const MASTER_BOX = 5;
  const masteredCount = () => Object.values(S.srs).filter((s) => s.box >= MASTER_BOX).length;
  const totalCorrect = () => Object.values(S.stats).reduce((a, s) => a + s.c, 0);
  const BADGES = [
    { id: 'first', icon: '🎯', name: '初次命中', desc: '答對第一題', test: () => totalCorrect() >= 1 },
    { id: 'combo10', icon: '🔥', name: '十連擊', desc: '連續答對 10 題', test: () => S.maxCombo >= 10 },
    { id: 'combo25', icon: '⚡', name: '無人能擋', desc: '連續答對 25 題', test: () => S.maxCombo >= 25 },
    { id: 'streak3', icon: '📅', name: '三日不輟', desc: '連續 3 天達成每日目標', test: () => S.streak >= 3 },
    { id: 'streak7', icon: '🗓️', name: '一週達人', desc: '連續 7 天達成每日目標', test: () => S.streak >= 7 },
    { id: 'vocab50', icon: '📚', name: '單字收藏家', desc: '熟練 50 個單字', test: () => masteredCount() >= 50 },
    { id: 'vocab150', icon: '🧠', name: '活字典', desc: '熟練 150 個單字', test: () => masteredCount() >= 150 },
    { id: 'listen50', icon: '🎧', name: '順風耳', desc: '聽力累計答對 50 題', test: () => LISTENING_SECTIONS.reduce((a, k) => a + S.stats[k].c, 0) >= 50 },
    { id: 'boss1', icon: '🐉', name: '屠龍者', desc: '擊敗第一隻 Boss', test: () => S.bossesDefeated >= 1 },
    { id: 'boss5', icon: '🏆', name: '魔王剋星', desc: '擊敗 5 隻 Boss', test: () => S.bossesDefeated >= 5 },
    { id: 'monster10', icon: '👾', name: '錯題清道夫', desc: '打倒 10 隻錯題怪物', test: () => S.monstersDefeated >= 10 },
    { id: 'perfect', icon: '💯', name: '完美回合', desc: '單回合 10 題以上全對', test: () => S.perfectRounds >= 1 },
    { id: 'dict10', icon: '✍️', name: '聽寫高手', desc: '聽寫完全正確 10 次', test: () => S.dictPerfect >= 10 },
    { id: 'xp1000', icon: '💎', name: '千分玩家', desc: '累積 1000 XP', test: () => S.xp >= 1000 },
    { id: 'xp5000', icon: '🌟', name: '傳說玩家', desc: '累積 5000 XP', test: () => S.xp >= 5000 },
    { id: 'exam1', icon: '📝', name: '模擬考戰士', desc: '完成一次完整模擬考', test: () => S.exams.some((e) => e.mode === 'full') },
    { id: 'exam600', icon: '🥈', name: '突破 600', desc: '模擬考總分達 600', test: () => S.exams.some((e) => e.total >= 600) },
    { id: 'exam750', icon: '🥇', name: '目標達成 750', desc: '模擬考總分達 750', test: () => S.exams.some((e) => e.total >= 750) },
  ];
  function checkBadges() {
    const got = [];
    for (const b of BADGES) if (!S.badges[b.id] && b.test()) { S.badges[b.id] = today(); got.push(b); }
    got.forEach((b) => toast(`${b.icon} 解鎖成就：${b.name}`, 'gold'));
    return got;
  }

  // ───────────────────────── 語音 ─────────────────────────
  const NOVELTY = /albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|deranged|hysterical/i;
  // 老舊或 Eloquence 引擎的語音，電子音很重，除非別無選擇否則不用
  const ROBOTIC = /\b(fred|junior|ralph|kathy|eddy|flo|reed|rocko|sandy|shelley|grandma|grandpa)\b/i;
  const FEMALE = /samantha|karen|moira|tessa|victoria|allison|ava|susan|zira|fiona|serena|kate|nicky|catherine|zoe|evan|flo|sandy|shelley|grandma|kathy|aria|jenny|libby|sonia|natasha|emma|female|google us english/i;
  const MALE = /daniel|alex|fred|\btom\b|david|mark|aaron|arthur|oliver|gordon|\blee\b|rishi|eddy|reed|rocko|grandpa|junior|ralph|nathan|guy|ryan|william|james|\bmale\b/i;
  // 多益考的是美、英、澳、加口音
  const TOEIC_ACCENT = /^en[-_](us|gb|au|ca|ie)/i;
  const GOOD_COMPACT = /samantha|daniel|karen|moira|alex|\btom\b|serena|allison|susan|victoria|oliver|arthur|martha/i;
  function voiceScore(v) {
    if (ROBOTIC.test(v.name)) return 0;
    let s = 30;
    if (/premium|enhanced|natural|neural|online/i.test(v.name)) s = 100;
    else if (/^google/i.test(v.name)) s = 80;
    else if (GOOD_COMPACT.test(v.name)) s = 60;
    if (!TOEIC_ACCENT.test(v.lang)) s -= 20;
    return s;
  }

  const Speech = {
    voices: [], token: 0, onState: null, rateOverride: null,
    rate() { return this.rateOverride || S.settings.rate; },
    applyRate() { if (this.audio) this.audio.playbackRate = this.rate(); },
    supported: () => 'speechSynthesis' in window,
    init() {
      if (!this.supported()) return;
      const loadVoices = () => { this.voices = speechSynthesis.getVoices().filter((v) => /^en[-_]/i.test(v.lang) && !NOVELTY.test(v.name)); };
      loadVoices();
      speechSynthesis.onvoiceschanged = loadVoices;
    },
    cast() {
      let pool = this.voices;
      const acc = S.settings.accent;
      if (acc !== 'mixed') {
        const p = pool.filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith(acc));
        if (p.length) pool = p;
      }
      // 只在最高分那一級裡隨機，避免抽到電子音
      const best = (arr) => {
        if (!arr.length) return null;
        const top = Math.max(...arr.map(voiceScore));
        return top > 0 ? pick(arr.filter((v) => voiceScore(v) === top)) : null;
      };
      const W = best(pool.filter((v) => FEMALE.test(v.name)));
      const M = best(pool.filter((v) => !FEMALE.test(v.name) && MALE.test(v.name)));
      const any = best(pool);
      // 找不到對應性別的好語音時，用同一個好語音 + 音高區分男女（見 play）
      return { M: M || any, W: W || any };
    },
    speakOne(text, voice, pitch) {
      return new Promise((resolve) => {
        const u = new SpeechSynthesisUtterance(text);
        if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-US';
        u.rate = this.rate();
        u.pitch = pitch;
        let done = false, t;
        const fin = () => { if (!done) { done = true; clearTimeout(t); resolve(); } };
        const arm = (ms) => { t = setTimeout(() => (this.paused ? arm(1000) : fin()), ms); };
        arm(3000 + (text.length * 120) / this.rate());
        u.onend = fin; u.onerror = fin;
        speechSynthesis.speak(u);
      });
    },
    // AI 語音音檔（tools/gen_audio.py 產生），關掉設定或找不到檔案時退回瀏覽器語音
    files() { return S.settings.aiVoice && window.AUDIO_FILES ? window.AUDIO_FILES : {}; },
    // 播放狀態：idle / playing / paused
    state: 'idle', paused: false,
    setState(st) { this.state = st; this.onState && this.onState(st); },
    pause() {
      if (this.state !== 'playing') return;
      this.paused = true;
      if (this.audio) this.audio.pause(); else if (this.supported()) speechSynthesis.pause();
      this.setState('paused');
    },
    resume() {
      if (!this.paused) return;
      this.paused = false;
      if (this.audio) this.audio.play().catch(() => {}); else if (this.supported()) speechSynthesis.resume();
      this.setState('playing');
    },
    toggle() { if (this.paused) this.resume(); else this.pause(); },
    // 可暫停的等待（句子之間的停頓）
    async hold(ms, tok) {
      let left = ms;
      while (left > 0 && tok === this.token) { await sleep(Math.min(100, left)); if (!this.paused) left -= 100; }
    },
    audio: null,
    // 同一個 <audio> 重複使用：第一次點擊時先「解鎖」，之後自動播放才不會被瀏覽器（特別是手機 Safari）擋掉
    el: null, unlocked: false, blocked: false,
    player() { return this.el || (this.el = new Audio()); },
    unlock() {
      if (this.unlocked) return;
      this.unlocked = true;
      const a = this.player(), first = Object.values(window.AUDIO_FILES || {})[0];
      if (first && !a.src) {
        a.muted = true; a.src = first;
        a.play().then(() => { if (!this.audio) a.pause(); a.muted = false; }).catch(() => { a.muted = false; this.unlocked = false; });
      }
      if (this.supported()) try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch (e) { /* ignore */ }
    },
    playFile(src) {
      return new Promise((resolve) => {
        const a = this.player();
        this.audio = a;
        a.onended = () => resolve(true);
        a.onerror = () => resolve(false);
        a.muted = false;
        a.src = src;
        a.preservesPitch = true;
        a.playbackRate = this.rate();
        a.play().then(() => { this.blocked = false; }).catch((e) => {
          if (e && e.name === 'NotAllowedError') { this.blocked = true; resolve('blocked'); } else resolve(false);
        });
      });
    },
    // items: [{ text, role: 'M'|'W' } | { pause: ms }]；fileKey 對應 AUDIO_FILES 的 key
    async play(items, fileKey) {
      this.stop();
      const tok = ++this.token;
      const src = fileKey && this.files()[fileKey];
      if (src) {
        this.setState('playing');
        const ok = await this.playFile(src);
        if (tok !== this.token) return false;
        this.setState('idle');
        if (ok === 'blocked') {   // 瀏覽器擋自動播放：改成提示按播放鍵，不改用機器人聲音（通常也一樣會被擋）
          this.audio = null;
          toast('🔇 瀏覽器擋住了自動播放，請按「🔊 播放」');
          const b = $('#play'); if (b) b.classList.add('pulse');
          return false;
        }
        if (ok === true) return true;
      }
      if (!this.supported()) { toast('這個瀏覽器不支援語音，建議用 Chrome 或 Safari'); return false; }
      await sleep(80);
      const { M, W } = this.cast();
      const same = M === W;
      this.setState('playing');
      for (const it of items) {
        if (tok !== this.token) return false;
        if (it.pause) { await this.hold(it.pause / this.rate(), tok); continue; }
        while (this.paused && tok === this.token) await sleep(100);
        const male = it.role && it.role[0] === 'M';
        await this.speakOne(it.text, male ? M : W, same ? (male ? 0.8 : 1.2) : 1);
      }
      if (tok === this.token) this.setState('idle');
      return tok === this.token;
    },
    say(text) { this.play([{ text, role: 'W' }], 't:' + text); },
    stop() {
      this.token++;
      if (this.audio) { this.audio.onended = this.audio.onerror = null; this.audio.pause(); this.audio = null; }
      this.paused = false;
      if (this.supported()) speechSynthesis.cancel();
      this.setState('idle');
    },
  };

  // ───────────────────────── 音效 / 特效 ─────────────────────────
  const Sfx = {
    ctx: null,
    play(type) {
      if (!S.settings.sound) return;
      try {
        this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
        const c = this.ctx;
        const notes = { ok: [660, 880], ng: [220, 150], lvl: [523, 659, 784, 1047], hit: [180, 90], win: [523, 659, 784, 659, 1047] }[type];
        notes.forEach((f, i) => {
          const o = c.createOscillator(), g = c.createGain();
          o.type = type === 'ng' || type === 'hit' ? 'square' : 'triangle';
          o.frequency.value = f;
          const t = c.currentTime + i * 0.09;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(0.12, t + 0.01);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
          o.connect(g).connect(c.destination);
          o.start(t); o.stop(t + 0.22);
        });
      } catch (e) { /* 沒音效也能玩 */ }
    },
  };

  function toast(html, cls = '') {
    const el = document.createElement('div');
    el.className = 'toast ' + cls;
    el.innerHTML = html;
    $('#toasts').appendChild(el);
    setTimeout(() => el.remove(), 3100);
  }
  function confetti(n = 80) {
    const colors = ['#5b5bf7', '#f59e0b', '#16a34a', '#ef4444', '#8b5cf6', '#06b6d4'];
    for (let i = 0; i < n; i++) {
      const el = document.createElement('div');
      el.className = 'confetti';
      el.style.left = Math.random() * 100 + 'vw';
      el.style.background = pick(colors);
      el.style.animationDuration = 1.8 + Math.random() * 1.8 + 's';
      el.style.animationDelay = Math.random() * 0.4 + 's';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 4200);
    }
  }
  function showModal(html) {
    $('#modalBox').innerHTML = html;
    $('#modal').classList.remove('hidden');
  }
  function closeModal() { $('#modal').classList.add('hidden'); }

  // ───────────────────────── 單字 SRS ─────────────────────────
  const INTERVALS = [0, 1, 2, 4, 7, 15, 30];
  const dueWords = () => WORDS.filter((w) => S.srs[w.id] && S.srs[w.id].due <= today());
  const newWords = () => WORDS.filter((w) => !S.srs[w.id]);
  // ── 每天固定新字數（預設 10）＋當天到期的複習全部做完 ──
  const newQuota = () => Math.max(0, S.settings.newWords ?? (window.COACH_PLAN || {}).newWordsPerDay ?? 10);
  const vocabDay = () => { if (S.vocabDay.date !== today()) S.vocabDay = { date: today(), newCount: 0 }; return S.vocabDay; };
  const newLeft = () => Math.max(0, newQuota() - vocabDay().newCount);
  const vocabDoneToday = () => newLeft() === 0 && dueWords().length === 0;
  function srsUpdate(w, correct) {
    if (!S.srs[w.id]) vocabDay().newCount++;
    const s = S.srs[w.id] || { box: 0 };
    s.box = correct ? Math.min(s.box + 1, INTERVALS.length - 1) : 0;
    s.due = addDays(today(), INTERVALS[s.box]);
    s.at = Date.now();
    S.srs[w.id] = s;
  }
  // 看完學習卡就算「學過」：中途離開也不會隔天又當成新字出現（變成今天到期的複習）
  function markLearned(w) {
    if (!w || S.srs[w.id]) return;
    vocabDay().newCount++;
    S.srs[w.id] = { box: 0, due: today(), at: Date.now() };
    save();
  }
  // 兩台裝置／兩個分頁的單字進度合併：同一個字留最後更新的那份，避免舊進度把學過的字蓋掉
  function mergeVocab(dst, src) {
    if (!dst || !src) return dst;
    const a = (dst.srs = dst.srs || {}), b = src.srs || {};
    for (const [id, y] of Object.entries(b)) {
      const x = a[id];
      if (!x || (y.at || 0) > (x.at || 0) || (!x.at && !y.at && (y.box > x.box || (y.box === x.box && (y.due || '') > (x.due || ''))))) a[id] = { ...y };
    }
    if (src.vocabDay && dst.vocabDay && src.vocabDay.date === dst.vocabDay.date) dst.vocabDay.newCount = Math.max(dst.vocabDay.newCount || 0, src.vocabDay.newCount || 0);
    else if (src.vocabDay && (!dst.vocabDay || (src.vocabDay.date || '') > (dst.vocabDay.date || ''))) dst.vocabDay = { ...src.vocabDay };
    dst.vocabQueue = { ...(src.vocabQueue || {}), ...(dst.vocabQueue || {}) };
    for (const id of Object.keys(dst.vocabQueue)) if (a[id]) delete dst.vocabQueue[id];
    // 練習紀錄和模擬考成績：兩邊合併（學習回報才不會漏掉另一台裝置的練習）
    const union = (x = [], y = [], key) => {
      const seen = new Set(x.map(key)), out = [...x];
      for (const e of y) if (!seen.has(key(e))) { seen.add(key(e)); out.push(e); }
      return out;
    };
    dst.log = union(dst.log, src.log, (e) => `${e.ts}|${e.mode}`).sort((p, q) => (p.ts || 0) - (q.ts || 0)).slice(-500);
    dst.exams = union(dst.exams, src.exams, (e) => (e.ts ? 'ts' + e.ts : JSON.stringify([e.testId, e.date, e.total, e.l, e.r])))
      .sort((p, q) => (p.ts || 0) - (q.ts || 0));
    return dst;
  }

  // 中文意思拆成一個個義項（去掉括號註解），用來排除「意思重疊」的錯誤選項
  const senses = (zh) => zh.split(/[；;，,、\/]/).map((x) => x.replace(/[（(].*?[)）]/g, '').trim()).filter(Boolean);
  function distractors(w, field, n = 3, samePos = false) {
    const mine = new Set(senses(w.zh));
    // 意思有重疊的字不能當錯誤選項（例如 however／while 都有「然而」、assign／appoint 都是「指派」）
    let pool = shuffle(WORDS.filter((x) => x.id !== w.id && !senses(x.zh).some((z) => mine.has(z))));
    pool.sort((a, b) => {
      const score = (x) => (samePos && x.pos === w.pos ? 0 : 1) + (x.cat === w.cat ? 0 : 0.5);
      return score(a) - score(b);
    });
    const out = [];
    for (const x of pool) {
      if (out.length >= n) break;
      if (x[field] !== w[field] && !out.some((o) => o[field] === x[field])) out.push(x);
    }
    return out;
  }
  function choiceFrom(correct, wrongs) {
    const opts = shuffle([correct, ...wrongs]);
    return { options: opts, answer: opts.indexOf(correct) };
  }

  // ───────────────────────── 題目產生器 ─────────────────────────
  // ── 字根家族（Part 5 常考詞性變化）：從單字表自動找出同家族的字，例如 assign / assignment ──
  const FAM_SUF = ['ly', 'ment', 'ion', 'tion', 'ation', 'ive', 'ity', 'ance', 'ence', 'al', 'ally', 'er', 'or', 'ness', 'able', 'ible', 'ant', 'ent', 'ure', 'ize', 'ization', 'ful', 'less', 'ship', 'ist', 'ic', 'ical', 'ce', 'y', 'cy'];
  // 字形像但意思無關的組合（不是同家族）
  const FAM_NOT = new Set(['compete|competent', 'chart|charter', 'final|fine', 'finalize|fine', 'appliance|apply', 'suitable|suite', 'rate|rental', 'rate|rent',
    'celebrate|celebrity', 'port|portable', 'currency|current', 'currency|currently', 'integral|integrate', 'department|depart', 'department|departure',
    'terminal|terminate', 'install|installment', 'installation|installment', 'responsible|response', 'post|poster', 'vacate|vacation', 'vacant|vacation', 'vacancy|vacation']);
  const FAMILY = (() => {
    // 用 Map，避免 constructor 之類的內建屬性名被當成單字
    const words = new Map(Object.entries(WORD_BY_LOWER)), parent = new Map();
    const find = (x) => { if (!parent.has(x)) parent.set(x, x); const p = parent.get(x); if (p === x) return x; const r = find(p); parent.set(x, r); return r; };
    for (const [b, wb] of words) {
      if (b.length < 4 || b.includes(' ')) continue;
      const stems = new Set([b]);
      if (b.endsWith('e')) stems.add(b.slice(0, -1));
      if (b.endsWith('y')) stems.add(b.slice(0, -1) + 'i');
      if (b.endsWith('le')) stems.add(b.slice(0, -2));
      if (b.endsWith('ent') || b.endsWith('ant')) stems.add(b.slice(0, -1));
      for (const st of stems) for (const x of FAM_SUF) {
        const v = st + x, wv = words.get(v);
        if (v === b || !wv || wv.pos === wb.pos) continue;
        if (FAM_NOT.has([b, v].sort().join('|'))) continue;
        parent.set(find(b), find(v));
      }
    }
    const groups = new Map();
    for (const k of parent.keys()) { const r = find(k); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(words.get(k)); }
    const out = {};
    for (const g of groups.values()) if (g.length > 1) for (const w of g) out[w.id] = g.filter((x) => x !== w);
    return out;
  })();
  const familyHtml = (w) => (FAMILY[w.id] ? `<div class="fam">🌳 同家族：${FAMILY[w.id].map((x) => `<span><b>${esc(x.w)}</b> <i>${esc(x.pos)}</i> ${esc(x.zh)}</span>`).join('')}</div>` : '');

  function wordExplain(w) {
    const re = new RegExp(`\\b(${escRe(w.w)})\\b`, 'i');
    const ex = esc(w.ex).replace(re, '<b>$1</b>');
    return `<div><b>${esc(w.w)}</b> ${sayBtn(w.w)} <i>${esc(w.pos)}</i> ${esc(w.zh)}</div>
            <div class="ex">${ex} ${sayBtn(w.ex)}${zhDiv(w.ex)}</div>${familyHtml(w)}`;
  }

  // 新字的學習卡：先看、先聽，再考（不計分）
  function learnCard(w) {
    const q = S.vocabQueue[w.id];
    const re = new RegExp(`\\b(${escRe(w.w)})\\b`, 'i');
    return {
      id: 'learn:' + w.id, section: 'vocab', kind: 'learn', word: w, tag: '📗 新單字' + (q ? `・來自你答錯的 ${esc(q.from)} 題目` : ''),
      prompt: `<div class="learn"><div><span class="big">${esc(w.w)}</span><span class="pos">${esc(w.pos)}</span> ${sayBtn(w.w)}</div>
        <div class="learn-zh">${esc(w.zh)}</div>
        <div class="ex">${esc(w.ex).replace(re, '<b>$1</b>')} ${sayBtn(w.ex)}${zhDiv(w.ex)}</div>${familyHtml(w)}</div>`,
      audio: [{ text: w.w, role: 'W' }], audioKey: 'learn:' + w.id, audioFile: 't:' + w.w,
      followAudio: [[{ text: w.ex, role: 'W' }], 't:' + w.ex],
    };
  }

  function vocabQ(w, kind, useSrs) {
    const q = {
      id: w.id, section: 'vocab', isNew: useSrs && !S.srs[w.id], kind: 'choice', idk: true, word: w,
      explain: wordExplain(w), after: useSrs ? (c) => srsUpdate(w, c) : null,
    };
    const blankRe = new RegExp(`\\b${escRe(w.w)}\\b`, 'i');
    if ((kind === 'blank' || kind === 'family') && !blankRe.test(w.ex)) kind = 'zh2en';
    if (kind === 'family' && !FAMILY[w.id]) kind = 'blank';
    const sentenceBlank = () => esc(w.ex).replace(new RegExp(`\\b${escRe(esc(w.w))}\\b`, 'i'), '<span class="blank">____</span>');

    if (kind === 'en2zh') {
      // 看英文選中文：題目出現時自動唸單字；錯誤選項挑同詞性的字，不能靠詞性刪去
      Object.assign(q, { tag: '單字・英選中', prompt: `<span class="big">${esc(w.w)}</span><span class="pos">${esc(w.pos)}</span>`,
        audio: [{ text: w.w, role: 'W' }], audioKey: 'w:' + w.id, audioFile: 't:' + w.w },
        choiceFrom(w.zh, distractors(w, 'zh', 3, true).map((x) => x.zh)));
    } else if (kind === 'listen') {
      Object.assign(q, { tag: '單字・聽音選義', prompt: '🎧 聽單字，選出正確的中文意思', audio: [{ text: w.w, role: 'W' }], audioKey: 'w:' + w.id, audioFile: 't:' + w.w },
        choiceFrom(w.zh, distractors(w, 'zh', 3, true).map((x) => x.zh)));
    } else if (kind === 'zh2en') {
      Object.assign(q, { tag: '單字・中選英', prompt: `<span class="big">${esc(w.zh)}</span><span class="pos">${esc(w.pos)}</span>` },
        choiceFrom(w.w, distractors(w, 'w', 3, true).map((x) => x.w)));
    } else if (kind === 'family') {
      // 詞性變化：同家族的字當選項，跟 Part 5 一樣看空格位置選詞性
      Object.assign(q, { tag: '單字・詞性變化（Part 5 題型）', prompt: sentenceBlank() },
        choiceFrom(w.w, shuffle(FAMILY[w.id]).slice(0, 3).map((x) => x.w)));
    } else if (kind === 'blank') {
      Object.assign(q, { tag: '單字・克漏字', prompt: sentenceBlank() },
        choiceFrom(w.w, distractors(w, 'w', 3, true).map((x) => x.w)));
    } else { // spell
      Object.assign(q, {
        tag: '單字・拼字挑戰', kind: 'input', placeholder: '輸入英文單字（不會就直接按送出）', idk: false,
        prompt: `<span class="big">${esc(w.zh)}</span><span class="pos">${esc(w.pos)}</span>`,
        check: (typed) => {
          const ok = typed.trim().toLowerCase() === w.w.toLowerCase();
          return { correct: ok, html: ok ? '' : `<div>你的答案：<span class="w-ng">${esc(typed || '（空白）')}</span></div>` };
        },
      });
    }
    return q;
  }
  // 題型隨熟練度變難：認得 → 聽得懂 → 想得出英文 → 會用在句子裡 → 詞性變化／拼字
  function vocabKindFor(w) {
    const box = S.srs[w.id] ? S.srs[w.id].box : 0;
    if (box === 0) return 'en2zh';
    if (box === 1) return 'listen';
    if (box === 2) return 'zh2en';
    if (box === 3) return FAMILY[w.id] ? 'family' : 'blank';
    return pick(FAMILY[w.id] ? ['spell', 'blank', 'listen', 'family'] : ['spell', 'blank', 'listen']);
  }

  // ── 答錯的題目 → 把裡面的單字排進「優先學」 ──
  // Part 5/6：正確答案和你選錯的那個字；聽力和 Part 7：正確答案裡的核心／進階單字（最多 2 個）
  function queueWords(part, x, chosenText) {
    if (!x || !x.o) return;
    const from = 'Part ' + part, texts = [x.o[x.a]];
    if ((part === 5 || part === 6) && chosenText) texts.push(chosenText);
    let added = 0;
    for (const t of texts) for (const tok of String(t).split(/\s+/)) {
      const hit = lemmaOf(tok), w = hit && hit.word;
      if (!w || S.srs[w.id] || S.vocabQueue[w.id]) continue;
      if (part !== 5 && part !== 6 && (w.tier < 2 || added >= 2)) continue;
      S.vocabQueue[w.id] = { from, at: today() };
      added++;
    }
  }
  function rawItem(id) {
    const k = id.indexOf(':'), p = id.slice(0, k), key = id.slice(k + 1);
    const single = { p5: [P5, 5], p2: [P2, 2], p1: [P1, 1] }[p];
    if (single) return single[0][+key] ? { part: single[1], x: single[0][+key] } : null;
    const sets = { p3: [P3, 3], p4: [P4, 4], p6: [P6, 6], p7: [P7, 7] }[p];
    if (sets) { const [ci, qi] = key.split('.').map(Number), set = sets[0][ci]; return set && set.qs[qi] ? { part: sets[1], x: set.qs[qi] } : null; }
    return null;
  }

  // 選項沒有錄音的題型，每次出題都打亂順序，避免記位置答題
  const shuffledOptions = (x) => choiceFrom(x.o[x.a], x.o.filter((_, i) => i !== x.a));

  function p5Q(x) {
    const sentence = esc(x.q).replace('______', '<span class="blank">______</span>');
    const filled = esc(x.q).replace('______', `<b>${esc(x.o[x.a])}</b>`);
    return {
      id: x.id, section: 'part5', kind: 'choice', tag: 'Part 5・句子填空',
      prompt: sentence, ...shuffledOptions(x),
      explain: `<div>${filled} ${sayBtn(x.q.replace('______', x.o[x.a]))}${zhDiv(x.q)}</div><div class="ex">💡 ${esc(x.e)}</div>`,
    };
  }

  function p2Q(x) {
    const r1 = pick(['M', 'W']), r2 = r1 === 'M' ? 'W' : 'M';
    const audio = [{ text: x.q, role: r1 }, { pause: 900 }];
    x.o.forEach((o, i) => { audio.push({ text: LETTERS[i], role: r2 }, { pause: 250 }, { text: o, role: r2 }, { pause: 700 }); });
    const traps = x.o.map((o, i) => (i === x.a ? null : trapOf(x.q, o)));
    const lines = x.o.map((o, i) => `<li class="${i === x.a ? 'ans' : ''}">(${LETTERS[i]}) ${esc(o)} ${i === x.a ? '✓' : ''}${traps[i] ? ` <span class="trap-tag">🪤 ${TRAP_NAME[traps[i].kind]}</span>` : ''}${zhDiv(o)}</li>`).join('');
    return {
      id: x.id, section: 'part2', kind: 'choice', tag: 'Part 2・應答問題', hideText: true, hintable: true, traps,
      prompt: '🎧 聽問句，選出最適當的回應',
      hintHtml: `<b>${esc(x.q)}</b>`,
      options: x.o, answer: x.a, audio, audioKey: x.id, audioFile: x.id,
      explain: `<ul class="transcript"><li><b>Q：${esc(x.q)}</b>${zhDiv(x.q)}</li>${lines}</ul><div class="ex">💡 ${esc(x.e)}</div>`,
    };
  }

  // ── 圖表 / 文章（練習與模擬考共用）──
  function tableHtml(t, cls = 'gtable') {
    return `<table class="${cls}"><thead><tr>${t.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
      <tbody>${t.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }
  function renderGraphic(g) {
    if (!g) return '';
    let inner = '';
    if (g.kind === 'table') inner = tableHtml(g);
    else if (g.kind === 'bars') {
      const max = Math.max(...g.items.map((it) => it[1]), 1);
      inner = `<div class="gbars">${g.items.map(([l, v]) => `
        <div class="gbar"><span class="gl">${esc(l)}</span><span class="gb"><i style="width:${(v / max) * 100}%"></i></span><span class="gv">${v}${esc(g.unit || '')}</span></div>`).join('')}</div>`;
    } else if (g.kind === 'list') inner = `<ul class="glist">${g.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>`;
    return `<figure class="graphic"><figcaption>${esc(g.title)}</figcaption>${inner}</figure>`;
  }
  const PASSAGE_LABEL = {
    email: 'E-mail', letter: 'Letter', memo: 'Memo', notice: 'Notice', ad: 'Advertisement', article: 'Article',
    form: 'Form', invoice: 'Invoice', schedule: 'Schedule', webpage: 'Web page', review: 'Online review',
    chat: 'Online chat discussion', text: 'Text-message chain', report: 'Report', announcement: 'Announcement',
    receipt: 'Receipt', survey: 'Survey', brochure: 'Brochure',
  };
  // gap(n) 決定 Part 6 空格 {{n}} 要顯示成什麼
  function renderPassage(p, gap) {
    const fmt = (str) => esc(str)
      .replace(/\{\{(\d)\}\}/g, (_, n) => (gap ? gap(+n) : `<span class="gap">(${n})</span>`))
      .replace(/\[(\d)\]/g, '<b class="mark">[$1]</b>');
    const meta = p.meta ? `<table class="pmeta">${p.meta.map(([k, v]) => `<tr><th>${esc(k)}:</th><td>${fmt(v)}</td></tr>`).join('')}</table>` : '';
    const msgs = p.messages ? `<div class="chat">${p.messages.map(([n, t, m]) => `
      <div class="msg"><div class="mhd"><b>${esc(n)}</b> <small>[${esc(t)}]</small></div><div>${fmt(m)}</div></div>`).join('')}</div>` : '';
    const table = p.table ? tableHtml(p.table) : '';
    const body = p.body ? p.body.split(/\n{2,}/).map((par) => `<p>${fmt(par).replace(/\n/g, '<br>')}</p>`).join('') : '';
    return `<article class="passage k-${esc(p.kind)}"><div class="pkind">${PASSAGE_LABEL[p.kind] || esc(p.kind)}</div>
      ${p.title ? `<h3>${esc(p.title)}</h3>` : ''}${meta}${msgs}${table}${body}</article>`;
  }
  const ROLE_ICON = { M: '👨', W: '👩', M2: '🧔', W2: '👱‍♀️' };
  const TALK_LABEL = {
    announcement: '公告', voicemail: '電話留言', advertisement: '廣告', news: '新聞報導', broadcast: '廣播',
    tour: '導覽', meeting: '會議摘錄', talk: '談話', introduction: '介紹致詞', instructions: '操作說明',
  };
  const multiline = (str) => esc(str).replace(/\n/g, '<br>');
  // Part 6/7 文章中文翻譯（data/trans/ptrans_*.js）：每篇 { title, body: [每段], msgs: [每則訊息] }
  function passageZh(key) {
    const tr = (window.PTRANS || {})[key];
    if (!tr) return '';
    const html = tr.map((p) => `<div class="pzh">${p.title ? `<h4>${esc(p.title)}</h4>` : ''}${(p.msgs || []).map((m) => `<p>💬 ${esc(m)}</p>`).join('')}${(p.body || []).map((x) => `<p>${multiline(x)}</p>`).join('')}</div>`).join('');
    return `<details class="pzh-box"><summary>🀄 文章中文翻譯</summary>${html}</details>`;
  }
  // 句子插入題的 [1]-[4] 選項要保持順序
  const optionsFor = (x) => (/^\[\d\]$/.test(x.o[0]) ? { options: x.o, answer: x.a } : shuffledOptions(x));

  // ── 逐字稿：較難的單字片語加上中文註解（data/gloss/）──
  const GLOSS = window.GLOSS || {};
  // 同一組逐字稿中，每個註解只標在第一次出現的地方
  function glossify(text, terms, used) {
    const hits = [];
    (terms || []).slice().sort((a, b) => b[0].length - a[0].length).forEach(([en, zh]) => {
      if (used.has(en)) return;
      const m = new RegExp(`(?<![A-Za-z])${escRe(en)}(?![A-Za-z])`, 'i').exec(text);
      if (!m) return;
      const a = m.index, b = a + m[0].length;
      if (hits.some((h) => a < h.b && b > h.a)) return;
      hits.push({ a, b, zh });
      used.add(en);
    });
    hits.sort((x, y) => x.a - y.a);
    let out = '', pos = 0;
    hits.forEach((h) => {
      out += esc(text.slice(pos, h.a)) + `<span class="gl">${esc(text.slice(h.a, h.b))}<span class="glz">${esc(h.zh)}</span></span>`;
      pos = h.b;
    });
    return out + esc(text.slice(pos));
  }
  function transcriptHtml(kind, x, key) {
    const terms = GLOSS[key], used = new Set(), tr = TRANS[key];
    const z = (t) => (t ? `<div class="zh">${esc(t)}</div>` : '');
    const body = kind === 'part3'
      ? `<ul class="transcript">${x.lines.map(([r, t], i) => `<li><b>${ROLE_ICON[r] || '🗣️'}</b> ${glossify(t, terms, used)} ${sayBtn(t)}${z((tr && tr[i]) || zhOf(t))}</li>`).join('')}</ul>`
      : tr ? `<div class="script">${tr.map(([en, zh]) => `<p>${glossify(en, terms, used)}${z(zh)}</p>`).join('')}</div>`
      : `<p class="script">${glossify(x.text, terms, used)}</p>`;
    return `<div class="tscript">${body}${used.size ? `<div class="gl-note">🔤 標註了 ${used.size} 個較難的單字片語</div>` : ''}</div>`;
  }

  function p1Q(x) {
    const lines = x.o.map((o, i) => `<li class="${i === x.a ? 'ans' : ''}">(${LETTERS[i]}) ${esc(o)} ${i === x.a ? '✓' : ''}${zhDiv(o)}</li>`).join('');
    const audio = [];
    x.o.forEach((o, i) => audio.push({ text: LETTERS[i], role: 'W' }, { pause: 250 }, { text: o, role: 'W' }, { pause: 700 }));
    return {
      id: x.id, section: 'part1', kind: 'choice', tag: 'Part 1・照片描述', hideText: true, hintable: true, hintHtml: '',
      prompt: `<img class="photo" src="${esc(x.img)}" alt="${esc(x.alt || '')}">`,
      options: x.o, answer: x.a, audio, audioKey: x.id, audioFile: x.id,
      explain: `<ul class="transcript">${lines}</ul><div class="ex">💡 ${esc(x.e)}</div>${x.credit ? `<div class="credit">📷 ${esc(x.credit)}</div>` : ''}`,
    };
  }

  function p3Q(conv, qi) {
    const x = conv.qs[qi];
    const audio = [];
    conv.lines.forEach(([role, text]) => audio.push({ text, role }, { pause: 350 }));
    const transcript = transcriptHtml('part3', conv, conv.id);
    const three = conv.lines.some(([r]) => r.length > 1);
    return {
      id: conv.id + '.' + qi, seenId: conv.id, section: 'part3', kind: 'choice',
      tag: `Part 3・${three ? '三人對話' : '簡短對話'}（第 ${qi + 1}/${conv.qs.length} 題）`,
      prompt: `🎧 聽對話後作答${renderGraphic(conv.graphic)}<div class="qtext"><b>${esc(x.q)}</b></div>`,
      ...optionsFor(x), audio, audioKey: conv.id, audioFile: conv.id,
      qText: esc(x.q), qRaw: x.q, note: `<div class="ex">💡 ${esc(x.e)}</div>`, transcript,
      script: `<details><summary>📜 對話逐字稿</summary>${transcript}</details>`,
      explain: `<div class="ex">💡 ${esc(x.e)}</div><details><summary>📜 對話逐字稿</summary>${transcript}</details>`,
    };
  }

  function p4Q(set, qi) {
    const x = set.qs[qi];
    const transcript = transcriptHtml('part4', set, set.id);
    return {
      id: set.id + '.' + qi, seenId: set.id, section: 'part4', kind: 'choice',
      tag: `Part 4・${TALK_LABEL[set.kind] || '獨白'}（第 ${qi + 1}/${set.qs.length} 題）`,
      prompt: `🎧 聽獨白後作答${renderGraphic(set.graphic)}<div class="qtext"><b>${esc(x.q)}</b></div>`,
      ...optionsFor(x), audio: [{ text: set.text, role: set.speaker }], audioKey: set.id, audioFile: set.id,
      qText: esc(x.q), qRaw: x.q, note: `<div class="ex">💡 ${esc(x.e)}</div>`, transcript,
      script: `<details><summary>📜 逐字稿</summary>${transcript}</details>`,
      explain: `<div class="ex">💡 ${esc(x.e)}</div><details><summary>📜 逐字稿</summary>${transcript}</details>`,
    };
  }

  function groupQ(set, build, label, redo = false) {
    const subs = set.qs.map((_, i) => build(set, i));
    const first = subs[0];
    return {
      kind: 'group', id: set.id, section: first.section, subs, redo, set,
      remake: () => groupQ(set, build, label, true),
      tag: first.tag.replace(/（第 .*$/, '') + (redo ? '・🔁 重寫（不計分）' : ''),
      prompt: `🎧 ${label}，回答以下 ${subs.length} 題${renderGraphic(set.graphic)}`,
      audio: first.audio, audioKey: first.audioKey, audioFile: first.audioFile, script: first.script, transcript: first.transcript,
    };
  }

  // ── 逐句精聽：Part 3 一句台詞一句；Part 4 依 data/trans 斷句 ──
  function sentencesOf(g) {
    const set = g.set, tr = TRANS[set.id];
    if (g.section === 'part3') return set.lines.map(([role, en], i) => ({ role, en, zh: tr ? tr[i] : '' }));
    const parts = tr || (set.text.match(/[^.!?]+[.!?]+(?=\s|$)/g) || [set.text]).map((x) => [x.trim(), '']);
    return parts.map(([en, zh]) => ({ role: set.speaker, en, zh }));
  }

  // ── 預讀：題目中的疑問詞自動標出，其他單字可以點一下自己標記 ──
  const KEYWORD = /^(what|where|who|whom|whose|why|when|how|which|according|look|graphic|imply|implies|mean|next|most|likely|probably|not)$/i;
  function markable(text) {
    return text.split(/([A-Za-z][A-Za-z'’-]*)/).map((part, i) => (i % 2
      ? `<span class="w${KEYWORD.test(part) ? ' kw' : ''}">${esc(part)}</span>` : esc(part))).join('');
  }

  // ── 開場猜情境 ──
  function gistQ(x) {
    const audio = [];
    x.lines.forEach(([role, text]) => audio.push({ text, role }, { pause: 350 }));
    const scene = SCENE_BY_ID[x.scene];
    return {
      id: x.id, section: 'gist', kind: 'choice', tag: `🎯 開場猜情境${x.ref ? '' : '・加練'}`,
      prompt: `🎧 只聽開場 ${x.lines.length} 句，判斷情境<div class="qtext"><b>${esc(x.q)}</b></div>`,
      ...shuffledOptions(x), audio, audioKey: x.id, audioFile: x.id,
      explain: `<div class="ex">💡 ${esc(x.e)}</div>
        <ul class="transcript">${x.lines.map(([r, t], k) => `<li><b>${ROLE_ICON[r] || '🗣️'}</b> ${esc(t)} ${sayBtn(t)}<div class="zh">${esc((x.zh || [])[k] || '')}</div></li>`).join('')}</ul>
        ${scene ? `<button class="link" data-scene="${scene.id}">📘 看「${esc(scene.name)}」情境攻略</button>` : ''}`,
    };
  }

  function p6Q(set, qi) {
    const x = set.qs[qi];
    const gap = (n) => (n === qi + 1 ? '<span class="gap cur">( ? )</span>' : `<span class="gap">(${n})</span>`);
    return {
      id: set.id + '.' + qi, seenId: set.id, section: 'part6', kind: 'choice',
      tag: `Part 6・短文填空（第 ${qi + 1}/4 格${x.type === 'insert' ? '・句子插入' : ''}）`,
      prompt: `<div class="passage-box">${renderPassage(set.passage, gap)}</div><div class="qtext"><b>空格 ( ? ) 該填入哪一個？</b></div>`,
      ...optionsFor(x),
      // 文章翻譯會透露同組其他題的答案，只在最後一題顯示
      explain: `<div class="ex">💡 ${esc(x.e)}</div>${qi === set.qs.length - 1 ? passageZh(set.id) : ''}`,
    };
  }

  function p7Q(set, qi) {
    const x = set.qs[qi];
    const n = set.passages.length;
    return {
      id: set.id + '.' + qi, seenId: set.id, section: 'part7', kind: 'choice',
      tag: `Part 7・${n === 1 ? '單篇' : n === 2 ? '雙篇' : '三篇'}閱讀（第 ${qi + 1}/${set.qs.length} 題）`,
      prompt: `<div class="passage-box">${set.passages.map((p) => renderPassage(p)).join('')}</div><div class="qtext"><b>${multiline(x.q)}</b></div>`,
      ...optionsFor(x),
      // 文章翻譯會透露同組其他題的答案，只在最後一題顯示
      explain: `<div class="ex">💡 ${esc(x.e)}</div>${qi === set.qs.length - 1 ? passageZh(set.id) : ''}`,
    };
  }

  // 聽寫：從單字例句和 Part 2 問句取材
  const DICT_POOL = [
    ...WORDS.map((w) => ({ id: 'dv:' + w.w, text: w.ex })),
    ...P2.map((x, i) => ({ id: 'dp:' + i, text: x.q })),
  ];
  function tokenize(s) {
    return s.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9'\s-]/g, ' ').split(/\s+/).filter(Boolean);
  }

  // ── Part 2 陷阱偵測：錯誤選項跟問句用了同一個字 / 開頭相同的字（相似音），或 Wh- 問句用 Yes/No 回答 ──
  const TRAP_STOP = new Set(('the and but for with are was were been its this that these those you your our they their his her '
    + 'have has had will would can could should not yes there here what when where who why how which from about any some all just '
    + 'than then into out over did does dont didnt isnt arent wasnt one two get got let lets sure please thanks thank '
    + 'also very much many more most need needs make made take took give gave come came going still yet already').split(' '));
  const trapWords = (s) => tokenize(s).map((w) => w.replace(/'.*$/, '').replace(/-/g, '')).filter((w) => w.length >= 3 && !TRAP_STOP.has(w));
  function trapOf(question, option) {
    const qw = trapWords(question), ow = trapWords(option);
    for (const a of qw) for (const b of ow) {
      if (a === b) return { kind: 'same', q: a, o: b };
      const n = Math.min(a.length, b.length, 5);
      if (n >= 4 && a.slice(0, n) === b.slice(0, n)) return { kind: 'sound', q: a, o: b };
    }
    if (/^(who|what|when|where|why|how|which)\b/i.test(question.trim()) && /^(yes|no)\b/i.test(option.trim())) return { kind: 'yesno' };
    return null;
  }
  const TRAP_NAME = { same: '同字陷阱', sound: '相似音陷阱', yesno: 'Wh- 問句答 Yes/No' };
  const trapLine = (t) => (t.kind === 'yesno' ? '問句是 Wh- 開頭，不能用 Yes / No 回答'
    : `問句的「<b>${esc(t.q)}</b>」↔ 選項的「<b>${esc(t.o)}</b>」`);
  function dictQ(item) {
    return {
      id: item.id, section: 'dict', kind: 'input', tag: '聽寫挑戰', placeholder: '聽到什麼就打什麼',
      prompt: '✍️ 聽句子，把整句英文打出來<div class="sub">標點和大小寫不計分，答對 85% 以上就過關</div>',
      audio: [{ text: item.text, role: pick(['M', 'W']) }], audioKey: item.id, audioFile: 't:' + item.text,
      explain: `<div class="ex">${esc(item.text)} ${sayBtn(item.text)}${zhDiv(item.text)}</div>`,
      check: (typed) => {
        const words = item.text.split(/\s+/);
        const exp = [], owner = [];
        words.forEach((wd, i) => tokenize(wd).forEach((t) => { exp.push(t); owner.push(i); }));
        const got = tokenize(typed);
        // LCS 對齊，標出漏掉或打錯的字
        const n = exp.length, m = got.length;
        const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
        for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = exp[i] === got[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
        const hit = new Array(n).fill(false);
        for (let i = 0, j = 0; i < n && j < m;) {
          if (exp[i] === got[j]) { hit[i] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
        }
        const wordOk = words.map(() => true);
        hit.forEach((h, k) => { if (!h) wordOk[owner[k]] = false; });
        const score = dp[0][0] / Math.max(n, m, 1);
        if (score === 1) S.dictPerfect++;
        const html = `<div>正確率 <b>${Math.round(score * 100)}%</b></div><div>${words.map((wd, i) => `<span class="${wordOk[i] ? 'w-ok' : 'w-ng'}">${esc(wd)}</span>`).join(' ')}</div>`;
        return { correct: score >= 0.85, html };
      },
    };
  }

  function questionFromId(id) {
    const k = id.indexOf(':');
    const p = id.slice(0, k), key = id.slice(k + 1);
    if (p === 'v') { const w = WORD_BY_ID[id]; return w && vocabQ(w, pick(['en2zh', 'zh2en', 'listen', 'blank']), false); }
    if (p === 'p5') return P5[+key] && p5Q(P5[+key]);
    if (p === 'p2') return P2[+key] && p2Q(P2[+key]);
    if (p === 'p1') return P1[+key] && p1Q(P1[+key]);
    if (p === 'g') return GIST[+key] && gistQ(GIST[+key]);
    const sets = { p3: [P3, p3Q], p4: [P4, p4Q], p6: [P6, p6Q], p7: [P7, p7Q] }[p];
    if (sets) { const [ci, qi] = key.split('.').map(Number); const set = sets[0][ci]; return set && set.qs[qi] && sets[1](set, qi); }
    if (p === 'dv' || p === 'dp') { const item = DICT_POOL.find((d) => d.id === id); return item && dictQ(item); }
    return null;
  }

  // 學習回報用：把題目 id 轉成一行文字（題目＋正解）
  function describeItem(id) {
    const k = id.indexOf(':'), p = id.slice(0, k), key = id.slice(k + 1);
    const cut = (t, n = 80) => { t = String(t).replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1) + '…' : t; };
    if (p === 'v') { const w = WORD_BY_ID[id]; return w ? { part: '單字', q: `${w.w} (${w.pos})`, a: w.zh } : null; }
    if (p === 'p5' && P5[+key]) { const x = P5[+key]; return { part: 'P5', q: cut(x.q), a: x.o[x.a] }; }
    if (p === 'p2' && P2[+key]) { const x = P2[+key]; return { part: 'P2', q: cut(x.q), a: x.o[x.a] }; }
    if (p === 'p1' && P1[+key]) { const x = P1[+key]; return { part: 'P1', q: cut(x.alt || 'photo'), a: x.o[x.a] }; }
    if (p === 'g' && GIST[+key]) { const x = GIST[+key]; return { part: '開場', q: cut(x.q || x.text || ''), a: x.o ? x.o[x.a] : '' }; }
    const sets = { p3: P3, p4: P4, p6: P6, p7: P7 }[p];
    if (sets) {
      const [ci, qi] = key.split('.').map(Number), x = sets[ci] && sets[ci].qs[qi];
      if (x) return { part: p.toUpperCase(), q: cut(x.q || `空格 ${qi + 1}（${x.type || ''}）`), a: cut(x.o[x.a], 60) };
    }
    if (p === 'dv' || p === 'dp') { const item = DICT_POOL.find((d) => d.id === id); return item && { part: '聽寫', q: cut(item.text), a: '' }; }
    return null;
  }

  function setQuestions(list, nSets, build) {
    const { items, isReview } = withReview(list, nSets, true);
    return items.flatMap((set) => set.qs.map((_, i) => tagReview(build(set, i), isReview(set))));
  }
  // 單題型（Part 1/2/5）
  function singles(list, n, build) {
    const { items, isReview } = withReview(list, n);
    return items.map((x) => tagReview(build(x), isReview(x)));
  }
  // 題組型（Part 3/4）
  function groups(list, n, build, label) {
    const { items, isReview } = withReview(list, n, true);
    return items.map((x) => tagReview(groupQ(x, build, label), isReview(x)));
  }

  // 到期的錯題（沒有 due 的舊資料當作已到期）。題組題的 id 是 p3:5.1 → 回傳整組 p3:5
  function dueMistakeIds(prefix, sets) {
    const t = today(), out = new Set();
    for (const [id, m] of Object.entries(S.mistakes)) if (id.startsWith(prefix) && (!m.due || m.due <= t)) out.add(sets ? id.split('.')[0] : id);
    return shuffle([...out]);
  }
  const dueMistakeCount = () => Object.values(S.mistakes).filter((m) => !m.due || m.due <= today()).length;
  // 每回合最多 30%（至少 1 題）放到期的錯題，標成「🔁 複習」；其餘照「少練過的優先」
  function withReview(list, n, sets = false) {
    const prefix = list.length ? list[0].id.split(':')[0] + ':' : '';
    const byId = Object.fromEntries(list.map((x) => [x.id, x]));
    const rev = dueMistakeIds(prefix, sets).map((id) => byId[id]).filter(Boolean).slice(0, Math.max(1, Math.round(n * 0.3)));
    const left = list.filter((x) => !rev.includes(x));
    const sec = 'part' + prefix[1];
    const rest = adaptiveOn() && PARTS7.includes(sec) ? pickAdaptive(left, n - rev.length, sec) : leastSeen(left, n - rev.length);
    return { items: shuffle([...rev, ...rest]), isReview: (x) => rev.includes(x) };
  }
  const tagReview = (q, yes) => { if (yes) q.isReview = true; if (adaptiveOn()) q.lvl = itemLevel(q.id); return q; };
  // Part 1/2/5：每答一題，就依最新實力重挑下一題（複習題不動）
  function adaptNext(list, build, sec) {
    return (s) => {
      if (!adaptiveOn() || s.i + 1 >= s.questions.length || s.questions[s.i + 1].isReview) return;
      const used = new Set(s.questions.map((q) => q.id));
      const [x] = pickAdaptive(list, 1, sec, used);
      if (x) s.questions[s.i + 1] = tagReview(build(x), false);
    };
  }

  // 優先出比較少練過的題目
  function leastSeen(list, n) {
    return list
      .map((x) => ({ x, s: (S.seen[x.id] || 0) + Math.random() * 0.9 }))
      .sort((a, b) => a.s - b.s)
      .slice(0, n)
      .map((o) => o.x);
  }

  // ───────────────────────── Boss / 怪物 ─────────────────────────
  const BOSSES = [
    { name: '截止日巨龍', en: 'Deadline Dragon', emoji: '🐉' },
    { name: '無限會議章魚', en: 'Meeting Octopus', emoji: '🐙' },
    { name: '發票幽靈', en: 'Invoice Ghost', emoji: '👻' },
    { name: '文法機器人', en: 'Grammar Bot', emoji: '🤖' },
    { name: '加班殭屍', en: 'Overtime Zombie', emoji: '🧟' },
    { name: '客訴外星人', en: 'Complaint Alien', emoji: '👽' },
  ];
  function bossFor(lv) { return { ...BOSSES[(lv - 1) % BOSSES.length], lv, hp: Math.min(150, 80 + lv * 10) }; }
  const MONSTERS = ['👾', '👹', '👺', '🦠', '🐛', '🦇', '🕷️', '🐍', '🦂', '🐸', '🦑', '🐊'];
  function monsterOf(id) { let h = 0; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; return MONSTERS[h % MONSTERS.length]; }
  const SECTION_NAMES = { gist: '開場猜情境', vocab: '單字', part1: 'Part 1', part2: 'Part 2', part3: 'Part 3', part4: 'Part 4', part5: 'Part 5', part6: 'Part 6', part7: 'Part 7', dict: '聽寫' };

  // ───────────────────────── 練習引擎 ─────────────────────────
  let session = null;
  let timerId = null;
  const PRAISE = ['答對了！', '太強了！', 'Nice!', '完美！', '就是這樣！', 'Excellent!'];

  // 電腦版左右分欄的題型（有照片、圖表或文章的）
  const SPLIT_SECTIONS = ['part1', 'part3', 'part4', 'part6', 'part7'];

  function startSession(cfg) {
    Speech.stop();
    closeModal();
    if (!cfg.questions.length) { toast('目前沒有題目可以練習'); return; }
    session = {
      ...cfg, i: 0, correct: 0, combo: 0, maxCombo: 0, xpGained: 0, results: [], killed: 0, started: Date.now(), usedMs: 0,
      lastAudioKey: null, answered: false, hint: false, bossHp: cfg.boss ? cfg.boss.hp : 0,
    };
    renderQuestion();
  }

  function renderQuestion() {
    const s = session, q = s.questions[s.i];
    s.answered = false; s.hint = false; s.qStart = Date.now();
    const exam = s.exam && q.kind === 'group';   // 考試模式：只播一次、不能重播、聽完限時作答
    const monster = s.mode === 'monster' ? S.mistakes[q.id] : null;
    app().innerHTML = `
      <div class="sbar">
        <button class="icon-btn" id="quit" title="離開">✕</button>
        <div class="progress"><div style="width:${(s.i / s.questions.length) * 100}%"></div></div>
        ${s.pace ? '<div class="pace-clock" id="paceClock"></div>' : ''}
        <div class="combo ${s.combo >= 3 ? 'hot' : ''}">${s.combo >= 2 ? '🔥×' + s.combo : ''}</div>
      </div>
      ${s.banner && s.i === 0 ? `<div class="coach-banner">${s.banner}</div>` : ''}
      ${s.boss ? `
        <div class="boss" style="position:relative">
          <div class="boss-emoji" id="bossEmoji">${s.boss.emoji}</div>
          <div class="boss-info">
            <div class="boss-name">${s.boss.name}<small>Lv.${s.boss.lv}</small></div>
            <div class="hpbar"><div id="bossHp" style="width:${(Math.max(0, s.bossHp) / s.boss.hp) * 100}%"></div></div>
          </div>
          <div class="hearts" id="hearts">${'❤️'.repeat(s.hearts)}${'🖤'.repeat(s.maxHearts - s.hearts)}</div>
        </div>` : ''}
      ${monster ? `
        <div class="monster-hd">
          <div class="monster-emoji" id="monsterEmoji">${monsterOf(q.id)}</div>
          <div class="boss-info">
            <div class="boss-name">錯題怪物<small>${SECTION_NAMES[q.section]}</small></div>
            <div class="hint" style="text-align:left;margin:0">答對 ${monster.hp} 次就能打倒牠</div>
          </div>
          <div class="hearts" id="monsterHp">${'💚'.repeat(monster.hp)}</div>
        </div>` : ''}
      ${s.timer || exam || (s.pace && s.paceBar) ? '<div class="timer"><div id="timerbar"></div></div>' : ''}
      <div class="qcard${SPLIT_SECTIONS.includes(q.section) ? ' split' : ''}${q.kind === 'group' ? ' group' : ''}"><div class="q-left">
        <div class="qtag">${q.tag}${q.isNew ? '<span class="new">NEW</span>' : ''}${q.isReview ? '<span class="new review" title="以前答錯過，到期複習">🔁 複習</span>' : ''}${q.lvl ? `<span class="lvchip lv${q.lvl}" title="自動調整難度（依你目前的實力挑題）">${['', '簡單', '中等', '困難'][q.lvl]}</span>` : ''}</div>
        <div class="qprompt">${q.prompt}<div id="hintText"></div></div>
        ${exam ? `<div class="audio-row"><span class="exam-chip" id="examState">📖 預讀題目中</span><span class="hint" style="margin:0">考試模式：只播一次・聽完每題 ${s.answerSec} 秒作答・時間到自動送出</span></div>` : ''}
        ${q.audio && !exam ? `<div class="audio-row">
            <button class="btn-audio" id="play">🔊 播放</button>
            <button class="btn-pause" id="pauseBtn" disabled title="暫停 / 繼續（快捷鍵 P）">⏸ 暫停</button>
            <div class="speed" title="語速">${RATES.map((r) => `<button data-rate="${r}" class="${S.settings.rate === r ? 'on' : ''}">×${r}</button>`).join('')}</div>
            ${q.hintable ? '<button class="btn-ghost" id="hint">👀 看文字（XP 減半）</button>' : ''}
            ${q.kind === 'group' ? '<button class="btn-ghost" id="showLines">🔍 逐句精聽</button><button class="btn-ghost" id="showScript">📜 逐字稿</button>' : ''}
          </div>` : ''}
        ${q.kind === 'group' && !q.redo && previewSec(s) > 0 ? `<div class="preview-bar" id="previewBar">
            <div>📖 <b>預讀題目</b>：<b id="pvSec">${previewSec(s)}</b> 秒後開始播放<span class="pv-tip">。先看三題在問什麼，點單字可以畫重點。</span></div>
            <div class="pvtrack"><i id="pvFill"></i></div>
            <button class="btn-secondary" id="pvSkip">讀好了，開始播放 ▶</button>
          </div>` : ''}
        ${q.kind === 'group' ? `<div class="script-box hidden" id="linesBox">
            <div class="script-head"><b>🔍 逐句精聽</b><small>一次播一句，聽不懂再點 👁 看原文與翻譯</small></div>
            <div class="line-ctrl"><button class="btn-audio" id="lineNext">▶ 播下一句</button><button class="btn-ghost" id="lineAgain">🔁 重聽這句</button><button class="btn-ghost" id="lineReveal">👁 全部顯示</button></div>
            <ol class="lines">${sentencesOf(q).map((x, i) => `
              <li class="line" data-line="${i}">
                <button class="line-play" data-line-play="${i}" title="播放這句">▶</button>
                <div class="line-body"><span class="line-hidden">第 ${i + 1} 句${x.role ? `（${ROLE_ICON[x.role] || ''}）` : ''}</span>
                  <div class="line-text hidden">${ROLE_ICON[x.role] && q.section === 'part3' ? `<b>${ROLE_ICON[x.role]}</b> ` : ''}${glossify(x.en, GLOSS[q.id], new Set())}${x.zh ? `<div class="zh">${esc(x.zh)}</div>` : ''}</div></div>
                <button class="line-eye" data-line-eye="${i}" title="顯示原文">👁</button>
              </li>`).join('')}</ol>
          </div>` : ''}
        ${q.kind === 'group' ? `<div class="script-box hidden" id="scriptBox">
            <div class="script-head"><b>📜 英文逐字稿</b><button class="btn-ghost" id="toggleZh">隱藏中文註解</button></div>
            ${q.transcript}</div>` : ''}
        </div><div class="q-right">
        <div class="answers">${renderAnswers(q)}</div>
        <div class="feedback" id="feedback"></div>
      </div></div>`;

    // 分欄時題目句子放右邊、緊貼選項（文章 / 照片 / 圖表留在左邊）
    const qt = document.querySelector('.qcard.split .qprompt > .qtext');
    if (qt) document.querySelector('.q-right').prepend(qt);
    // 題組（Part 3/4 一次三題）：圖表移到播放控制的右邊，三題在下面並排（電腦版）
    const gr = document.querySelector('.qcard.group .qprompt > .graphic');
    if (gr) { const box = Object.assign(document.createElement('div'), { className: 'q-graphic' }); box.append(gr); document.querySelector('.q-left').append(box); }
    $('#quit').onclick = goHome;
    if (q.audio && exam) {
      if (q.audioKey !== s.lastAudioKey) {
        s.lastAudioKey = q.audioKey;
        if ($('#previewBar')) startPreview(q);
        else setTimeout(() => session === s && playExam(q), 300);
      }
    } else if (q.audio) {
      $('#play').onclick = () => Speech.play(q.audio, q.audioFile);
      $('#pauseBtn').onclick = () => Speech.toggle();
      document.querySelectorAll('[data-rate]').forEach((b) => {
        b.onclick = () => {
          S.settings.rate = +b.dataset.rate;
          save();
          Speech.applyRate();
          document.querySelectorAll('[data-rate]').forEach((x) => x.classList.toggle('on', x === b));
        };
      });
      if (q.audioKey !== s.lastAudioKey) {
        s.lastAudioKey = q.audioKey;
        if ($('#previewBar')) startPreview(q);
        else setTimeout(() => session === s && Speech.play(q.audio, q.audioFile).then((ok) => {
          if (ok && q.followAudio && session === s && s.questions[s.i] === q) Speech.play(...q.followAudio);
        }), 300);
      }
    }
    if (q.hintable) $('#hint').onclick = () => showHint(q);
    if (q.kind === 'group') {
      s.sel = {};
      const ans = document.querySelector('.qcard.group .answers');
      ans.after($('#submitGroup'));
      // 手機：三題的題目句子一直列在上面（預讀時一眼看完），點哪題下面就換成那題的選項
      const stem = (sub) => { const d = document.createElement('div'); d.innerHTML = sub.qRaw ? esc(sub.qRaw) : sub.qText; return esc(d.textContent); };
      ans.insertAdjacentHTML('beforebegin', `<div class="gtabs">${q.subs.map((sub, j) => `<button data-tab="${j}" class="${j ? '' : 'on'}"><span class="gt-n">${j + 1}</span><span class="gt-q">${stem(sub)}</span></button>`).join('')}</div>`);
      const cards = [...ans.querySelectorAll('.gq')];
      const goCard = (j) => ans.scrollTo({ left: cards[j].offsetLeft - ans.offsetLeft, behavior: 'smooth' });
      document.querySelectorAll('.gtabs [data-tab]').forEach((t) => { t.onclick = () => goCard(+t.dataset.tab); });
      ans.addEventListener('scroll', () => {
        const j = Math.round(ans.scrollLeft / Math.max(1, ans.clientWidth));
        document.querySelectorAll('.gtabs [data-tab]').forEach((t) => t.classList.toggle('on', +t.dataset.tab === j));
      }, { passive: true });
      const swipe = () => getComputedStyle(ans).overflowX === 'auto';   // 只有手機版是左右滑
      document.querySelectorAll('.opt').forEach((b) => {
        b.onclick = () => {
          if (s.answered) return;
          const j = +b.dataset.sub;
          s.sel[j] = +b.dataset.i;
          document.querySelectorAll(`.opt[data-sub="${j}"]`).forEach((x) => x.classList.toggle('sel', x === b));
          document.querySelector(`.gtabs [data-tab="${j}"]`).classList.add('picked');
          $('#submitGroup').disabled = Object.keys(s.sel).length < q.subs.length;
          const next = q.subs.findIndex((_, k) => k > j && s.sel[k] == null);
          if (swipe() && next > 0) setTimeout(() => goCard(next), 250);
        };
      });
      $('#submitGroup').onclick = answerGroup;
      if (!exam) $('#showScript').onclick = () => {
        const box = $('#scriptBox');
        const open = box.classList.toggle('hidden') === false;
        $('#showScript').textContent = open ? '📜 收起逐字稿' : '📜 逐字稿';
        // 作答前偷看逐字稿，這組 XP 減半（跟 Part 2 看文字一樣）
        if (open && !s.answered && !s.hint) { s.hint = true; toast('📜 作答前看逐字稿，這組 XP 減半'); }
      };
      if (!exam) bindLines(q);
      document.querySelectorAll('.gq .w').forEach((w) => { w.onclick = () => w.classList.toggle('mk'); });
      $('#toggleZh').onclick = () => {
        const off = $('#scriptBox').classList.toggle('nozh');
        $('#toggleZh').textContent = off ? '顯示中文註解' : '隱藏中文註解';
      };
    } else if (q.kind === 'learn') {
      $('#learnNext').onclick = () => { Speech.stop(); markLearned(q.word); s.i++; renderQuestion(); window.scrollTo(0, 0); };
      setTimeout(() => $('#learnNext') && $('#learnNext').focus({ preventScroll: true }), 50);
    } else if (q.kind === 'choice') {
      document.querySelectorAll('.opt').forEach((b) => { b.onclick = () => answer(+b.dataset.i); });
      // 最短思考時間：前幾秒選項鎖住，避免沒看清楚就選
      if (s.minSec) {
        s.locked = true;
        const opts = document.querySelectorAll('.opt'), tip = document.createElement('div');
        tip.className = 'lock-tip'; document.querySelector('.answers').before(tip);
        opts.forEach((b) => b.classList.add('locked'));
        const t0 = Date.now(), tick = () => {
          if (session !== s || s.questions[s.i] !== q) return;
          const left = Math.ceil((s.minSec * 1000 - (Date.now() - t0)) / 1000);
          if (left > 0) { tip.textContent = `🔒 先判斷題型（詞性／時態／介系詞／單字）… ${left}`; setTimeout(tick, 200); return; }
          s.locked = false; tip.remove(); opts.forEach((b) => b.classList.remove('locked'));
        };
        tick();
      }
    } else {
      const inp = $('#inp');
      $('#inform').onsubmit = (e) => { e.preventDefault(); answer(null, inp.value); };
      setTimeout(() => inp.focus(), 50);
    }
    if (s.timer) startTimer(s.timer + (q.audio ? 15 : 0));
    if (s.pace) startPace();
  }

  // 考試模式的播放：播完才開始作答倒數，時間到自動送出（沒選的算錯）
  function playExam(q) {
    const s = session;
    const st = $('#examState'); if (st) st.textContent = '🔊 播放中（只播一次）';
    Speech.play(q.audio, q.audioFile).then((ok) => {
      if (!ok || session !== s || s.questions[s.i] !== q || s.answered) return;
      const st2 = $('#examState'); if (st2) st2.textContent = '✍️ 作答時間';
      startTimer(s.answerSec * q.subs.length, () => { toast('⏰ 時間到，自動送出'); answerGroup(); });
    });
  }

  // 配速：右上角顯示「已用時間 / 目標時間」（只算作答時間，看詳解不算）；Part 5 另有每題倒數條
  let paceId = null;
  const mmss = (ms) => { const t = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(t / 60)}:${pad(t % 60)}`; };
  function startPace() {
    const s = session;
    clearInterval(paceId);
    let warned = false;
    const tickPace = () => {
      if (session !== s || s.answered) { clearInterval(paceId); return; }
      const now = Date.now() - s.qStart, used = s.usedMs + now, budget = (s.i + 1) * s.pace * 1000;
      const c = $('#paceClock');
      if (c) { c.textContent = `⏱ ${mmss(used)} / 目標 ${mmss(budget)}`; c.classList.toggle('over', used > budget); }
      if (s.paceBar) {
        const bar = $('#timerbar'), pct = Math.max(0, 1 - now / (s.pace * 1000));
        if (bar) { bar.style.width = (pct ? pct * 100 : 100) + '%'; bar.classList.toggle('danger', pct < 0.25); bar.classList.toggle('over', !pct); }
        if (!pct && !warned) { warned = true; toast(`⏰ 超過 ${s.pace} 秒了，先猜一個！`); }
      }
    };
    tickPace();
    paceId = setInterval(tickPace, 250);
  }

  function renderAnswers(q) {
    if (q.kind === 'group') {
      return q.subs.map((sub, j) => `
        <div class="gq">
          <div class="qtext"><b>${j + 1}. ${sub.qRaw ? markable(sub.qRaw) : sub.qText}</b></div>
          ${sub.options.map((o, i) => `
            <button class="opt" data-sub="${j}" data-i="${i}"><span class="letter">${LETTERS[i]}</span><span class="otext">${esc(o)}</span></button>`).join('')}
          <div class="gfb" id="gfb${j}"></div>
        </div>`).join('') + '<button class="btn-primary" id="submitGroup" disabled>送出答案</button>';
    }
    if (q.kind === 'learn') return '<button class="btn-primary" id="learnNext">記住了，下一個 →</button>';
    if (q.kind === 'input') {
      return `<form class="inform" id="inform"><input id="inp" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${esc(q.placeholder)}"><button>送出</button></form>`;
    }
    return q.options.map((o, i) => `
      <button class="opt" data-i="${i}"><span class="letter">${LETTERS[i]}</span><span class="otext">${q.hideText ? '' : esc(o)}</span></button>`).join('')
      + (q.idk ? '<button class="opt idk" data-i="-2"><span class="letter">?</span><span>不知道（不要用猜的）</span></button>' : '');
  }

  function showHint(q) {
    if (session.answered || session.hint) return;
    session.hint = true;
    $('#hintText').innerHTML = `<div class="sub" style="margin-top:8px">${q.hintHtml}</div>`;
    document.querySelectorAll('.opt .otext').forEach((el, i) => { el.textContent = q.options[i]; });
    $('#hint').remove();
  }

  function startTimer(sec, onEnd) {
    stopTimer();
    const end = Date.now() + sec * 1000;
    timerId = setInterval(() => {
      const bar = $('#timerbar');
      const left = end - Date.now();
      const pct = Math.max(0, left / (sec * 1000));
      if (bar) { bar.style.width = pct * 100 + '%'; bar.classList.toggle('danger', pct < 0.25); }
      if (left <= 0) {
        stopTimer();
        if (onEnd) { onEnd(); return; }
        toast('⏰ 時間到！');
        const inp = $('#inp');
        answer(-1, inp ? inp.value : '');
      }
    }, 100);
  }
  function stopTimer() { clearInterval(timerId); timerId = null; clearInterval(paceId); paceId = null; }

  function answer(choice, typed) {
    const s = session;
    if (!s || s.answered || (s.locked && choice !== -1)) return;
    const q = s.questions[s.i];
    s.answered = true;
    stopTimer();

    const ms = Date.now() - s.qStart;
    s.usedMs += ms;
    let correct, detail = '', trap = null;
    if (q.kind === 'choice') {
      correct = choice === q.answer;
      if (q.traps && q.traps.some(Boolean)) {
        trap = !correct && choice >= 0 ? q.traps[choice] : null;
        S.traps.seen++;
        if (trap) { S.traps.fell++; S.traps[trap.kind]++; detail = `<div class="trap-box">🪤 <b>你掉進「${TRAP_NAME[trap.kind]}」</b>：${trapLine(trap)}。聽到跟問句一樣或很像的字，先懷疑它。</div>`; }
      }
      document.querySelectorAll('.opt').forEach((b, i) => {
        b.disabled = true;
        if (b.classList.contains('idk')) { if (choice === -2) b.classList.add('wrong'); return; }
        if (q.hideText) b.querySelector('.otext').textContent = q.options[i];
        if (i === q.answer) b.classList.add('correct');
        else if (i === choice) b.classList.add('wrong');
      });
    } else {
      const r = q.check(typed || '');
      correct = r.correct; detail = r.html;
      $('#inp').disabled = true;
      $('#inform button').disabled = true;
    }

    q.chosenText = q.kind === 'choice' && choice >= 0 ? q.options[choice] : null;
    const gained = record(q, correct);
    const last = s.results[s.results.length - 1];
    if (last) { last.chosen = q.kind === 'choice' && choice >= 0 ? q.options[choice] : null; last.ms = ms; last.t = Date.now() - s.started - (s.pausedMs || 0); if (trap) last.trap = trap.kind; }
    if (s.onAnswer) s.onAnswer(s);
    if (s.adapt) s.adapt(s);
    const qc = document.querySelector('.qcard'); if (qc) qc.classList.add('answered');
    Sfx.play(correct ? 'ok' : 'ng');
    if (s.boss) bossEffect(correct);
    if (s.mode === 'monster' && correct && !S.mistakes[q.id]) {
      const m = $('#monsterEmoji'); if (m) m.classList.add('dead');
      const hp = $('#monsterHp'); if (hp) hp.textContent = '';
    } else if (s.mode === 'monster' && S.mistakes[q.id]) {
      const hp = $('#monsterHp'); if (hp) hp.textContent = '💚'.repeat(S.mistakes[q.id].hp);
      if (correct) { const m = $('#monsterEmoji'); m && m.classList.add('hit'); }
    }

    const ended = s.i + 1 >= s.questions.length || (s.boss && (s.bossHp <= 0 || s.hearts <= 0));
    const comboNote = correct && s.combo >= 3 ? ` <small>🔥 ${s.combo} 連擊加成</small>` : '';
    $('#feedback').innerHTML = `
      <div class="fb ${correct ? 'ok' : 'ng'}">
        <div class="fb-title"><span>${correct ? '✅ ' + pick(PRAISE) : choice === -1 ? '⏰ 時間到' : choice === -2 ? '❓ 沒關係，看一下再記住' : '❌ 差一點！'}${comboNote}</span>${gained ? `<span class="xp">+${gained} XP</span>` : ''}</div>
        ${detail}${q.explain}
      </div>
      <button class="btn-primary" id="next">${ended ? '看結果 🏁' : '下一題 →'}</button>`;
    const next = $('#next');
    next.onclick = () => { Speech.stop(); if (ended) finish(); else { s.i++; renderQuestion(); } };
    next.focus({ preventScroll: true });
    next.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    // 單字：看答案時再唸一次單字和例句，把聲音和拼字連起來
    if (q.word) {
      const w = q.word;
      Speech.play([{ text: w.w, role: 'W' }], 't:' + w.w).then((ok) => { if (ok && session === s && s.questions[s.i] === q) Speech.play([{ text: w.ex, role: 'W' }], 't:' + w.ex); });
    }
    // 更新連擊顯示
    const comboEl = document.querySelector('.combo');
    comboEl.className = 'combo' + (s.combo >= 3 ? ' hot' : '');
    comboEl.textContent = s.combo >= 2 ? '🔥×' + s.combo : '';
  }

  let previewTimer = null;
  // 預讀秒數：依設定；考試模式（耐力訓練）至少 15 秒
  const previewSec = (s) => (s && s.exam ? Math.max(15, S.settings.preview) : S.settings.preview);
  function startPreview(q) {
    const s = session, total = previewSec(s);
    const end = Date.now() + total * 1000;
    const go = () => {
      clearInterval(previewTimer);
      const bar = $('#previewBar');
      if (bar) bar.remove();
      if (session === s && s.questions[s.i] === q && !s.answered) { if (s.exam) playExam(q); else Speech.play(q.audio, q.audioFile); }
    };
    clearInterval(previewTimer);
    previewTimer = setInterval(() => {
      if (session !== s || s.questions[s.i] !== q || !$('#previewBar')) { clearInterval(previewTimer); return; }
      const left = end - Date.now();
      $('#pvSec').textContent = Math.max(0, Math.ceil(left / 1000));
      $('#pvFill').style.width = Math.min(100, (1 - left / (total * 1000)) * 100) + '%';
      if (left <= 0) go();
    }, 100);
    $('#pvSkip').onclick = go;
    // 按播放鍵也等於跳過預讀
    if ($('#play')) $('#play').addEventListener('click', () => { clearInterval(previewTimer); const bar = $('#previewBar'); if (bar) bar.remove(); });
  }

  function bindLines(q) {
    const s = session;
    const lines = sentencesOf(q);
    let cur = -1;
    const box = $('#linesBox');
    const play = (i) => {
      if (i < 0 || i >= lines.length) return;
      cur = i;
      document.querySelectorAll('.line').forEach((li) => li.classList.toggle('cur', +li.dataset.line === i));
      document.querySelector(`.line[data-line="${i}"]`).classList.add('heard');
      const { en, role } = lines[i];
      Speech.play([{ text: en, role }], 't:' + en);
      $('#lineNext').textContent = i + 1 < lines.length ? '▶ 播下一句' : '✅ 已到最後一句';
    };
    const reveal = (i) => {
      const li = document.querySelector(`.line[data-line="${i}"]`);
      li.querySelector('.line-text').classList.remove('hidden');
      li.querySelector('.line-hidden').classList.add('hidden');
      // 作答前看原文，XP 減半（只聽不看不扣）
      if (!s.answered && !s.hint) { s.hint = true; toast('👁 作答前看原文，這組 XP 減半'); }
    };
    $('#showLines').onclick = () => {
      const open = box.classList.toggle('hidden') === false;
      $('#showLines').textContent = open ? '🔍 收起逐句' : '🔍 逐句精聽';
      if (open) {
        clearInterval(previewTimer);
        const bar = $('#previewBar'); if (bar) bar.remove();
        Speech.stop();
      }
    };
    $('#lineNext').onclick = () => play(cur + 1);
    $('#lineAgain').onclick = () => play(Math.max(0, cur));
    $('#lineReveal').onclick = () => lines.forEach((_, i) => reveal(i));
    document.querySelectorAll('[data-line-play]').forEach((b) => { b.onclick = () => play(+b.dataset.linePlay); });
    document.querySelectorAll('[data-line-eye]').forEach((b) => { b.onclick = () => reveal(+b.dataset.lineEye); });
  }

  function answerGroup() {
    const s = session;
    if (!s || s.answered) return;
    const g = s.questions[s.i];
    s.answered = true;
    stopTimer();
    clearInterval(previewTimer); const pv = $('#previewBar'); if (pv) pv.remove();   // 預讀中就送出：不要再自動播放
    const ms = Date.now() - s.qStart;
    s.usedMs += ms;
    const card = document.querySelector('.qcard'); if (card) card.classList.add('answered');
    let right = 0, gained = 0;
    g.subs.forEach((sub, j) => {
      const choice = s.sel[j];
      const ok = choice === sub.answer;
      sub.chosenText = choice != null ? sub.options[choice] : null;
      document.querySelectorAll(`.opt[data-sub="${j}"]`).forEach((b, i) => {
        b.disabled = true;
        b.classList.remove('sel');
        if (i === sub.answer) b.classList.add('correct');
        else if (i === choice) b.classList.add('wrong');
      });
      $('#gfb' + j).innerHTML = `<div class="fb ${ok ? 'ok' : 'ng'}"><b>${ok ? '✅ 答對' : '❌ 答錯'}</b>${sub.note}</div>`;
      const tab = document.querySelector(`.gtabs [data-tab="${j}"]`);
      if (tab) { tab.classList.add(ok ? 'ok' : 'ng'); tab.querySelector('.gt-n').textContent = ok ? '✅' : '❌'; }
      // 重寫只是練習：不給 XP、不動統計和錯題怪物
      if (!g.redo) {
        gained += record(sub, ok);
        const last = s.results[s.results.length - 1];
        last.chosen = choice != null ? sub.options[choice] : null; last.ms = Math.round(ms / g.subs.length); last.gi = s.i; last.t = Date.now() - s.started - (s.pausedMs || 0);
      }
      if (ok) right++;
    });
    if (s.exam && !g.redo && S.settings.examFeedback === false) {
      // 考試模式（設定關掉「每組立即看詳解」）：不看詳解，直接下一組，結束後再一起檢討
      Speech.stop();
      const ended = s.i + 1 >= s.questions.length;
      setTimeout(() => { if (session !== s) return; if (ended) finish(); else { s.i++; renderQuestion(); window.scrollTo(0, 0); } }, 700);
      toast(`第 ${s.i + 1} 組送出・下一組`);
      return;
    }
    Sfx.play(right === g.subs.length ? 'ok' : 'ng');
    $('#submitGroup').remove();
    const ended = s.i + 1 >= s.questions.length;
    $('#feedback').innerHTML = `
      <div class="fb ${right === g.subs.length ? 'ok' : 'ng'}">
        <div class="fb-title"><span>${right === g.subs.length ? '✅ ' + pick(PRAISE) : right ? '💪 繼續加油' : '❌ 再聽一次看看'}　答對 ${right}/${g.subs.length}${g.redo ? '（重寫）' : ''}</span>${gained ? `<span class="xp">+${gained} XP</span>` : ''}</div>
        ${!$('#scriptBox') || $('#scriptBox').classList.contains('hidden') ? g.script : ''}
        ${s.exam ? '<button class="btn-audio" id="fbReplay">🔊 重聽這組</button>' : ''}
      </div>
      <div class="two-btn">
        <button class="btn-secondary" id="redo">🔁 重寫這組</button>
        <button class="btn-primary" id="next">${ended ? '看結果 🏁' : '下一組 →'}</button>
      </div>`;
    // 考試模式看詳解的時間不算進專注力曲線
    if (s.exam) s.pauseFrom = Date.now();
    const resume = () => { if (s.pauseFrom) { s.pausedMs = (s.pausedMs || 0) + Date.now() - s.pauseFrom; s.pauseFrom = null; } };
    $('#redo').onclick = () => {
      Speech.stop(); resume();
      s.questions[s.i] = g.remake();
      s.lastAudioKey = null; // 讓錄音從頭自動播放
      renderQuestion();
      window.scrollTo(0, 0);
    };
    if ($('#fbReplay')) $('#fbReplay').onclick = () => Speech.play(g.audio, g.audioFile);
    const next = $('#next');
    next.onclick = () => { Speech.stop(); resume(); if (ended) finish(); else { s.i++; renderQuestion(); window.scrollTo(0, 0); } };
    next.focus({ preventScroll: true });
    const comboEl = document.querySelector('.combo');
    comboEl.className = 'combo' + (s.combo >= 3 ? ' hot' : '');
    comboEl.textContent = s.combo >= 2 ? '🔥×' + s.combo : '';
  }

  function record(q, correct) {
    const s = session;
    rollDaily();
    const before = levelInfo(S.xp).level;
    const st = S.stats[q.section]; st.t++; if (correct) st.c++;
    const day = dayLog(); day.n++; if (correct) day.c++;
    const ds = (day.sec[q.section] = day.sec[q.section] || { c: 0, t: 0 }); ds.t++; if (correct) ds.c++;
    updateSkill(q, correct);
    const bucket = LISTENING_SECTIONS.includes(q.section) ? 'listening' : READING_SECTIONS.includes(q.section) ? 'reading' : null;
    if (bucket) {
      S.recent[bucket].push(correct ? 1 : 0);
      if (S.recent[bucket].length > 80) S.recent[bucket].shift();
    }
    const seenId = q.seenId || q.id;
    S.seen[seenId] = (S.seen[seenId] || 0) + 1;

    S.daily.count++; if (correct) S.daily.correct++;
    if (S.daily.count >= S.settings.dailyGoal && S.lastGoalDate !== today()) {
      S.streak = S.lastGoalDate === addDays(today(), -1) ? S.streak + 1 : 1;
      S.lastGoalDate = today();
      toast(`🎉 今日目標達成！連續 ${S.streak} 天`, 'gold');
    }

    let xp = 0;
    if (correct) {
      s.correct++; s.combo++;
      s.maxCombo = Math.max(s.maxCombo, s.combo);
      S.maxCombo = Math.max(S.maxCombo, s.combo);
      xp = 10 + (s.combo >= 3 ? 5 : 0);
      if (s.hint) xp = Math.ceil(xp / 2);
    } else {
      s.combo = 0;
    }

    // 錯題間隔複習：答錯 → 隔天再出現；複習答對一次 → 3 天後再考；再答對 → 打倒怪物（學會了）
    // 一般練習和錯題怪物模式都算數
    const m = S.mistakes[q.id];
    if (correct && m) {
      m.hp--;
      if (m.hp <= 0) {
        delete S.mistakes[q.id]; S.monstersDefeated++; s.killed++; xp += 20;
        if (s.mode !== 'monster') toast('👾 打倒一隻錯題怪物！+20 XP');
      } else m.due = addDays(today(), 3);
    } else if (!correct && q.section !== 'vocab') {   // 單字答錯交給單字複習（SRS），不重複變成錯題怪物
      S.mistakes[q.id] = { hp: 2, due: addDays(today(), 1) };
    }

    if (q.after) q.after(correct);
    if (!correct && q.section !== 'vocab' && q.section !== 'part1' && q.section !== 'part2') {
      const r = rawItem(q.id);
      if (r) queueWords(r.part, r.x, q.chosenText);
    }
    S.xp += xp; s.xpGained += xp;
    s.results.push({ q, correct });
    checkBadges();
    save();
    if (levelInfo(S.xp).level > before) setTimeout(() => showLevelUp(levelInfo(S.xp).level), 500);
    return xp;
  }

  function bossEffect(correct) {
    const s = session;
    const box = document.querySelector('.boss');
    if (correct) {
      const dmg = s.combo >= 3 ? 15 : 10;
      s.bossHp -= dmg;
      $('#bossHp').style.width = (Math.max(0, s.bossHp) / s.boss.hp) * 100 + '%';
      const e = $('#bossEmoji');
      e.classList.remove('hit'); void e.offsetWidth; e.classList.add(s.bossHp <= 0 ? 'dead' : 'hit');
      const d = document.createElement('div');
      d.className = 'dmg'; d.textContent = (dmg > 10 ? '💥 CRIT -' : '-') + dmg;
      d.style.left = '50px'; d.style.top = '0';
      box.appendChild(d); setTimeout(() => d.remove(), 900);
      Sfx.play('hit');
    } else {
      s.hearts--;
      $('#hearts').textContent = '❤️'.repeat(Math.max(0, s.hearts)) + '🖤'.repeat(s.maxHearts - Math.max(0, s.hearts));
      box.classList.remove('hit'); void box.offsetWidth; box.classList.add('hit');
    }
  }

  // ── 專注力曲線：每 5 分鐘一段的正確率；「掉分點」＝第一段比前 10 分鐘平均低 20 個百分點以上（至少 3 題）──
  const ATT_MIN = 5;
  function curveOf(items) {   // items: [{ t: 經過毫秒, ok: true/false }]
    const out = [];
    for (const it of items) { const k = Math.floor(it.t / (ATT_MIN * 60000)); out[k] = out[k] || [0, 0]; out[k][1]++; if (it.ok) out[k][0]++; }
    for (let i = 0; i < out.length; i++) out[i] = out[i] || [0, 0];
    // 最後一段題數太少（不到 3 題）就併進前一段，避免 1 題就顯示 0% 或 100%
    if (out.length > 1 && out[out.length - 1][1] < 3) { const l = out.pop(); out[out.length - 1] = [out[out.length - 1][0] + l[0], out[out.length - 1][1] + l[1]]; }
    return out;
  }
  function dropAt(curve) {
    // 基準：短回合（≤3 段）用第 1 段，長回合用前 2 段
    const base = curve.slice(0, curve.length <= 3 ? 1 : 2).reduce((a, x) => [a[0] + x[0], a[1] + x[1]], [0, 0]);
    if (base[1] < 4) return null;
    const b = base[0] / base[1];
    for (let i = curve.length <= 3 ? 1 : 2; i < curve.length; i++) if (curve[i][1] >= 3 && curve[i][0] / curve[i][1] <= b - 0.2) return i * ATT_MIN;
    return null;
  }
  function curveHtml(curve, title = '🧠 專注力曲線（每 5 分鐘）') {
    if (!curve || curve.length < 2) return '';
    const drop = dropAt(curve);
    return `<div class="att"><div class="att-hd"><b>${title}</b><small>${drop != null ? `約第 <b>${drop}</b> 分鐘開始掉分` : '沒有明顯掉分 👍'}</small></div>
      <div class="att-bars">${curve.map(([c, t], i) => {
        const pct = t ? Math.round((c / t) * 100) : 0;
        return `<div class="att-col${drop != null && i * ATT_MIN >= drop ? ' low' : ''}" title="${i * ATT_MIN}–${(i + 1) * ATT_MIN} 分：${c}/${t}"><span>${t ? pct + '%' : '—'}</span><i style="height:${t ? Math.max(4, pct) : 0}%"></i><small>${i * ATT_MIN}′</small></div>`;
      }).join('')}</div></div>`;
  }
  const curveText = (curve) => curve.map(([c, t], i) => `${i * ATT_MIN}-${(i + 1) * ATT_MIN}分 ${t ? Math.round((c / t) * 100) + '%' : '—'}(${c}/${t})`).join('｜');

  // ── 每回合紀錄（學習回報用）──
  function logSession(s) {
    if (!s || s.logged || !s.results.length || s.boss) return;
    s.logged = true;
    const res = s.results, d = new Date();
    const e = { ts: Date.now(), d: today(), at: `${pad(d.getHours())}:${pad(d.getMinutes())}`, mode: s.modeKey,
      n: res.length, c: res.filter((r) => r.correct).length, sec: Math.round(s.usedMs / 1000) };
    const ms = res.map((r) => r.ms).filter(Boolean);
    if (ms.length) e.avg = Math.round(ms.reduce((a, b) => a + b, 0) / ms.length / 100) / 10;
    if (s.pace) e.slow = res.filter((r) => r.ms > s.pace * 1000).length;
    if (res.some((r) => r.q.traps && r.q.traps.some(Boolean))) {
      e.trapQ = res.filter((r) => r.q.traps && r.q.traps.some(Boolean)).length;
      e.trap = res.filter((r) => r.trap).length;
    }
    if (s.exam && new Set(res.map((r) => r.gi)).size >= 2) {
      const groups = [...new Set(res.map((r) => r.gi))], cut = groups[Math.floor(groups.length / 2)];
      const h1 = res.filter((r) => r.gi < cut), h2 = res.filter((r) => r.gi >= cut);
      e.half = [h1.filter((r) => r.correct).length, h1.length, h2.filter((r) => r.correct).length, h2.length];
      e.blank = res.filter((r) => r.chosen == null).length;
      if (s.usedMs > 8 * 60000) { e.curve = curveOf(res.map((r) => ({ t: r.t || 0, ok: r.correct }))); e.drop = dropAt(e.curve); }
    }
    e.wrong = res.filter((r) => !r.correct).slice(0, 15).map((r) => [r.q.id, r.chosen == null ? null : String(r.chosen).slice(0, 60), r.trap || null]);
    S.log.push(e);
    if (S.log.length > 500) S.log.splice(0, S.log.length - 500);
    save();
  }

  // ── 考試模式（耐力訓練／聽力長跑）結束後的逐組檢討：我的答案 vs 正解、詳解、逐字稿（含中文）、重聽 ──
  function examReviewHtml(s, onlyWrong) {
    const sets = s.questions.map((g, gi) => ({ g, gi, res: s.results.filter((r) => r.gi === gi) }))
      .filter((x) => x.g.kind === 'group' && x.res.length);
    const shown = sets.filter((x) => !onlyWrong || x.res.some((r) => !r.correct));
    if (!shown.length) return '<p>🎉 這回合沒有錯題！</p>';
    return shown.map(({ g, gi, res }) => {
      const ok = res.filter((r) => r.correct).length, bad = ok < res.length;
      const subs = g.subs.map((sub) => {
        const r = res.find((x) => x.q === sub) || {};
        const mark = r.correct ? '✅' : r.chosen == null ? '⬜ 沒作答' : '❌';
        return `<div class="rv ${r.correct ? 'ok' : 'ng'}"><div class="qline">${mark} <b>${sub.qText}</b></div>
          <ul class="rvopts">${sub.options.map((o, i) => `<li class="${i === sub.answer ? 'ans' : o === r.chosen ? 'mine' : ''}">(${LETTERS[i]}) ${esc(o)} ${i === sub.answer ? '✓ 正解' : o === r.chosen ? '← 你選的' : ''}</li>`).join('')}</ul>${sub.note}</div>`;
      }).join('');
      return `<div class="xrv-set ${bad ? 'bad' : ''}">
        <div class="xrv-hd"><span><b>第 ${gi + 1} 組</b>・${g.section === 'part3' ? 'Part 3 對話' : 'Part 4 獨白'}・答對 ${ok}/${res.length}</span>
          <span class="xrv-btns"><button class="btn-audio" data-xplay="${gi}">🔊 重聽</button><button class="btn-ghost" data-xredo="${gi}">🔍 逐句精聽</button></span></div>
        ${renderGraphic(g.set && g.set.graphic)}${subs}
        <details ${bad ? 'open' : ''}><summary>📜 逐字稿（含中文）</summary>${g.subs[0].transcript || ''}</details></div>`;
    }).join('');
  }
  function bindExamReview(s) {
    const box = $('#xrv'); if (!box) return;
    const draw = (onlyWrong) => {
      box.innerHTML = examReviewHtml(s, onlyWrong);
      document.querySelectorAll('[data-xf]').forEach((b) => b.classList.toggle('on', (b.dataset.xf === 'wrong') === onlyWrong));
      box.querySelectorAll('[data-xplay]').forEach((b) => { b.onclick = () => { const g = s.questions[+b.dataset.xplay]; Speech.play(g.audio, g.audioFile); }; });
      box.querySelectorAll('[data-xredo]').forEach((b) => { b.onclick = () => {
        const g = s.questions[+b.dataset.xredo]; Speech.stop();
        startSession({ modeKey: 'redo', questions: [g.remake()], banner: '🔍 <b>逐句精聽重做</b>：可以重播、一句一句聽，找出答案在哪一句。不計分。' });
      }; });
    };
    document.querySelectorAll('[data-xf]').forEach((b) => { b.onclick = () => draw(b.dataset.xf === 'wrong'); });
    draw(s.results.some((r) => !r.correct));
  }

  function finish() {
    Speech.stop(); stopTimer();
    const s = session;
    s.done = true;
    logSession(s);
    const total = s.results.length;
    const acc = total ? Math.round((s.correct / total) * 100) : 0;
    let emoji = acc >= 90 ? '🏆' : acc >= 70 ? '🎉' : acc >= 50 ? '💪' : '🌱';
    let title = acc >= 90 ? '太厲害了！' : acc >= 70 ? '表現很好！' : acc >= 50 ? '持續進步中！' : '每一題都是經驗值！';
    let extra = '';

    if (s.boss) {
      const win = s.bossHp <= 0;
      if (win) {
        S.bossesDefeated++; S.xp += 100; s.xpGained += 100;
        emoji = '🏆'; title = `擊敗 ${s.boss.name}！`;
        extra = `<p>獲得 Boss 獎勵 <b class="xp">+100 XP</b>，下一隻 Boss 更強了…</p>`;
        confetti(); Sfx.play('win');
      } else {
        emoji = s.boss.emoji; title = `${s.boss.name} 逃走了…`;
        extra = `<p>Boss 剩下 ${Math.max(0, s.bossHp)} HP，再練一下回來挑戰！</p>`;
      }
    }
    const last = S.log[S.log.length - 1];
    if (last && last.ts && s.logged && Date.now() - last.ts < 5000) {
      if (last.curve) extra += curveHtml(last.curve);
      if (last.half) {
        const [c1, t1, c2, t2] = last.half, p1 = Math.round((c1 / t1) * 100), p2 = Math.round((c2 / t2) * 100);
        extra += `<p>🏃 前半 <b>${c1}/${t1}</b>（${p1}%）・後半 <b>${c2}/${t2}</b>（${p2}%）${t2 && p2 < p1 - 15 ? '<br><small>後半明顯掉分：專注力還撐不住，下一題沒聽到就先猜、馬上看下一題。</small>' : ''}</p>`;
        if (last.blank) extra += `<p><small>有 ${last.blank} 題沒作答就時間到，要先猜一個再說。</small></p>`;
      }
      if (last.trapQ != null) extra += `<p>🪤 陷阱題 ${last.trapQ} 題，掉進去 <b>${last.trap}</b> 次${last.trap ? '' : '，很好 👍'}</p>`;
      if (s.pace && last.avg != null) extra += `<p>⏱ 平均每題 <b>${last.avg}</b> 秒（目標 ${s.pace} 秒）・超時 ${last.slow} 題</p>`;
    }
    if (s.mode === 'monster' && s.killed) extra += `<p>打倒了 <b>${s.killed}</b> 隻錯題怪物 👾（每隻 +20 XP）</p>`;
    if (total >= 10 && s.correct === total) { S.perfectRounds++; confetti(); }
    checkBadges();
    markTask(s.modeKey);
    save();
    if (s.onFinish) return s.onFinish(s);

    const wrong = s.results.filter((r) => !r.correct);
    app().innerHTML = `
      <div class="card summary">
        <div class="big-emoji">${emoji}</div>
        <h2>${title}</h2>
        ${extra}
        <div class="stats">
          <div><b>${s.correct}/${total}</b><span>答對</span></div>
          <div><b>${acc}%</b><span>正確率</span></div>
          <div><b class="xp">+${s.xpGained}</b><span>獲得 XP</span></div>
          <div><b>🔥${s.maxCombo}</b><span>最高連擊</span></div>
        </div>
        ${s.exam ? `<div class="xrv"><div class="xrv-top"><b>📝 逐組檢討</b><span class="tabs"><button class="tab" data-xf="wrong">只看錯的</button><button class="tab" data-xf="all">全部</button></span></div><div id="xrv"></div></div>`
          : wrong.length ? `<details class="review"><summary>📝 本回合錯題（${wrong.length}）— 已變成錯題怪物</summary><ul>${wrong.map((r) => `<li>${r.q.explain}</li>`).join('')}</ul></details>` : ''}
        <button class="btn-primary" id="again">再來一回合</button>
        <button class="btn-secondary" id="home">回首頁</button>
        ${s.exam && wrong.some((r) => r.q.seenId) ? '<button class="btn-secondary" id="redoWrong">🔍 錯的組用逐句精聽重做（建議）</button>' : ''}
        ${window.Coach ? '<button class="btn-ghost" id="report">📤 產生學習回報</button>' : ''}
      </div>`;
    $('#again').onclick = () => (MODES[s.modeKey] ? MODES[s.modeKey].start(s.opts) : renderHome());
    if ($('#redoWrong')) $('#redoWrong').onclick = () => {
      const ids = [...new Set(wrong.map((r) => r.q.seenId).filter(Boolean))];
      const qs = ids.map((id) => { const [p, k] = id.split(':'); const list = p === 'p3' ? P3 : P4; const set = list[+k]; return set && groupQ(set, p === 'p3' ? p3Q : p4Q, p === 'p3' ? '聽對話' : '聽獨白', true); }).filter(Boolean);
      startSession({ modeKey: 'redo', questions: qs, banner: '🔍 <b>錯的組重做</b>：可以重播、用「逐句精聽」找出答案在哪一句、看逐字稿。這輪不計分。' });
    };
    if ($('#report')) $('#report').onclick = () => window.Coach.report();
    $('#home').onclick = () => { Speech.stop(); renderHome(); };
    if (s.exam) bindExamReview(s);
  }

  function showLevelUp(level) {
    const rk = rankOf(level);
    Sfx.play('lvl'); confetti(60);
    showModal(`<div class="levelup">
      <div class="big-emoji">${rk[1]}</div>
      <h2>升級了！</h2>
      <div class="lvnum">Lv.${level}</div>
      <p>目前稱號：<b>${rk[2]}</b></p>
      <button class="btn-primary" data-close>繼續</button>
    </div>`);
  }

  // ───────────────────────── 回首頁（作答中先確認）─────────────────────────
  const inQuiz = () => !!session && !session.done && !!document.querySelector('.qcard');
  function confirmLeave(onLeave) {
    const s = session, n = s.results.length, total = s.questions.length;
    showModal(`<h2>要離開嗎？</h2>
      ${s.modeKey === 'daily'
        ? `<p>每日挑戰<b>離開就結束</b>，不能再回來繼續。目前答對 ${s.correct}/${total}，<b>沒作答的 ${total - n} 題算答錯</b>。</p>`
        : `<p>這一回合已作答 <b>${n}/${total}</b> 題。答過的題目和 XP 都已經記錄，沒做完的題目不會保留。</p>`}
      <button class="btn-primary" data-close>繼續作答</button>
      <button class="btn-secondary" id="leaveYes">離開</button>`);
    $('#leaveYes').onclick = () => { closeModal(); logSession(s); if (s.onQuit) { s.done = true; Speech.stop(); stopTimer(); s.onQuit(s); } else onLeave(); };
  }
  function goHome() {
    if (window.Cloud && !window.Cloud.loggedIn()) return;            // 登入畫面
    if (window.Exam && window.Exam.taking()) return window.Exam.quitDialog();
    if (inQuiz()) return confirmLeave(() => { Speech.stop(); stopTimer(); renderHome(); });
    closeModal();
    renderHome();
  }
  // 瀏覽器 / 手機的「返回」：網頁內多墊一層紀錄。作答中按返回 → 先確認；在其他頁面 → 回首頁；已經在首頁 → 真的離開網站
  const atHome = () => !!document.querySelector('.home');
  try { history.replaceState({ tq: 'base' }, ''); history.pushState({ tq: 'app' }, ''); } catch (e) { /* 不支援就算了 */ }
  window.addEventListener('popstate', () => {
    const guard = () => { try { history.pushState({ tq: 'app' }, ''); } catch (e) { /* */ } };
    if ((window.Cloud && !window.Cloud.loggedIn()) || (atHome() && !inQuiz())) { history.back(); return; }
    guard();
    goHome();
  });

  $('#brand').onclick = goHome;

  // ───────────────────────── 點單字 → 查意思、收進單字本 ─────────────────────────
  function lemmaOf(raw) {
    const w = raw.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '').replace(/[’]/g, "'").replace(/'s$/, '');
    if (!w) return null;
    const c = [w];
    if (w.endsWith('ies')) c.push(w.slice(0, -3) + 'y');
    if (w.endsWith('ied')) c.push(w.slice(0, -3) + 'y');
    if (w.endsWith('es')) c.push(w.slice(0, -2));
    if (w.endsWith('s')) c.push(w.slice(0, -1));
    if (w.endsWith('ed')) c.push(w.slice(0, -2), w.slice(0, -1), w.slice(0, -3));
    if (w.endsWith('ing')) c.push(w.slice(0, -3), w.slice(0, -3) + 'e', w.slice(0, -4));
    if (w.endsWith('ly')) c.push(w.slice(0, -2));
    for (const x of c) if (WORD_BY_LOWER[x]) return { word: WORD_BY_LOWER[x], text: w };
    return { word: null, text: w };
  }
  function wordAtPoint(x, y) {
    let node, off;
    if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x, y); if (!r) return null; node = r.startContainer; off = r.startOffset; }
    else if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); if (!p) return null; node = p.offsetNode; off = p.offset; }
    if (!node || node.nodeType !== 3) return null;
    const t = node.textContent;
    let a = off, b = off;
    while (a > 0 && /[A-Za-z'’-]/.test(t[a - 1])) a--;
    while (b < t.length && /[A-Za-z'’-]/.test(t[b])) b++;
    const w = t.slice(a, b);
    return /[A-Za-z]{2,}/.test(w) ? w : null;
  }
  function closePop() { const p = $('#wordPop'); if (p) p.remove(); }
  function showWordPop(raw, x, y) {
    closePop();
    const hit = lemmaOf(raw);
    if (!hit) return;
    const w = hit.word, inDeck = w && S.srs[w.id];
    const pop = document.createElement('div');
    pop.id = 'wordPop';
    pop.className = 'word-pop';
    pop.innerHTML = w
      ? `<div class="wp-hd"><b>${esc(w.w)}</b> <small>${esc(w.pos)}</small> ${sayBtn(w.w)}</div><div class="wp-zh">${esc(w.zh)}</div><div class="wp-ex">${esc(w.ex)}</div>
         ${inDeck ? `<div class="wp-in">✓ 已在單字本・下次複習 ${esc(S.srs[w.id].due)}</div>` : '<button class="btn-primary wp-add">＋ 加入單字本</button>'}`
      : `<div class="wp-hd"><b>${esc(hit.text)}</b></div><div class="wp-zh hint">單字庫裡沒有這個字</div>
         <a class="btn-secondary wp-dict" target="_blank" rel="noopener" href="https://dictionary.cambridge.org/dictionary/english-chinese-traditional/${encodeURIComponent(hit.text)}">查 Cambridge 字典 ↗</a>`;
    document.body.appendChild(pop);
    const r = pop.getBoundingClientRect();
    pop.style.left = Math.max(8, Math.min(innerWidth - r.width - 8, x - r.width / 2)) + 'px';
    pop.style.top = (y + 16 + r.height > innerHeight ? y - r.height - 12 : y + 16) + 'px';
    const add = pop.querySelector('.wp-add');
    if (add) add.onclick = (e) => {
      e.stopPropagation();
      S.srs[w.id] = { box: 0, due: today() };
      S.collected[w.id] = today();
      save();
      toast(`📚 已加入單字本：${w.w}（今天就會出現在單字複習）`);
      closePop();
    };
  }
  document.addEventListener('click', (e) => {
    if (e.target.closest('#wordPop')) return;
    closePop();
    // 作答後才開放（作答中查單字等於看答案）
    const zone = e.target.closest('#feedback, .qcard.answered .q-left, .qcard.answered .answers, .script-box, .review, .dq-prompt, .dq-picks, details');
    if (!zone || e.target.closest('button, a, input, select, summary')) return;
    const w = wordAtPoint(e.clientX, e.clientY);
    if (w) showWordPop(w, e.clientX, e.clientY);
  });
  addEventListener('scroll', closePop, { passive: true });

  // ───────────────────────── 模式 ─────────────────────────
  const MODES = {
    vocab: {
      // 一回合：到期複習最多 40 個（太多就分幾回合做）＋今天剩下的新字名額（基礎級別優先）
      start(opts = {}) {
        const due = shuffle(dueWords()).slice(0, 40);
        const queued = Object.keys(S.vocabQueue).map((id) => WORD_BY_ID[id]).filter((w) => w && !S.srs[w.id]);
        const rest = shuffle(newWords().filter((w) => !queued.includes(w))).sort((a, b) => a.tier - b.tier);
        const fresh = [...queued, ...rest].slice(0, newLeft());
        const words = [...due, ...fresh];
        if (!words.length) {
          toast(newWords().length ? `今天的 ${newQuota()} 個新字和複習都完成了 🎉 明天再來` : '全部單字都學過了 🎉');
          markTask('vocab'); save(); renderHome(); return;
        }
        // 新字 3 個一批：先看學習卡，再考這 3 個；中間穿插複習題，讓新字隔幾題再出現
        const qs = [], revs = due.map((w) => vocabQ(w, vocabKindFor(w), true));
        for (let i = 0; i < fresh.length; i += 3) {
          const batch = fresh.slice(i, i + 3);
          qs.push(...batch.map(learnCard), ...revs.splice(0, 2), ...shuffle(batch).map((w) => vocabQ(w, 'en2zh', true)), ...revs.splice(0, 2));
        }
        qs.push(...revs);
        const nq = fresh.filter((w) => S.vocabQueue[w.id]).length;
        startSession({ modeKey: 'vocab', opts, questions: qs,
          banner: `📚 今日新字 <b>${vocabDay().newCount}/${newQuota()}</b>（本回合 ${fresh.length} 個${nq ? `，其中 <b>${nq}</b> 個來自你答錯的題目` : ''}）・複習 <b>${due.length}</b> 個${dueWords().length > due.length ? `（還有 ${dueWords().length - due.length} 個，下一回合再做）` : ''}<br><small>不認識就按「不知道」，不要用猜的，猜對的字會太晚複習。</small>` });
      },
    },
    part5: { start() { startSession({ modeKey: 'part5', questions: singles(P5, 10, p5Q), adapt: adaptNext(P5, p5Q, 'part5') }); } },
    part2: { start() { startSession({ modeKey: 'part2', questions: singles(P2, 10, p2Q), adapt: adaptNext(P2, p2Q, 'part2') }); } },
    part1: { start() { startSession({ modeKey: 'part1', questions: singles(P1, 6, p1Q), adapt: adaptNext(P1, p1Q, 'part1') }); } },
    part3: { start(opts = {}) { startSession({ modeKey: 'part3', opts, questions: groups(P3, opts.n || 3, p3Q, '聽對話') }); } },
    part4: { start(opts = {}) { startSession({ modeKey: 'part4', opts, questions: groups(P4, opts.n || 3, p4Q, '聽獨白') }); } },
    part6: { start(opts = {}) { startSession({ modeKey: 'part6', opts, questions: setQuestions(P6, opts.n || 2, p6Q) }); } },

    // ── 專屬訓練 ──
    // Part 2 陷阱特訓：只出「錯誤選項裡有同字 / 相似音 / Yes-No 陷阱」的題目，答錯會標出掉進哪種陷阱
    p2trap: {
      start(opts = {}) {
        const pool = P2.filter((x) => x.o.some((o, i) => i !== x.a && trapOf(x.q, o)));
        const n = opts.n || 12;
        const dueIds = new Set(dueMistakeIds('p2:'));
        const rev = pool.filter((x) => dueIds.has(x.id)).slice(0, Math.max(1, Math.round(n * 0.3)));
        const rest = leastSeen(pool.filter((x) => !rev.includes(x)), n - rev.length);
        startSession({ modeKey: 'p2trap', opts, questions: shuffle([...rev, ...rest]).map((x) => tagReview(p2Q(x), rev.includes(x))),
          banner: '🪤 <b>陷阱特訓</b>：每題都藏著陷阱選項。聽到<b>跟問句一樣或很像的字</b>先懷疑它；正確答案常常是反問、「還沒決定」這類間接回答。' });
      },
    },
    // Part 4 耐力訓練：連續 N 組，只播一次、聽完每題 8 秒、自動送出、中間不看詳解
    p4run: {
      start(opts = {}) {
        startSession({ modeKey: 'p4run', opts, exam: true, answerSec: 8, questions: groups(P4, opts.n || 5, p4Q, '聽獨白'),
          banner: '🏃 <b>耐力訓練</b>：跟正式考試一樣只播一次，播完每題 8 秒作答、時間到自動送出，中間不看詳解。<b>先讀題目</b>；一題沒聽到就馬上猜，眼睛移到下一題。' });
      },
    },
    // Part 3 耐力訓練：同 Part 4，考試模式連續作答
    // 聽力長跑：Part 3 → Part 4 連續播（考試模式），練專注力撐久一點；opts.min = 目標分鐘數（一組約 80 秒）
    listenrun: {
      start(opts = {}) {
        const min = opts.min || 12, sets = Math.max(4, Math.round((min * 60) / 80)), n3 = Math.ceil(sets * 0.55);
        startSession({ modeKey: 'listenrun', opts, exam: true, answerSec: 8,
          questions: [...groups(P3, n3, p3Q, '聽對話'), ...groups(P4, sets - n3, p4Q, '聽獨白')],
          banner: `🏃‍♂️ <b>聽力長跑 ${min} 分鐘</b>（${sets} 組）：考試模式連續播。<b>發現自己恍神，馬上猜完這組、看下一組題目</b>，放掉 1 組，不要賠上 3 組。結束後會看到你的專注力曲線。` });
      },
    },
    p3run: {
      start(opts = {}) {
        startSession({ modeKey: 'p3run', opts, exam: true, answerSec: 8, questions: groups(P3, opts.n || 4, p3Q, '聽對話'),
          banner: '🏃 <b>Part 3 耐力訓練</b>：只播一次、播完每題 8 秒作答、自動送出。<b>第一題通常問主旨或地點，答案在開頭兩句</b>；細節題的答案通常照對話順序出現。' });
      },
    },
    // Part 5 計時快答：每題 20 秒倒數條＋整回合配速
    p5speed: {
      start(opts = {}) {
        const lock = opts.minSec || 0;
        startSession({ modeKey: 'p5speed', opts, pace: 20, paceBar: true, minSec: lock, questions: singles(P5, opts.n || 10, p5Q), adapt: adaptNext(P5, p5Q, 'part5'),
          banner: lock
            ? `⏱️ <b>計時快答</b>：每題前 <b>${lock} 秒</b>選項先鎖住，先看空格前後判斷是<b>詞性、時態、介系詞還是單字題</b>，再選答案；20 秒內作答。`
            : '⏱️ <b>計時快答</b>：每題 20 秒內作答。看不懂就先猜，正式考試要把時間留給 Part 7。' });
      },
    },
    // Part 7 配速閱讀：每題目標 1 分鐘（含讀文章）
    p7pace: { start(opts = {}) { MODES.part7.start({ ...opts, pace: true }); } },
    part7: {
      start(opts = {}) {
        // 湊到 8 題以上，多篇閱讀一組就有 5 題
        // 先放 1 組到期的錯題（如果有），再補少練過的
        const due = dueMistakeIds('p7:', true).map((id) => P7.find((x) => x.id === id)).filter(Boolean).slice(0, 1);
        const sets = [...due];
        let n = due.reduce((a, x) => a + x.qs.length, 0);
        const rest = P7.filter((x) => !due.includes(x));
        const want = opts.n || 8;
        for (const set of adaptiveOn() ? pickAdaptive(rest, rest.length, 'part7') : leastSeen(rest, rest.length)) { if (n >= want) break; sets.push(set); n += set.qs.length; }
        const pace = opts.pace ? { modeKey: 'p7pace', pace: 60, banner: '📰 <b>配速閱讀</b>：每題目標 1 分鐘（含讀文章）。先看題目再回文章找答案，右上角的時鐘變紅就要加快。' } : { modeKey: 'part7' };
        startSession({ ...pace, opts, questions: sets.flatMap((set) => set.qs.map((_, i) => tagReview(p7Q(set, i), due.includes(set)))) });
      },
    },
    dict: { start() { startSession({ modeKey: 'dict', questions: leastSeen(DICT_POOL, 6).map(dictQ) }); } },
    gist: {
      start(arg) {
        const scene = typeof arg === 'string' ? arg : null, opts = typeof arg === 'object' && arg ? arg : {};
        const pool = scene ? GIST.filter((x) => x.scene === scene) : GIST;
        if (!pool.length) { toast('開場題庫還在準備中'); return; }
        startSession({ modeKey: 'gist', opts: scene || opts, questions: leastSeen(pool, opts.n || 10).map(gistQ),
          banner: scene ? '' : '🎯 <b>開場猜情境</b>：只聽開頭一兩句，判斷這是什麼場合、誰在說話、目的是什麼。Part 3/4 第一題（主旨、目的、身分）的答案幾乎都在開頭。' });
      },
    },
    scenes: { start() { renderScenes(); } },
    monster: {
      start(opt = {}) {
        // 先出到期的（最早到期優先），再出還沒到期的
        const t = today(), dueOf = (id) => S.mistakes[id].due || '';
        const ids = shuffle(Object.keys(S.mistakes)).sort((x, y) => (dueOf(x) <= t) !== (dueOf(y) <= t) ? (dueOf(x) <= t ? -1 : 1) : dueOf(x).localeCompare(dueOf(y)));
        const n = opt.n || 10;
        const qs = [];
        for (const id of ids) {
          if (qs.length >= n) break;
          const q = questionFromId(id);
          if (q) qs.push(q); else delete S.mistakes[id];
        }
        save();
        if (!qs.length) { toast('目前沒有錯題怪物，太乾淨了 ✨'); renderHome(); return; }
        startSession({ modeKey: 'monster', mode: 'monster', questions: qs });
      },
    },
    boss: {
      start() {
        const boss = bossFor(S.bossesDefeated + 1);
        const vocab = shuffle(WORDS).slice(0, 5).map((w) => vocabQ(w, pick(['en2zh', 'zh2en', 'blank']), false));
        const qs = shuffle([...vocab, ...leastSeen(P5, 6).map(p5Q), ...leastSeen(P2, 4).map(p2Q)]);
        startSession({ modeKey: 'boss', mode: 'boss', boss, hearts: 4, maxHearts: 4, timer: 25, questions: qs });
      },
    },
  };

  // ───────────────────────── 今日任務 ─────────────────────────
  const PART_LABEL = { part1: 'Part 1 看圖描述', part2: 'Part 2 應答問題', part3: 'Part 3 對話', part4: 'Part 4 獨白', part5: 'Part 5 句子填空', part6: 'Part 6 短文填空', part7: 'Part 7 閱讀' };
  function rollTasks() { if (S.tasks.date !== today()) S.tasks = { date: today(), done: {} }; }
  function markTask(key) { rollTasks(); if (key) S.tasks.done[key] = true; }
  // 最弱的 Part：實力分數最低（有練過的優先；都沒練過就從 Part 2 開始）
  function weakestPart() {
    const tried = PARTS7.filter((k) => (S.stats[k] || {}).t >= 5);
    return tried.length ? tried.sort((a, b) => skillOf(a) - skillOf(b))[0] : 'part2';
  }
  function todayTasks() {
    rollTasks();
    const d = S.tasks.done, list = [];
    const due = dueWords().length;
    list.push({ key: 'vocab', icon: '📚', text: due ? `複習 ${Math.min(10, due)} 個到期單字` : '學 10 個新單字', done: !!d.vocab });
    const weak = weakestPart();
    list.push({ key: weak, icon: '🎯', text: `加強 ${PART_LABEL[weak]}`, sub: (S.stats[weak] || {}).t >= 5 ? `你目前最弱的一部分・實力 ${skillOf(weak)}` : '先從最常考的應答題開始', done: !!d[weak] });
    const dm = dueMistakeCount();
    if (dm || d.monster) list.push({ key: 'monster', icon: '👾', text: `清掉到期錯題（${dm} 隻）`, done: !!d.monster || dm === 0 });
    if (window.Cloud && window.Cloud.loggedIn()) list.push({ key: 'daily', icon: '📅', text: '完成每日挑戰', done: window.Cloud.dailyDone() });
    const full = S.exams.filter((e) => e.testId !== 'MINI');
    const lastDays = full.length ? Math.round((new Date(today()) - new Date(full[full.length - 1].date)) / 864e5) : null;
    if (lastDays == null || lastDays >= 14) list.push({ key: 'mock', icon: '📝', optional: true, text: lastDays == null ? '考一回完整模擬考，測出起點' : `距離上次模擬考 ${lastDays} 天，可以再考一回`, sub: '選做・約 2 小時', done: false });
    return list;
  }
  function tasksCard() {
    const list = todayTasks(), need = list.filter((t) => !t.optional), n = need.filter((t) => t.done).length;
    return `<section class="card tasks">
      <div class="tasks-hd"><b>📋 今日任務</b><span class="${n === need.length ? 'all' : ''}">${n === need.length ? '全部完成 🎉' : `${n}/${need.length}`}</span></div>
      ${list.map((t) => `<button class="task${t.done ? ' done' : ''}${t.optional ? ' opt' : ''}" data-task="${t.key}">
        <span class="t-ic">${t.done ? '✅' : t.icon}</span><span class="t-tx">${t.text}${t.sub ? `<small>${t.sub}</small>` : ''}</span><span class="t-go">${t.done ? '' : '›'}</span></button>`).join('')}
    </section>`;
  }
  function runTask(key) {
    if (key === 'daily') return document.getElementById('dailyCard') && document.getElementById('dailyCard').click();
    if (key === 'mock') return document.getElementById('examCard') && document.getElementById('examCard').click();
    if (MODES[key]) MODES[key].start();
  }

  // ───────────────────────── 首頁 ─────────────────────────
  function renderHome() {
    session = null; stopTimer(); Speech.stop(); rollDaily();
    const li = levelInfo(S.xp), rk = rankOf(li.level), streak = currentStreak(), est = estimate();
    const due = dueWords().length, mons = Object.keys(S.mistakes).length;
    const goal = S.settings.dailyGoal, done = Math.min(S.daily.count, goal);
    const boss = bossFor(S.bossesDefeated + 1);
    const badgeCount = Object.keys(S.badges).length;
    const recentBadges = BADGES.filter((b) => S.badges[b.id]).slice(-6).map((b) => b.icon).join('') || '🔒';
    const mode = (key, ic, nm, sub, cls = '') => `
      <button class="mode ${cls}" data-mode="${key}"><span class="ic">${ic}</span><span><div class="nm">${nm}</div><div class="sub">${sub}</div></span></button>`;

    app().innerHTML = `
      <div class="home"><aside class="home-side">
      <div class="home-top">
      <header class="hero">
        <div class="hero-top">
          <div class="avatar">${rk[1]}</div>
          <div class="who"><div class="rank">${rk[2]}</div><div class="lv">Lv.${li.level}・總計 ${S.xp} XP</div></div>
          <div class="hero-actions">
            <div class="streak ${streak ? 'on' : ''}" title="連續達成每日目標天數">🔥 ${streak}</div>
            <span class="hero-btns">${window.Cloud ? window.Cloud.heroButtons() : ''}<button class="icon-btn" id="btnSettings" title="設定">⚙️</button></span>
          </div>
        </div>
        <div class="xpbar"><div style="width:${li.pct * 100}%"></div><span>${li.cur} / ${li.need} XP 到 Lv.${li.level + 1}</span></div>
        <div class="goal">
          <div>🎯 今日目標 ${done}/${goal} 題${done >= goal ? ' ✅' : ''}</div>
          <div class="goalbar"><div style="width:${(done / goal) * 100}%"></div></div>
        </div>
      </header>

      <section class="card">
        <div class="score-title">📈 粗估多益分數 <small>依實力分數與模擬考推算</small><button class="link score-more" id="btnProgress">我的進步 ›</button></div>
        <div class="score-row">
          <div><span>聽力</span><b>${est.l ?? '—'}</b></div>
          <div><span>閱讀</span><b>${est.r ?? '—'}</b></div>
          <div class="total"><span>總分</span><b>${est.total ?? '—'}</b></div>
        </div>
        ${est.total != null
          ? `<div class="target">距離目標 750：${est.total >= 750 ? '已達標 🎉' : `還差 ${750 - est.total} 分`}<div class="bar"><div style="width:${Math.min(100, (est.total / 750) * 100)}%"></div></div></div>`
          : `<div class="hint">${est.missing.length ? `還缺 ${est.missing.join('、')} 的資料（練習 10 題以上或考過模擬考）` : '資料不足'}</div>`}
      </section>
      </div>

      ${window.Coach ? window.Coach.card() : tasksCard()}
      ${window.Cloud ? window.Cloud.homeCard() : ''}
      ${window.Exam ? window.Exam.homeCard('top') : ''}
      </aside><div class="home-main">
      ${window.Exam ? window.Exam.homeCard('mini') : ''}

      <h2 class="sec-title">🎧 聽力練習</h2>
      <section class="modes">
        ${mode('part1', '📷', '看圖描述', `Part 1・${P1.length} 張照片`)}
        ${mode('part2', '🎧', '聽力應答', `Part 2・${P2.length} 題`)}
        ${mode('part3', '💬', '對話聽力', `Part 3・${P3.length} 組對話`)}
        ${mode('part4', '📻', '獨白聽力', `Part 4・${P4.length} 段獨白`)}
        ${mode('dict', '✍️', '聽寫挑戰', '聽句子打出來')}
        ${mode('gist', '🎯', '開場猜情境', `聽一兩句就抓情境・${GIST.length} 題`)}
        ${mode('scenes', '📘', '情境攻略本', `${SCENES.length} 種常見場景・開場句與套路`, 'wide')}
      </section>

      <h2 class="sec-title">📖 閱讀練習</h2>
      <section class="modes">
        ${mode('vocab', '📚', '單字冒險', `今日新字 ${vocabDay().newCount}/${newQuota()}・待複習 ${due}`)}
        ${mode('part5', '✏️', '文法快答', `Part 5・${P5.length} 題`)}
        ${mode('part6', '📄', '短文填空', `Part 6・${P6.length} 篇`)}
        ${mode('part7', '📰', '閱讀測驗', `Part 7・${P7.length} 組`)}
      </section>

      <h2 class="sec-title">⚔️ 挑戰</h2>
      <section class="modes">
        ${mode('monster', '👾', '錯題怪物', mons ? `<span class="pill">${mons} 隻</span> 今天 ${dueMistakeCount()} 隻會混進練習` : '目前沒有怪物', 'monster')}
        ${mode('boss', boss.emoji, `Boss：${boss.name}`, `Lv.${boss.lv}・HP ${boss.hp}・4 條命`, 'boss')}
      </section>

      <section class="card"><button class="row-link" id="btnBadges">
        <span style="font-size:26px">🏅</span><span class="grow"><b>成就</b> <small>${badgeCount}/${BADGES.length}</small></span><span class="badge-icons">${recentBadges}</span>
      </button></section>
      <section class="card"><button class="row-link" id="btnDex">
        <span style="font-size:26px">📖</span><span class="grow"><b>單字圖鑑</b> <small>熟練 ${masteredCount()}/${WORDS.length}</small></span><span>›</span>
      </button></section>
      </div></div>`;

    document.querySelectorAll('[data-mode]').forEach((b) => { b.onclick = () => MODES[b.dataset.mode].start(); });
    document.querySelectorAll('[data-task]').forEach((b) => { b.onclick = () => runTask(b.dataset.task); });
    if (window.Coach) window.Coach.bind();
    const pg = $('#btnProgress'); if (pg) pg.onclick = () => window.Progress && window.Progress.show();
    if (window.Exam) window.Exam.bindHome();
    $('#btnSettings').onclick = showSettings;
    $('#btnBadges').onclick = showBadges;
    $('#btnDex').onclick = showDex;
  }

  function renderScenes() {
    session = null; Speech.stop();
    app().innerHTML = `
      <div class="sbar"><button class="icon-btn" id="scBack">✕</button><div class="grow"><b>📘 情境攻略本</b></div></div>
      <div class="card"><p style="margin:0">Part 3、4 翻來覆去就是這些場景。先熟悉每種場景的<b>開場句</b>和<b>走向</b>，聽到第一句就能猜到接下來會講什麼、會考什麼。</p></div>
      <div class="scene-grid">${SCENES.map((x) => {
        const n = GIST.filter((g) => g.scene === x.id).length;
        return `<button class="scene-card" data-scene="${x.id}"><span class="sc-ic">${x.icon}</span><span class="sc-nm">${esc(x.name)}</span><small>${esc(x.parts)}${n ? `・${n} 題` : ''}</small></button>`;
      }).join('')}</div>`;
    $('#scBack').onclick = renderHome;
  }

  function renderScene(id) {
    const x = SCENE_BY_ID[id];
    if (!x) return;
    closeModal();
    session = null; Speech.stop();
    const n = GIST.filter((g) => g.scene === id).length;
    const pair = (arr, cls = '') => `<ul class="pairs ${cls}">${arr.map(([en, zh]) => `<li><span class="en">${esc(en)} ${sayBtn(en)}</span><span class="zh">${esc(zh)}</span></li>`).join('')}</ul>`;
    app().innerHTML = `
      <div class="sbar"><button class="icon-btn" id="scBack">←</button><div class="grow"><b>${x.icon} ${esc(x.name)}</b> <small>${esc(x.parts)}</small></div></div>
      <div class="card scene">
        <p class="sc-sum">${esc(x.summary)}</p>
        <p><b>👥 常見人物・地點：</b>${esc(x.who)}</p>
        <h3>🎬 典型開場句</h3>${pair(x.openings)}
        <h3>🧭 對話走向</h3><ol class="flow">${x.flow.map((f) => `<li>${esc(f)}</li>`).join('')}</ol>
        <h3>❓ 常考題型</h3>${pair(x.questions)}
        <h3>🔤 關鍵字彙</h3>${pair(x.vocab, 'vocab')}
        <h3>🚦 聽力訊號</h3><p>${esc(x.signals)}</p>
        <div class="sc-tip">💡 ${esc(x.tip)}</div>
      </div>
      ${n ? `<button class="btn-primary" id="scPractice">🎯 練這個情境的開場題（${n} 題）</button>` : ''}
      <button class="btn-secondary" id="scList">回攻略本目錄</button>`;
    $('#scBack').onclick = renderScenes;
    $('#scList').onclick = renderScenes;
    if (n) $('#scPractice').onclick = () => MODES.gist.start(id);
    window.scrollTo(0, 0);
  }

  function showBadges() {
    showModal(`<h2>🏅 成就</h2><div class="badge-grid">${BADGES.map((b) => `
      <div class="badge ${S.badges[b.id] ? '' : 'locked'}"><div class="bi">${b.icon}</div><div class="bn">${b.name}</div><div>${b.desc}</div></div>`).join('')}
    </div><button class="btn-secondary" data-close>關閉</button>`);
  }

  function showDex() {
    const cats = Object.keys(CAT_NAMES);
    const status = (w) => { const s = S.srs[w.id]; return !s ? '⬜' : s.box >= MASTER_BOX ? '🟩' : '🟨'; };
    showModal(`<h2>📖 單字圖鑑</h2>
      <p class="hint" style="text-align:left">⬜ 未學 🟨 學習中 🟩 已熟練（通過間隔 7 天以上的複習）</p>
      ${cats.map((c) => {
        const ws = WORDS.filter((w) => w.cat === c);
        const m = ws.filter((w) => S.srs[w.id] && S.srs[w.id].box >= MASTER_BOX).length;
        return `<details class="dex-cat"><summary><span>${CAT_NAMES[c]}</span><span class="dex-bar"><div style="width:${(m / ws.length) * 100}%"></div></span><small>${m}/${ws.length}</small></summary>
          <ul class="dex-list">${ws.map((w) => `<li>${status(w)}<span class="dw">${esc(w.w)}</span><span class="dz">${esc(w.zh)}</span>${sayBtn(w.w)}</li>`).join('')}</ul></details>`;
      }).join('')}
      <button class="btn-secondary" data-close>關閉</button>`);
  }

  function showSettings() {
    const st = S.settings;
    showModal(`<h2>⚙️ 設定</h2>
      <label class="setting"><span>語速</span>
        <select id="setRate">${[[0.5, '×0.5 很慢'], [0.75, '×0.75 慢'], [1, '×1 考試速度'], [1.25, '×1.25 挑戰']].map(([v, t]) => `<option value="${v}" ${st.rate === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
      <label class="setting"><span>耐力訓練／聽力長跑：每組答完立即看詳解 <small>關掉＝跟正式考試一樣連續作答，結束再檢討</small></span><input type="checkbox" id="setExamFb" ${st.examFeedback !== false ? 'checked' : ''}></label>
      <label class="setting"><span>AI 真人語音 <small>${Object.keys(window.AUDIO_FILES || {}).length} 個音檔</small></span><input type="checkbox" id="setAi" ${st.aiVoice ? 'checked' : ''}></label>
      <label class="setting"><span>Part 3/4 預讀倒數</span>
        <select id="setPreview">${[[0, '關閉'], [5, '5 秒'], [10, '10 秒'], [15, '15 秒（建議）'], [20, '20 秒'], [30, '30 秒']].map(([v, t]) => `<option value="${v}" ${st.preview === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
      <label class="setting"><span>預計考試日期</span><input type="date" id="setExam" value="${esc(st.examDate || (window.COACH_PLAN || {}).examDate || '')}"></label>
      <label class="setting"><span>每天新單字 <small>到期的複習另外算</small></span><input type="number" id="setNewWords" min="0" max="50" value="${newQuota()}"></label>
      <label class="setting"><span>每日目標題數</span><input type="number" id="setGoal" min="5" max="200" value="${st.dailyGoal}"></label>
      <label class="setting"><span>音效</span><input type="checkbox" id="setSound" ${st.sound ? 'checked' : ''}></label>
      <label class="setting"><span>自動調整難度 <small>依實力挑題，答對率維持約 80%</small></span><input type="checkbox" id="setAdaptive" ${st.adaptive !== false ? 'checked' : ''}></label>
      <button class="btn-secondary" id="testVoice">🔊 試聽語音</button>
      <details class="hint" style="text-align:left"><summary>沒有音檔時的備用語音（瀏覽器內建）</summary>
        <label class="setting"><span>口音</span>
          <select id="setAccent">${[['mixed', '混合'], ['en-us', '美式'], ['en-gb', '英式'], ['en-au', '澳式']].map(([v, t]) => `<option value="${v}" ${st.accent === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
        <p>目前：女聲 ${esc((Speech.cast().W || {}).name || '無')}、男聲 ${esc((Speech.cast().M || {}).name || '無')}</p>
      </details>
      <button class="btn-primary" data-close>完成</button>
      <button class="danger-link" id="reset">重置所有進度</button>`);
    $('#setRate').onchange = (e) => { st.rate = +e.target.value; save(); };
    $('#setAccent').onchange = (e) => { st.accent = e.target.value; save(); };
    $('#setGoal').onchange = (e) => { st.dailyGoal = Math.max(5, Math.min(200, +e.target.value || 30)); save(); };
    $('#setSound').onchange = (e) => { st.sound = e.target.checked; save(); };
    $('#setAdaptive').onchange = (e) => { st.adaptive = e.target.checked; save(); };
    $('#setNewWords').onchange = (e) => { st.newWords = Math.max(0, Math.min(50, Math.round(+e.target.value) || 0)); save(); };
    $('#setExam').onchange = (e) => { st.examDate = e.target.value || null; save(); };
    $('#setPreview').onchange = (e) => { st.preview = +e.target.value; save(); };
    $('#setAi').onchange = (e) => { st.aiVoice = e.target.checked; save(); };
    $('#setExamFb').onchange = (e) => { st.examFeedback = e.target.checked; save(); };
    $('#testVoice').onclick = () => Speech.play([{ text: 'Where is the nearest post office?', role: 'W' }, { pause: 300 }, { text: 'It\'s just around the corner.', role: 'M' }], 'p3:0');
    let armed = false;
    $('#reset').onclick = (e) => {
      if (!armed) { armed = true; e.target.textContent = '再按一次確認重置（無法復原）'; return; }
      S = defaultState(); save(); closeModal(); renderHome(); toast('進度已重置');
    };
  }

  // ───────────────────────── 全域事件 ─────────────────────────
  document.addEventListener('click', (e) => {
    const say = e.target.closest('[data-say]');
    if (say) { e.stopPropagation(); Speech.say(say.dataset.say); return; }
    const sc = e.target.closest('[data-scene]');
    if (sc) {
      if (session) {
        const x = SCENE_BY_ID[sc.dataset.scene];
        if (x) showModal(`<h2>${x.icon} ${esc(x.name)}</h2><p>${esc(x.summary)}</p>
          <h3>🎬 典型開場句</h3><ul class="pairs">${x.openings.map(([en, zh]) => `<li><span class="en">${esc(en)} ${sayBtn(en)}</span><span class="zh">${esc(zh)}</span></li>`).join('')}</ul>
          <h3>🧭 走向</h3><ol class="flow">${x.flow.map((f) => `<li>${esc(f)}</li>`).join('')}</ol>
          <div class="sc-tip">💡 ${esc(x.tip)}</div><button class="btn-secondary" data-close>關閉</button>`);
      } else renderScene(sc.dataset.scene);
      return;
    }
    if (e.target.closest('[data-close]') || e.target.id === 'modal') {
      closeModal();
      if (!session && !(window.Exam && window.Exam.active())) renderHome();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!session || !$('#modal').classList.contains('hidden')) return;
    const inInput = e.target.tagName === 'INPUT';
    const q = session.questions[session.i];
    if (!session.answered && q.kind === 'choice' && !inInput) {
      const k = e.key.toLowerCase();
      const idx = k.length === 1 ? Math.max('1234'.indexOf(k), 'abcd'.indexOf(k)) : -1;
      if (idx >= 0 && idx < q.options.length) { answer(idx); return; }
      if (q.idk && (k === '0' || k === '?')) { answer(-2); return; }
    }
    if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') {
      if (q.kind === 'learn') { $('#learnNext') && $('#learnNext').click(); return; }
      if (session.answered) { $('#next') && $('#next').click(); return; }
      const sub = $('#submitGroup');
      if (sub && !sub.disabled) { sub.click(); return; }
    }
    if (session.exam && q.kind === 'group') return;   // 考試模式不能重播 / 暫停
    if (!inInput && e.key.toLowerCase() === 'r' && q.audio) Speech.play(q.audio, q.audioFile);
    if (!inInput && e.key.toLowerCase() === 'p' && q.audio) Speech.toggle();
  });

  Speech.onState = (st) => {
    const b = $('#play');
    if (b) {
      b.classList.toggle('playing', st === 'playing');
      b.textContent = st === 'playing' ? '🔊 播放中…' : st === 'paused' ? '🔊 從頭播放' : '🔊 再聽一次';
    }
    const p = $('#pauseBtn');
    if (p) {
      p.disabled = st === 'idle';
      p.classList.toggle('on', st === 'paused');
      p.textContent = st === 'paused' ? '▶ 繼續' : '⏸ 暫停';
    }
  };
  // 給 js/exam.js（模擬考）使用
  window.TQ = {
    get S() { return S; }, save, Speech, Sfx, esc, toast, confetti, showModal, closeModal, renderHome,
    renderGraphic, renderPassage, zhDiv, passageZh, ROLE_ICON, LETTERS, transcriptHtml, multiline, checkBadges, levelInfo, showLevelUp, today,
    stopSession() { session = null; stopTimer(); },
    // 給 js/cloud.js（登入、雲端進度、排行榜）使用
    defaultState, weekId, currentStreak, totalCorrect, questionFromId, startSession, goHome,
    skillOf, skillLabel, PARTS7, PART_LABEL, LEVEL_RATING, masteredCount, WORDS,
    // 給 js/coach.js（個人教練、學習回報）使用
    MODES, markTask, rollTasks, describeItem, dueMistakeCount, dueWords: () => dueWords(), estimate, addDays,
    queueWords, curveOf, dropAt, curveHtml, curveText,
    vocabStatus: () => ({ newCount: vocabDay().newCount, quota: newQuota(), due: dueWords().length, done: vocabDoneToday(), left: newWords().length }),
    replaceState(data, other) { S = tidy(merge(defaultState(), data || {})); if (other) mergeVocab(S, other); save(); },
    mergeVocab, inSession: () => !!session,
  };

  Speech.init();
  // 另一個分頁存檔了：沒在練習就直接換成那份（不存檔，避免兩個分頁互相觸發），練習中只合併單字進度
  window.addEventListener('storage', (e) => {
    if (e.key !== STORE_KEY || !e.newValue) return;
    let d; try { d = JSON.parse(e.newValue); } catch (err) { return; }
    if (session) { mergeVocab(S, d); return; }
    const old = S; S = tidy(merge(defaultState(), d)); mergeVocab(S, old);
  });
  // 等 exam.js 載入後再畫首頁
  // GitHub Pages 會讓瀏覽器快取 index.html 10 分鐘：打開時在背景抓最新的 index.html，
  // 版本號（style.css?v=）不同就自動重新整理一次，朋友不用手動強制重新整理
  // 有新版就重新載入：用帶版本號的網址，避免 reload 又拿到快取的舊 index.html；
  // 開啟時檢查一次，之後每次切回這個分頁（沒在練習時、最多每分鐘一次）再檢查
  let lastVerCheck = 0;
  function checkNewVersion() {
    const cur = (document.querySelector('link[href*="style.css"]')?.getAttribute('href').match(/v=(\d+)/) || [])[1];
    if (!cur || location.protocol === 'file:' || Date.now() - lastVerCheck < 60000) return;
    lastVerCheck = Date.now();
    fetch(location.pathname + '?_=' + Date.now(), { cache: 'no-store' }).then((r) => r.text()).then((html) => {
      const latest = (html.match(/style\.css\?v=(\d+)/) || [])[1];
      if (!latest || latest === cur || session) return;
      try { if (sessionStorage.getItem('tqReloaded') === latest) return; sessionStorage.setItem('tqReloaded', latest); } catch (e) { return; }
      location.replace(location.pathname + '?v=' + latest + location.hash);
    }).catch(() => { /* 離線就算了 */ });
  }
  checkNewVersion();
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && !session) checkNewVersion(); });

  // 有設定雲端（js/cloud-config.js）時先登入；沒設定或載入失敗就照舊用本機進度
  ['pointerdown', 'touchend', 'keydown'].forEach((ev) => document.addEventListener(ev, () => Speech.unlock(), { capture: true, passive: true }));
  document.addEventListener('DOMContentLoaded', () => (window.Cloud ? window.Cloud.boot() : renderHome()));
})();
