// 我的教練：依 data/plan.js 排出今天的菜單、考試倒數、階段目標；產生「學習回報」給 Claude 調整計畫
(() => {
  'use strict';
  const T = window.TQ;
  const PLAN = window.COACH_PLAN;
  if (!T || !PLAN) return;
  const $ = (s) => document.querySelector(s);
  const esc = T.esc;
  const S = () => T.S;

  const BLOCKS = {
    p2trap: ['🪤', 'Part 2 陷阱特訓', (n) => `${n} 題`],
    listenrun: ['🏃‍♂️', '聽力長跑', (n, b) => `Part 3＋4 連續 ${b.min} 分鐘・練專注力`],
    p3run: ['🏃', 'Part 3 耐力訓練', (n) => `連續 ${n} 組・只播一次`],
    p4run: ['🏃', 'Part 4 耐力訓練', (n) => `連續 ${n} 組・只播一次`],
    p5speed: ['⏱️', 'Part 5 計時快答', (n) => `${n} 題・每題 20 秒`],
    p7pace: ['📰', 'Part 7 配速閱讀', (n) => `約 ${n} 題・每題 1 分鐘`],
    vocab: ['📚', '單字', () => { const v = T.vocabStatus(); return `今日新字 ${v.newCount}/${v.quota}・待複習 ${v.due}`; }],
    part1: ['📷', 'Part 1 看圖描述', () => '6 題'],
    part2: ['🎧', 'Part 2 應答', () => '10 題'],
    part3: ['💬', 'Part 3 對話（可重播、逐句精聽）', (n) => `${n} 組`],
    part4: ['📻', 'Part 4 獨白（可重播、逐句精聽）', (n) => `${n} 組`],
    part5: ['✏️', 'Part 5 句子填空', () => '10 題'],
    part6: ['📄', 'Part 6 短文填空', (n) => `${n} 篇`],
    part7: ['📰', 'Part 7 閱讀', (n) => `約 ${n} 題`],
    dict: ['✍️', '聽寫', () => '6 句'],
    gist: ['🎯', '開場猜情境', (n) => `${n || 10} 題`],
    monster: ['👾', '清錯題怪物', () => `到期 ${T.dueMistakeCount()} 隻`],
    'mini-listening': ['🎧', '聽力小模考', () => '約 26 題・考試模式'],
    'mini-reading': ['📖', '閱讀小模考', () => '約 25 題・計時'],
    mock: ['📝', '完整模擬考', () => '200 題・約 2 小時'],
  };
  const NAME = Object.fromEntries(Object.entries(BLOCKS).map(([k, v]) => [k, v[1]]));
  NAME.daily = '每日挑戰'; NAME.boss = 'Boss 戰';

  const dayMs = 864e5;
  const dnum = (s) => new Date(s + 'T00:00:00').getTime();
  const examDate = () => S().settings.examDate || PLAN.examDate;
  const daysLeft = () => Math.round((dnum(examDate()) - dnum(T.today())) / dayMs);
  const startDate = () => PLAN.start || '2026-12-04';
  const weekNo = () => Math.max(1, Math.floor((dnum(T.today()) - dnum(startDate())) / dayMs / 7) + 1);
  const weekRange = (w) => [T.addDays(startDate(), (w - 1) * 7), T.addDays(startDate(), w * 7 - 1)];
  const md = (d) => `${+d.slice(5, 7)}/${+d.slice(8, 10)}`;
  // 本週的課程（依週數）；超過最後一週就用最後一週
  const weekPlan = () => {
    const ws = PLAN.weeks || [], w = weekNo();
    return ws.find((x) => w >= x.from && w <= x.to) || ws[ws.length - 1] || null;
  };
  const phase = () => {
    const wp = weekPlan();
    if (wp) return { name: wp.phase, goal: wp.theme };
    let p = PLAN.phases[0];
    for (const x of PLAN.phases) if (weekNo() >= x.fromWeek) p = x;
    return p;
  };
  // 今天的菜單：特定日期（模擬考檢查點、考前）優先，其次是本週課程，最後是舊版 days
  const todayPlan = () => {
    const d = (PLAN.dates || {})[T.today()];
    if (d) return d;
    const wp = weekPlan(), dow = new Date().getDay();
    return { blocks: (wp && wp.days[dow]) || (PLAN.days || {})[dow] || [] };
  };
  const menu = () => todayPlan().blocks || [];
  // 單字要「今天的新字都學了＋到期的複習都做完」才算完成
  const done = (mode) => { T.rollTasks(); return mode === 'vocab' ? T.vocabStatus().done : !!S().tasks.done[mode]; };
  const nextCheckpoint = () => Object.entries(PLAN.dates || {}).filter(([d, x]) => x.checkpoint && d >= T.today()).sort()[0];

  // 某模式最近 3 次的正確率
  function recentAcc(mode) {
    const xs = S().log.filter((e) => e.mode === mode).slice(-3);
    const n = xs.reduce((a, e) => a + e.n, 0), c = xs.reduce((a, e) => a + e.c, 0);
    return n ? Math.round((c / n) * 100) : null;
  }

  // 最近一次有專注力曲線的紀錄（聽力長跑／耐力訓練超過 8 分鐘、或有計時的模擬考）
  function lastFocus() {
    const a = S().log.filter((e) => e.curve).map((e) => ({ ts: e.ts, drop: e.drop, len: e.curve.length * 5, what: NAME[e.mode] }));
    const b = S().exams.filter((e) => e.lcurve).map((e) => ({ ts: e.ts, drop: e.ldrop, len: e.lcurve.length * 5, what: e.testId === 'MINI' ? '聽力小模考' : '模擬考' }));
    return [...a, ...b].sort((x, y) => x.ts - y.ts).pop() || null;
  }
  function focusLine() {
    const f = lastFocus();
    if (!f) return '<div class="coach-focus">🧠 專注力：模擬考第 1 回約第 <b>15</b> 分鐘開始掉分（目標：撐完 45 分鐘）</div>';
    return `<div class="coach-focus">🧠 專注力：上次${esc(f.what)}${f.drop != null ? `約第 <b>${f.drop}</b> 分鐘開始掉分` : `<b>${f.len} 分鐘都沒有明顯掉分</b> 👍`}（目標：撐完 45 分鐘）</div>`;
  }

  function card() {
    const left = daysLeft(), ph = phase(), est = T.estimate(), tp = todayPlan(), wp = weekPlan();
    const list = menu(), need = list.filter((b) => !b.optional);
    const n = need.filter((b) => done(b.mode)).length;
    const mins = need.reduce((a, b) => a + (b.min || 0), 0);
    const notes = (wp && wp.notes) || PLAN.notes || [];
    const note = notes.length ? notes[Math.floor(dnum(T.today()) / dayMs) % notes.length] : '';
    const sinceReport = S().log.filter((e) => e.ts > (S().reportAt || 0)).length;
    const cp = nextCheckpoint();
    return `<section class="card coach">
      <div class="coach-hd">
        <div><b>🧭 我的教練</b><small>第 ${weekNo()} 週・${esc(ph.name)}</small></div>
        <div class="coach-count ${left <= 14 ? 'soon' : ''}">${left >= 0 ? `距離考試 <b>${left}</b> 天` : '考試日已過，到 ⚙️ 設定改日期'}</div>
      </div>
      <div class="coach-goal">🎯 本週主題：<b>${esc(ph.goal)}</b>${wp && wp.focus ? `<ul>${wp.focus.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}</div>
      <div class="coach-score">目標 <b>${PLAN.target}</b>・目前粗估 <b>${est.total ?? '—'}</b>${est.total != null && est.total < PLAN.target ? `・還差 ${PLAN.target - est.total}` : ''}${cp ? `<br>🚩 下一個檢查點：${md(cp[0])} ${esc(cp[1].title)}（${Math.round((dnum(cp[0]) - dnum(T.today())) / dayMs)} 天後）` : ''}</div>
      ${focusLine()}
      ${tp.title ? `<div class="coach-day">📌 ${esc(tp.title)}</div>` : ''}
      <div class="tasks-hd"><b>📋 今天的菜單</b><span class="${n === need.length && need.length ? 'all' : ''}">${need.length ? (n === need.length ? '全部完成 🎉' : `${n}/${need.length}・約 ${mins} 分鐘`) : '今天休息'}</span></div>
      ${list.map((b) => {
        const [ic, nm, sub] = BLOCKS[b.mode] || ['•', b.mode, () => ''];
        const ok = done(b.mode), acc = recentAcc(b.mode), goal = (PLAN.goals || {})[b.mode];
        const chip = acc == null ? '' : `<span class="acc-chip ${goal && acc >= goal ? 'hit' : ''}" title="最近 3 次正確率${goal ? `・達標線 ${goal}%` : ''}">${acc}%${goal && acc >= goal ? ' 達標' : ''}</span>`;
        return `<button class="task${ok ? ' done' : ''}${b.optional ? ' opt' : ''}" data-coach="${esc(b.mode)}">
          <span class="t-ic">${ok ? '✅' : ic}</span>
          <span class="t-tx">${b.optional ? '<em>選做</em> ' : ''}${esc(nm)}<small>${esc(sub(b.n, b))}${b.min && b.mode !== 'listenrun' ? `・${b.min} 分` : ''}${b.why ? `｜${esc(b.why)}` : ''}</small></span>
          ${chip}<span class="t-go">${ok ? '' : '›'}</span></button>`;
      }).join('')}
      ${note ? `<div class="coach-note">💡 ${esc(note)}</div>` : ''}
      <div class="coach-foot">
        <button class="btn-secondary" id="coachReport">📤 學習回報${sinceReport ? `<small>（${sinceReport} 回合未回報）</small>` : ''}</button>
        <button class="btn-ghost" id="coachCourse">📚 課程總覽</button>
      </div>
      <div class="coach-ver"><small>計畫 v${PLAN.version}・${esc(PLAN.updated)} 更新</small></div>
    </section>`;
  }

  // 課程總覽：每週主題、重點、檢查點目標
  function course() {
    const cur = weekNo();
    const cps = Object.entries(PLAN.dates || {}).filter(([, x]) => x.checkpoint).sort();
    T.showModal(`<h2>📚 我的 ${PLAN.weeks ? PLAN.weeks[PLAN.weeks.length - 1].to : ''} 週課程</h2>
      <p class="hint" style="text-align:left">${esc(PLAN.summary || '')}</p>
      <div class="course">${(PLAN.weeks || []).map((w) => {
        const [a] = weekRange(w.from), [, b] = weekRange(w.to), on = cur >= w.from && cur <= w.to;
        const wcps = cps.filter(([d]) => d >= a && d <= b);
        return `<div class="cw${on ? ' on' : ''}${cur > w.to ? ' past' : ''}">
          <div class="cw-hd"><b>第 ${w.from}${w.to > w.from ? `–${w.to}` : ''} 週</b><small>${md(a)}–${md(b)}・${esc(w.phase)}</small>${on ? '<span class="pill">本週</span>' : ''}</div>
          <div class="cw-theme">${esc(w.theme)}</div>
          ${w.focus ? `<ul>${w.focus.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}
          ${w.pass ? `<div class="cw-pass">✅ 過關標準：${esc(w.pass)}</div>` : ''}
          ${wcps.map(([d, x]) => `<div class="cw-cp">🚩 ${md(d)} ${esc(x.title)}${x.targets ? `<br><small>目標：${x.targets.map(esc).join('・')}</small>` : ''}</div>`).join('')}
        </div>`;
      }).join('')}</div>
      <button class="btn-primary" data-close>關閉</button>`);
  }

  function run(mode) {
    const b = menu().find((x) => x.mode === mode) || {};
    if (mode === 'mini-listening' || mode === 'mini-reading') return $(mode === 'mini-listening' ? '#miniL' : '#miniR')?.click();
    if (mode === 'mock') return $('#examCard')?.click();
    if (T.MODES[mode]) T.MODES[mode].start({ ...(b.n ? { n: b.n } : {}), ...(mode === 'listenrun' ? { min: b.min } : {}), ...(b.minSec ? { minSec: b.minSec } : {}) });
  }

  function bind() {
    document.querySelectorAll('[data-coach]').forEach((el) => { el.onclick = () => run(el.dataset.coach); });
    const r = $('#coachReport'); if (r) r.onclick = report;
    const c = $('#coachCourse'); if (c) c.onclick = course;
  }

  // ───────────── 學習回報 ─────────────
  const pct = (c, n) => (n ? Math.round((c / n) * 100) : 0);
  function buildReport() {
    const st = S(), since = st.reportAt || 0;
    const logs = st.log.filter((e) => e.ts > since);
    const exams = st.exams.filter((e) => (e.ts || 0) > since);
    const L = [];
    const sinceTxt = since ? new Date(since).toLocaleString('zh-TW', { hour12: false }) : '第一次回報';
    L.push(`【TOEIC Quest 學習回報】${T.today()}`);
    L.push(`距考試 ${daysLeft()} 天（${examDate()}）・第 ${weekNo()} 週 ${phase().name}「${phase().goal}」・計畫 v${PLAN.version}`);
    L.push(`回報範圍：${sinceTxt} 之後`);
    const sum = (xs) => { const n = xs.reduce((a, e) => a + e.n, 0), c = xs.reduce((a, e) => a + e.c, 0), sec = xs.reduce((a, e) => a + (e.sec || 0), 0);
      return `${xs.length} 回合、${n} 題、答對 ${c}（${pct(c, n)}%）、作答時間約 ${Math.round(sec / 60)} 分`; };
    L.push(logs.length ? `本次回報：${sum(logs)}` : `本次回報：上次回報（${sinceTxt}）之後還沒有新的練習`);
    const todays = st.log.filter((e) => e.d === T.today());
    L.push(`今日累計：${sum(todays)}`);

    // 今天菜單完成度
    const list = menu();
    if (list.length) L.push(`今日菜單：${list.map((b) => `${b.optional ? '(選做)' : ''}${NAME[b.mode] || b.mode}${done(b.mode) ? '✅' : '❌'}`).join('、')}`);

    if (logs.length) {
      L.push('', '■ 各回合');
      for (const e of logs) {
        const bits = [`${e.d.slice(5)} ${e.at} ${NAME[e.mode] || e.mode}：${e.c}/${e.n}（${pct(e.c, e.n)}%）`];
        if (e.avg != null) bits.push(`平均 ${e.avg} 秒/題`);
        if (e.slow != null) bits.push(`超時 ${e.slow} 題`);
        if (e.trapQ != null) bits.push(`陷阱題 ${e.trapQ}・掉入 ${e.trap}`);
        if (e.half) bits.push(`前半 ${e.half[0]}/${e.half[1]}・後半 ${e.half[2]}/${e.half[3]}`);
        if (e.blank) bits.push(`沒作答 ${e.blank}`);
        if (e.curve) bits.push(`專注力 ${T.curveText(e.curve)}・掉分點 ${e.drop != null ? `第 ${e.drop} 分` : '無'}`);
        L.push('- ' + bits.join('｜'));
      }
      const wrong = logs.flatMap((e) => e.wrong || []);
      if (wrong.length) {
        L.push('', `■ 錯題（${wrong.length} 題${wrong.length > 25 ? '，列前 25' : ''}）`);
        for (const [id, chose, trap] of wrong.slice(0, 25)) {
          const d = T.describeItem(id);
          if (!d) continue;
          L.push(`- [${d.part}] ${d.q}｜選：${chose ?? '（沒作答）'}｜正解：${d.a}${trap ? `｜陷阱:${trap}` : ''}`);
        }
      }
    }
    if (exams.length) {
      L.push('', '■ 模擬考');
      for (const x of exams) {
        const parts = Object.keys(x.parts).sort().map((p) => `P${p} ${x.parts[p].c}/${x.parts[p].t}`).join('、');
        if (x.lcurve) L.push(`  聽力專注力：${T.curveText(x.lcurve)}・掉分點 ${x.ldrop != null ? `第 ${x.ldrop} 分` : '無'}`);
        L.push(`- ${x.date} ${x.testId === 'MINI' ? '小模考' : x.testId}（${x.mode}）聽 ${x.L ?? '—'}・讀 ${x.R ?? '—'}${x.total != null ? `・總 ${x.total}` : ''}｜${parts}｜作答 ${Object.keys(x.ans || {}).length} 題`);
      }
    }
    L.push('', '■ 目前狀態');
    L.push(`實力分數：${T.PARTS7.map((k) => `${k.replace('part', 'P')} ${T.skillOf(k)}`).join('、')}`);
    const e = T.estimate();
    L.push(`粗估分數：聽 ${e.l ?? '—'}・讀 ${e.r ?? '—'}・總 ${e.total ?? '—'}`);
    const tr = st.traps;
    L.push(`Part 2 陷阱累計：${tr.seen} 題陷阱題，掉入 ${tr.fell} 次（同字 ${tr.same}・相似音 ${tr.sound}・Yes/No ${tr.yesno}）`);
    const vs = T.vocabStatus();
    L.push(`單字：今日新字 ${vs.newCount}/${vs.quota}・錯題來的優先單字還有 ${Object.keys(st.vocabQueue || {}).filter((id) => !st.srs[id]).length} 個・熟練 ${T.masteredCount()}/${T.WORDS.length}・到期待複習 ${vs.due}・錯題怪物 ${Object.keys(st.mistakes).length} 隻（今天到期 ${T.dueMistakeCount()}）`);
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = T.addDays(T.today(), -i), h = st.history[d];
      days.push(`${d.slice(5)} ${h ? `${h.n}題/${pct(h.c, h.n)}%` : '—'}`);
    }
    L.push(`近 7 天：${days.join('、')}`);
    return L.join('\n');
  }

  function report() {
    const text = buildReport();
    T.showModal(`<h2>📤 學習回報</h2>
      <p class="hint" style="text-align:left">複製下面的內容貼給 Claude，教練會依你的成果調整學習計畫（data/plan.js）。</p>
      <textarea class="report-box" id="reportText" readonly>${esc(text)}</textarea>
      <button class="btn-primary" id="copyReport">📋 複製並標記已回報</button>
      <button class="btn-secondary" data-close>關閉</button>`);
    $('#copyReport').onclick = async () => {
      const ta = $('#reportText');
      try { await navigator.clipboard.writeText(text); } catch (e) { ta.select(); document.execCommand('copy'); }
      S().reportAt = Date.now();
      T.save();
      T.toast('✅ 已複製！貼給 Claude 吧');
      $('#copyReport').textContent = '✅ 已複製';
    };
  }

  window.Coach = { card, bind, report, buildReport, course };
})();
