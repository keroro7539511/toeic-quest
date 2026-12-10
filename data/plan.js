// 我的學習計畫（教練設定檔）
// 每次回報學習成果後，由 Claude 依結果修改這個檔案：調整每週課程、每日菜單、題數、重點提醒。
// 程式只讀這裡，不會改它；修改後 push 到 GitHub 就會生效。
//
// 修改紀錄
// v1（2026-12-04）：依模擬考第 1 回排出第一版每日菜單
// v2（2026-12-04）：單字 15 → 25 個；週二、週四加清錯題
// v3（2026-12-04）：改成 12 週課程。依目前成果：
//   - Part 4 錯的 7 題有 4 題是主旨／目的／身分題，前後半正確率差不多（2/6、3/6）→ 問題是抓主旨，不是體力 → 每週加「開場猜情境」
//   - Part 5 計時快答平均 8.8 秒、只對 8/15 → 太急，錯在詞性和商用字 → 提醒用滿 20 秒、強化期加量
//   - 單字 93%、6.4 秒/題 → 25 → 30 個
//   - 錯題怪物 77 隻 → 每週 4–5 天固定清
//   - 檢查點：12/26 模擬考第 2 回、1/23 第 3 回、2/13 重考第 1 回
// v4（2026-12-04）：單字改成「每天 10 個新字＋到期複習全部做完」（約 8 分鐘），每天都排；其他項目微調讓平日維持約 30 分鐘
// v5（2026-12-04）：模擬考聽力從第 15 分鐘開始掉分（Q1–40 七成，Q41–50 三成，Q71–100 約三成）→ 新增「聽力長跑」
//   每週拉長：12 → 18 → 25 → 32 → 40 分鐘；第 5–8 週拆成 5–6、7–8 兩段；提醒加入恍神時的應對方法
// v6（2026-12-07，第 1 次回報）：Part 2 陷阱 92%、0 次掉入 → 只留週三；開場猜情境 70% → 週一加到 15 題、週五取代陷阱特訓；
//   Part 5 平均 9 秒只對 60% → 第 1–4 週每題前 8 秒鎖選項；耐力訓練加「錯的組用逐句精聽重做」；週末兩天沒練，待確認週末時間
// v7（2026-12-10，第 2 次回報）：3 天只練 43 題、單字 3 天沒做 → 每天菜單第一項改成單字，加「沒時間時的最低限度」；
//   聽力長跑第 5–10 分鐘掉到 50% → 第 3–4 週先拉到 15 分鐘（原 18）；Part 2 陷阱 18 題 0 次掉入 → 改選做；
//   錯題怪物 84 隻到期 → 清錯題改成先出最早到期的
// v8（2026-12-11）：週末比較難排 → 週六、週日只留約 15 分鐘（單字＋一項短練習），長跑和小模考改成週末選做；
//   第 7–8 週週二長跑 25 → 32 分鐘、第 9–11 週週三長跑 35 分鐘，把週日的長跑移到平日
window.COACH_PLAN = {
  version: 8,
  updated: '2026-12-11',
  start: '2026-12-04',          // 第 1 週從這天開始（每週 7 天）
  examDate: '2027-02-27',       // 預計考試日（可在 ⚙️ 設定改）
  target: 750,
  baseline: '2026-12-04 模擬考第 1 回：聽力 52/100（約 265 分）；閱讀做到第 139 題。新版粗估約 490（聽 275・讀 215）',
  summary: '從目前約 490 分到 750 分要進步約 260 分。平日每天 30 分鐘、12 週大約 45 小時，照一般進步速度比較可能到 600–650；週末只排約 15 分鐘，每週約 3 小時；想衝 750，週末有空就把「選做」做掉。每次練完按「學習回報」貼給 Claude，課程會依成果調整。',

  // 課程：from/to 是第幾週；days 依星期幾（0=週日 … 6=週六）
  weeks: [
    {
      from: 1, to: 2, phase: '基礎期', theme: '聽力急救：開場抓主旨＋Part 2 陷阱',
      focus: [
        'Part 4 錯的題目多半是「目的／主旨／聽眾是誰」→ 答案在開頭一兩句',
        '專注力：模擬考從第 15 分鐘開始掉分 → 週二、五、日「聽力長跑」12 分鐘',
        'Part 2 陷阱已經穩了（12 題 0 次掉入），改成每週三維持一次',
        'Part 5 前 8 秒選項先鎖住：先看空格前後，判斷是詞性、時態、介系詞還是單字題',
      ],
      pass: '陷阱特訓 ≥ 85%・開場猜情境 ≥ 80%・Part 4 耐力 ≥ 55%',
      notes: [
        '「How did … go?」問的是結果怎麼樣，不是用什麼方法：答案會是「很順利」「客戶要改提案」，不是 By taxi。',
        '沒時間的日子至少做「單字＋一項聽力」約 15 分鐘，不要整天空白：連續不斷比一次做很多更有效。',
        'Who are the listeners? 聽開頭的稱呼和場合：「Welcome, students」「as new members of our team」。What is being advertised? 答案常在第一句的問句或產品名，例如「Tired of slow downloads?」就是網路服務。',
        '耐力訓練錯的組，一定要按「錯的組用逐句精聽重做」：你 12/4 和 12/7 碰到同一組 Part 4，三題選了一樣的錯答案。',
        'Part 3/4 第一題幾乎都在問主旨、地點或身分：開頭兩句一定要專心聽。',
        'Part 2 正確答案常是反問、「我不確定」、「已經處理了」這類間接回答。',
        'Part 5 先看空格前後：前面是 the／a／所有格 → 名詞；修飾動詞 → 副詞。',
        '聽力恍神了就馬上猜完這一組、眼睛移到下一組題目：放掉 1 組，不要賠上 3 組。',
        '每組之間唸題目的時間：深呼吸一次、看下一組的三個題目，等於重新開機。',
        '練聽力時手機放別的房間；偶爾用喇叭練，考場不是戴耳機。',
      ],
      days: {
        1: [
          { mode: 'vocab', min: 8 },
          { mode: 'gist', n: 15, min: 4, why: '練開頭兩句抓主旨' },
          { mode: 'p4run', n: 5, min: 6 },
          { mode: 'p5speed', n: 15, min: 5, why: '前 8 秒選項鎖住：先判斷題型再選', minSec: 8 },
          { mode: 'monster', min: 5 },
        ],
        2: [
          { mode: 'vocab', min: 8 },
          { mode: 'listenrun', min: 12, why: '12/8 長跑：前 5 分鐘 87%、第 5–10 分鐘掉到 50%，先練撐過 12 分鐘' },
          { mode: 'gist', n: 10, min: 3 },
          { mode: 'monster', min: 5 },
        ],
        3: [
          { mode: 'vocab', min: 8 },
          { mode: 'p2trap', n: 12, min: 4, optional: true, why: '陷阱題連續 18 題沒掉入，改成選做維持手感' },
          { mode: 'p4run', n: 5, min: 6 },
          { mode: 'p7pace', n: 8, min: 8, why: '模擬考沒做到 Part 7，先熟悉題型' },
          { mode: 'monster', min: 5 },
        ],
        4: [
          { mode: 'vocab', min: 8 },
          { mode: 'gist', n: 10, min: 3 },
          { mode: 'p4run', n: 5, min: 6 },
          { mode: 'part6', n: 1, min: 4 },
          { mode: 'p5speed', n: 15, min: 5, minSec: 8, why: '前 8 秒選項鎖住：先判斷題型再選' },
        ],
        5: [
          { mode: 'vocab', min: 8 },
          { mode: 'listenrun', min: 12 },
          { mode: 'gist', n: 10, min: 3 },
          { mode: 'p5speed', n: 10, min: 4, minSec: 8, why: '前 8 秒選項鎖住：先判斷題型再選' },
        ],
        6: [
          { mode: 'vocab', min: 8 },
          { mode: 'gist', n: 10, min: 3 },
          { mode: 'mini-listening', min: 15, optional: true, why: '有空再做：看聽力趨勢' },
        ],
        0: [
          { mode: 'vocab', min: 8 },
          { mode: 'monster', min: 6 },
          { mode: 'listenrun', min: 12, optional: true },
        ],
      },
    },
    {
      from: 3, to: 4, phase: '基礎期', theme: 'Part 3/4 細節題＋閱讀配速',
      focus: [
        '細節題會換句話說：錄音說 a refund，選項可能寫 money back',
        'Part 7 先看題目再回文章找答案，一題 1 分鐘',
        '12/26 第一個檢查點：完整模擬考第 2 回，200 題全部寫完',
        '聽力長跑先拉到 15 分鐘（12 分鐘後半段能穩定 7 成再加長）',
      ],
      pass: 'Part 3/4 耐力 ≥ 60%・Part 7 配速 ≥ 65%',
      notes: [
        '細節題的答案通常照錄音順序出現：第 1 題在前段、第 3 題在後段。',
        'Part 7 問 NOT true 的題目最花時間，先跳過，最後再回來。',
        '看到 Look at the graphic，先看圖表有哪些欄位，錄音會講「另一欄」的資訊。',
        '聽力恍神了就馬上猜完這一組、眼睛移到下一組題目：放掉 1 組，不要賠上 3 組。',
        '每組之間唸題目的時間：深呼吸一次、看下一組的三個題目，等於重新開機。',
        '練聽力時手機放別的房間；偶爾用喇叭練，考場不是戴耳機。',
      ],
      days: {
        1: [
          { mode: 'vocab', min: 8 },
          { mode: 'p4run', n: 6, min: 7 },
          { mode: 'gist', n: 10, min: 3 },
          { mode: 'p5speed', n: 15, min: 5, minSec: 8, why: '前 8 秒選項鎖住：先判斷題型再選' },
          { mode: 'p7pace', n: 8, min: 8 },
        ],
        2: [
          { mode: 'vocab', min: 8 },
          { mode: 'listenrun', min: 15 },
          { mode: 'monster', min: 5 },
        ],
        3: [
          { mode: 'vocab', min: 8 },
          { mode: 'p2trap', n: 12, min: 4, optional: true, why: '陷阱題連續 18 題沒掉入，改成選做維持手感' },
          { mode: 'p4run', n: 6, min: 7 },
          { mode: 'p7pace', n: 10, min: 10 },
        ],
        4: [
          { mode: 'vocab', min: 8 },
          { mode: 'p3run', n: 5, min: 7 },
          { mode: 'p5speed', n: 15, min: 5, minSec: 8, why: '前 8 秒選項鎖住：先判斷題型再選' },
          { mode: 'part6', n: 1, min: 4 },
          { mode: 'monster', min: 5 },
        ],
        5: [
          { mode: 'vocab', min: 8 },
          { mode: 'listenrun', min: 15 },
          { mode: 'p5speed', n: 10, min: 4, minSec: 8, why: '前 8 秒選項鎖住：先判斷題型再選' },
        ],
        6: [
          { mode: 'vocab', min: 8 },
          { mode: 'gist', n: 10, min: 3 },
          { mode: 'mini-reading', min: 20, optional: true, why: '有空再做：練閱讀時間分配' },
        ],
        0: [
          { mode: 'vocab', min: 8 },
          { mode: 'monster', min: 6 },
          { mode: 'listenrun', min: 15, optional: true },
        ],
      },
    },
    {
      from: 5, to: 6, phase: '強化期', theme: 'Part 5 文法與速度＋長篇閱讀',
      focus: [
        'Part 5 錯在詞性和商用字（occurred、proceed、consecutive）：先判斷詞性再看意思',
        'Part 7 多篇閱讀：先看題目，標出要對照的兩篇',
        '聽力維持手感：每天至少一段耐力訓練',
        '聽力長跑 25 分鐘',
      ],
      pass: 'Part 5 計時 ≥ 70%・Part 7 配速 ≥ 70%・耐力訓練 ≥ 65%',
      notes: [
        'Part 5 四個選項長得很像（同字根不同詞性）→ 文法題，看空格位置；意思都不同 → 單字題，看前後文。',
        '多篇閱讀每組有 1–2 題要同時看兩篇才答得出來，題目裡出現兩篇的關鍵字就是這種題。',
        '時態題先找時間詞：next month → 未來式、since 2019 → 現在完成式。',
        '聽力恍神了就馬上猜完這一組、眼睛移到下一組題目：放掉 1 組，不要賠上 3 組。',
        '每組之間唸題目的時間：深呼吸一次、看下一組的三個題目，等於重新開機。',
        '練聽力時手機放別的房間；偶爾用喇叭練，考場不是戴耳機。',
      ],
      days: {
        1: [
          { mode: 'vocab', min: 8 },
          { mode: 'p5speed', n: 20, min: 7 },
          { mode: 'p4run', n: 5, min: 6 },
          { mode: 'p7pace', n: 10, min: 10 },
        ],
        2: [
          { mode: 'vocab', min: 8 },
          { mode: 'listenrun', min: 25 },
        ],
        3: [
          { mode: 'vocab', min: 8 },
          { mode: 'p2trap', n: 12, min: 4, optional: true, why: '陷阱題連續 18 題沒掉入，改成選做維持手感' },
          { mode: 'p4run', n: 5, min: 6 },
          { mode: 'p7pace', n: 12, min: 12 },
        ],
        4: [
          { mode: 'vocab', min: 8 },
          { mode: 'p3run', n: 5, min: 7 },
          { mode: 'p5speed', n: 20, min: 7 },
          { mode: 'part6', n: 1, min: 4 },
          { mode: 'monster', min: 5 },
        ],
        5: [
          { mode: 'vocab', min: 8 },
          { mode: 'p4run', n: 6, min: 7 },
          { mode: 'p7pace', n: 12, min: 12 },
          { mode: 'gist', n: 10, min: 3 },
        ],
        6: [
          { mode: 'vocab', min: 8 },
          { mode: 'p5speed', n: 10, min: 4 },
          { mode: 'mini-listening', min: 15, optional: true },
          { mode: 'mini-reading', min: 20, optional: true },
        ],
        0: [
          { mode: 'vocab', min: 8 },
          { mode: 'monster', min: 6 },
          { mode: 'listenrun', min: 25, optional: true },
        ],
      },
    },
    {
      from: 7, to: 8, phase: '強化期', theme: 'Part 5 文法與速度＋長篇閱讀',
      focus: [
        'Part 5 錯在詞性和商用字（occurred、proceed、consecutive）：先判斷詞性再看意思',
        'Part 7 多篇閱讀：先看題目，標出要對照的兩篇',
        '聽力維持手感：每天至少一段耐力訓練',
        '1/23 第二個檢查點：完整模擬考第 3 回',
        '聽力長跑 32 分鐘',
      ],
      pass: 'Part 5 計時 ≥ 70%・Part 7 配速 ≥ 70%・耐力訓練 ≥ 65%',
      notes: [
        'Part 5 四個選項長得很像（同字根不同詞性）→ 文法題，看空格位置；意思都不同 → 單字題，看前後文。',
        '多篇閱讀每組有 1–2 題要同時看兩篇才答得出來，題目裡出現兩篇的關鍵字就是這種題。',
        '時態題先找時間詞：next month → 未來式、since 2019 → 現在完成式。',
        '聽力恍神了就馬上猜完這一組、眼睛移到下一組題目：放掉 1 組，不要賠上 3 組。',
        '每組之間唸題目的時間：深呼吸一次、看下一組的三個題目，等於重新開機。',
        '練聽力時手機放別的房間；偶爾用喇叭練，考場不是戴耳機。',
      ],
      days: {
        1: [
          { mode: 'vocab', min: 8 },
          { mode: 'p5speed', n: 20, min: 7 },
          { mode: 'p4run', n: 5, min: 6 },
          { mode: 'p7pace', n: 10, min: 10 },
        ],
        2: [
          { mode: 'vocab', min: 8 },
          { mode: 'listenrun', min: 32, why: '接近整份聽力的 70%（從週日移到平日）' },
        ],
        3: [
          { mode: 'vocab', min: 8 },
          { mode: 'p2trap', n: 12, min: 4, optional: true, why: '陷阱題連續 18 題沒掉入，改成選做維持手感' },
          { mode: 'p4run', n: 5, min: 6 },
          { mode: 'p7pace', n: 12, min: 12 },
        ],
        4: [
          { mode: 'vocab', min: 8 },
          { mode: 'p3run', n: 5, min: 7 },
          { mode: 'p5speed', n: 20, min: 7 },
          { mode: 'part6', n: 1, min: 4 },
          { mode: 'monster', min: 5 },
        ],
        5: [
          { mode: 'vocab', min: 8 },
          { mode: 'p4run', n: 6, min: 7 },
          { mode: 'p7pace', n: 12, min: 12 },
          { mode: 'gist', n: 10, min: 3 },
        ],
        6: [
          { mode: 'vocab', min: 8 },
          { mode: 'p5speed', n: 10, min: 4 },
          { mode: 'mini-listening', min: 15, optional: true },
          { mode: 'mini-reading', min: 20, optional: true },
        ],
        0: [
          { mode: 'vocab', min: 8 },
          { mode: 'monster', min: 6 },
          { mode: 'listenrun', min: 32, optional: true },
        ],
      },
    },
    {
      from: 9, to: 11, phase: '衝刺期', theme: '整回考試節奏與時間分配',
      focus: [
        '聽力 45 分鐘不分心：連續耐力訓練拉長到 6–8 組',
        '閱讀 75 分鐘：Part 5＋6 控制在 20 分鐘內，其餘全給 Part 7',
        '最後 5 分鐘沒寫完的題目全部先猜',
        '2/13 第三個檢查點：重考模擬考第 1 回',
        '聽力長跑 40 分鐘＝整份聽力的長度',
      ],
      pass: '耐力訓練 ≥ 70%・Part 7 配速 ≥ 75%',
      notes: [
        '考試時一題卡住超過 1 分鐘就先猜、做記號，往下走。',
        '聽力題目播完就立刻看下一組題目，不要回頭想上一題。',
        '閱讀先做單篇，多篇放最後；分數一樣，單篇比較快。',
        '聽力恍神了就馬上猜完這一組、眼睛移到下一組題目：放掉 1 組，不要賠上 3 組。',
        '每組之間唸題目的時間：深呼吸一次、看下一組的三個題目，等於重新開機。',
        '練聽力時手機放別的房間；偶爾用喇叭練，考場不是戴耳機。',
      ],
      days: {
        1: [
          { mode: 'vocab', min: 8 },
          { mode: 'p3run', n: 6, min: 8 },
          { mode: 'p4run', n: 6, min: 7 },
          { mode: 'p5speed', n: 20, min: 7 },
        ],
        2: [
          { mode: 'vocab', min: 8 },
          { mode: 'p7pace', n: 15, min: 15 },
          { mode: 'part6', n: 2, min: 8 },
        ],
        3: [
          { mode: 'vocab', min: 8 },
          { mode: 'listenrun', min: 35, why: '每週一天長跑日：接近整份聽力 45 分鐘（從週日移到平日）' },
        ],
        4: [
          { mode: 'vocab', min: 8 },
          { mode: 'p5speed', n: 20, min: 7 },
          { mode: 'p7pace', n: 15, min: 15 },
        ],
        5: [
          { mode: 'vocab', min: 8 },
          { mode: 'p4run', n: 8, min: 10 },
          { mode: 'p3run', n: 6, min: 8 },
          { mode: 'monster', min: 5 },
        ],
        6: [
          { mode: 'vocab', min: 8 },
          { mode: 'p5speed', n: 10, min: 4 },
          { mode: 'mini-listening', min: 15, optional: true },
          { mode: 'mini-reading', min: 20, optional: true },
        ],
        0: [
          { mode: 'vocab', min: 8 },
          { mode: 'monster', min: 6 },
          { mode: 'listenrun', min: 40, optional: true, why: '整份聽力 45 分鐘的長度' },
        ],
      },
    },
    {
      from: 12, to: 12, phase: '衝刺期', theme: '考前調整：保持手感、不熬夜',
      focus: [
        '每天輕量練習維持手感',
        '清掉剩下的錯題怪物',
        '考前一天不做新題，早點睡',
      ],
      notes: [
        '考試當天提早到考場，先聽點英文暖耳朵。',
        '答錯不倒扣，每一題都要填。',
        '聽力恍神了就馬上猜完這一組、眼睛移到下一組題目：放掉 1 組，不要賠上 3 組。',
        '每組之間唸題目的時間：深呼吸一次、看下一組的三個題目，等於重新開機。',
        '練聽力時手機放別的房間；偶爾用喇叭練，考場不是戴耳機。',
      ],
      days: {
        1: [
          { mode: 'vocab', min: 8 },
          { mode: 'gist', n: 10, min: 3 },
          { mode: 'p4run', n: 4, min: 5 },
          { mode: 'p5speed', n: 10, min: 4 },
          { mode: 'monster', min: 5 },
        ],
        2: [
          { mode: 'vocab', min: 8 },
          { mode: 'listenrun', min: 25 },
        ],
        3: [
          { mode: 'vocab', min: 8 },
          { mode: 'p2trap', n: 12, min: 4, optional: true, why: '陷阱題連續 18 題沒掉入，改成選做維持手感' },
          { mode: 'p4run', n: 4, min: 5 },
          { mode: 'monster', min: 5 },
        ],
        4: [
          { mode: 'vocab', min: 8 },
          { mode: 'p5speed', n: 15, min: 5 },
          { mode: 'part6', n: 1, min: 4 },
          { mode: 'p7pace', n: 8, min: 8 },
        ],
        5: [
          { mode: 'vocab', min: 8 },
          { mode: 'p3run', n: 4, min: 6 },
          { mode: 'p4run', n: 4, min: 5 },
          { mode: 'monster', min: 5 },
        ],
        6: [
          { mode: 'vocab', min: 8 },
          { mode: 'gist', n: 10, min: 3 },
          { mode: 'mini-listening', min: 15, optional: true },
          { mode: 'mini-reading', min: 20, optional: true },
        ],
        0: [
          { mode: 'vocab', min: 8 },
          { mode: 'monster', min: 6 },
        ],
      },
    },
  ],

  // 特定日期（優先於每週菜單）：checkpoint = 檢查點，會顯示在首頁和課程總覽
  dates: {
    '2026-12-04': { title: '今天的練習已經完成，12 週課程明天正式開始', blocks: [{ mode: 'p4run', n: 4, min: 6 }, { mode: 'p5speed', n: 15, min: 5 }, { mode: 'vocab', min: 8 }] },
    '2026-12-26': { checkpoint: true, title: '檢查點 1：完整模擬考第 2 回', targets: ['聽力 ≥ 300', 'Part 2 ≥ 19/25', 'Part 4 ≥ 12/30', '200 題全部作答'], blocks: [{ mode: 'mock', min: 120, why: '找 2 小時不被打擾的時間，一次考完' }] },
    '2026-12-27': { title: '檢討昨天的模擬考：到模擬考大廳點「詳解」，把錯題看過一遍', blocks: [{ mode: 'monster', min: 8 }, { mode: 'vocab', min: 8 }] },
    '2027-01-23': { checkpoint: true, title: '檢查點 2：完整模擬考第 3 回', targets: ['聽力 ≥ 340', '閱讀 ≥ 270', '總分 ≥ 610'], blocks: [{ mode: 'mock', min: 120, why: '找 2 小時不被打擾的時間，一次考完' }] },
    '2027-01-24': { title: '檢討昨天的模擬考：到模擬考大廳點「詳解」，把錯題看過一遍', blocks: [{ mode: 'monster', min: 8 }, { mode: 'vocab', min: 8 }] },
    '2027-02-13': { checkpoint: true, title: '檢查點 3：重考模擬考第 1 回', targets: ['總分 ≥ 680（重考會偏高，看完扣 30 分估實力）', '聽力 Part 4 ≥ 20/30'], blocks: [{ mode: 'mock', min: 120, why: '跟 12/4 的第一次比較進步多少' }] },
    '2027-02-14': { title: '檢討昨天的模擬考，最後兩週只補弱點', blocks: [{ mode: 'monster', min: 8 }, { mode: 'vocab', min: 8 }] },
    '2027-02-26': { title: '考前一天：不做新題，早點睡', blocks: [{ mode: 'gist', n: 10, min: 3, optional: true }, { mode: 'vocab', min: 8, optional: true }] },
    '2027-02-27': { title: '考試日，加油！答錯不倒扣，每一題都要填', blocks: [] },
  },

  newWordsPerDay: 10,

  // 各模式的達標線（近 3 次正確率超過會顯示「達標」）
  goals: { p2trap: 85, p3run: 65, p4run: 60, p5speed: 75, p7pace: 70, gist: 80, part3: 70, part6: 70, vocab: 85, listenrun: 65 },

  // 舊版相容：沒有 weeks 時用這裡
  phases: [{ name: '基礎期', fromWeek: 1, goal: '' }],
  days: {},
};
