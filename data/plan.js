// 我的學習計畫（教練設定檔）
// 每次回報學習成果後，由 Claude 依結果修改這個檔案：調整每日菜單、題數、重點提醒。
// 程式只讀這裡，不會改它；修改後 push 到 GitHub 就會生效。
window.COACH_PLAN = {
  version: 2,
  updated: '2026-12-04',
  start: '2026-12-04',          // 計畫開始日（算第幾週）
  examDate: '2027-02-27',       // 預計考試日（可在 ⚙️ 設定改）
  target: 750,
  baseline: '2026-12-04 模擬考第 1 回：聽力 52/100（約 265 分）；閱讀做到第 139 題（Part 7 未作答）',

  // 階段：依「距離考試的週數」切換
  phases: [
    { name: '基礎期', fromWeek: 1, goal: '戒掉 Part 2 同音字陷阱、撐完 Part 4、補進階單字' },
    { name: '強化期', fromWeek: 6, goal: 'Part 3/4 細節題換句話說、Part 5 速度與文法題型' },
    { name: '衝刺期', fromWeek: 10, goal: '每週一回完整模擬考，練時間分配與猜題策略' },
  ],

  // 教練重點提醒（首頁顯示）
  notes: [
    'Part 2：選項裡出現跟問句一樣或很像的字，八成是陷阱。正確答案常是反問或「還沒決定」這類間接回答。',
    'Part 4：音檔播之前先讀完三題的題目；一題沒聽到就馬上猜，眼睛移到下一題，不要回頭想。',
    'Part 5：每題 20 秒內決定。看不懂的字先猜，把時間留給 Part 7。',
  ],

  // 修改紀錄
  // v2（2026-12-04）：單字 15 題只花 2 分鐘、正確率 93% → 改 25 個；錯題怪物累積 77 隻（今天到期 62）→ 週二、週四加清錯題
  // 每日菜單（約 30 分鐘）。依星期幾輪替：0=週日 … 6=週六
  // mode 對應 app 裡的練習模式；n = 題數 / 組數 / 字數；why = 為什麼要練
  days: {
    1: [
      { mode: 'p2trap', n: 12, min: 6, why: '模擬考 Part 2 錯 8 題，7 題是同音字陷阱' },
      { mode: 'p4run', n: 3, min: 9, why: 'Part 4 只對 8/30，後段 88–99 題幾乎全錯' },
      { mode: 'vocab', n: 25, min: 4, why: 'Part 5 後半錯在單字與搭配詞' },
      { mode: 'p5speed', n: 10, min: 5, why: '練 20 秒內作答，省時間給 Part 7' },
    ],
    2: [
      { mode: 'p4run', n: 4, min: 12, why: '連續聽 4 組不中斷，練專注力' },
      { mode: 'part3', n: 2, min: 7, why: 'Part 3 只對 22/39' },
      { mode: 'vocab', n: 25, min: 4 },
      { mode: 'monster', min: 6, why: '到期錯題太多（62 隻），先清一輪' },
    ],
    3: [
      { mode: 'p2trap', n: 12, min: 6 },
      { mode: 'p7pace', n: 8, min: 10, why: '模擬考沒做到 Part 7，先熟悉題型和速度' },
      { mode: 'vocab', n: 25, min: 4 },
      { mode: 'p5speed', n: 10, min: 5 },
    ],
    4: [
      { mode: 'p4run', n: 3, min: 9 },
      { mode: 'p2trap', n: 12, min: 6 },
      { mode: 'vocab', n: 25, min: 4 },
      { mode: 'part6', n: 1, min: 5 },
      { mode: 'monster', min: 6 },
    ],
    5: [
      { mode: 'p4run', n: 4, min: 12 },
      { mode: 'p5speed', n: 15, min: 7 },
      { mode: 'vocab', n: 25, min: 4 },
    ],
    6: [
      { mode: 'mini-listening', min: 25, why: '每週一次小模考，看聽力趨勢' },
      { mode: 'vocab', n: 25, min: 4 },
    ],
    0: [
      { mode: 'monster', min: 10, why: '清掉這週累積的錯題' },
      { mode: 'vocab', n: 25, min: 4 },
    ],
  },

  // 各模式的達標線（近 3 次正確率超過就會顯示「可以回報教練升級」）
  goals: { p2trap: 85, p4run: 70, p5speed: 75, p7pace: 70, part3: 70, part6: 70, vocab: 85 },
};
