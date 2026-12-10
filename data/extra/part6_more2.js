// Part 6 短文填空（追加練習第 2 批）
// 以 push 追加在 data/extra/part6_more.js 之後；題目以陣列順序當 ID，新增請加在最後面。
window.PART6.push(...[
  // 1. memo：彈性上班時間試辦
  {
    passage: {
      kind: "memo",
      title: "Memo",
      meta: [["To", "Marketing and Design Staff"], ["From", "Helen Park, Human Resources"], ["Date", "March 3"], ["Subject", "Flexible start time pilot program"]],
      body: "Beginning on April 1, employees in the marketing and design departments {{1}} the option of choosing their own start time between 7:00 and 10:00 A.M. This six-month pilot program is intended to help staff balance their work and personal responsibilities.\n\nEmployees who wish to participate must submit a request form to their manager by March 20. Managers will review each request to make sure that their teams can still {{2}} adequate coverage throughout the day.\n\nAll participants will still be required to work a full eight-hour day, and everyone must be present between 10:00 A.M. and 3:00 P.M. {{3}}, team meetings should be scheduled only within these core hours.\n\nAt the end of the pilot, we will ask participants to complete a short survey. {{4}} If the results are positive, the program may be extended to other departments next year.",
    },
    qs: [
      { o: ["had", "have had", "will have", "were having"], a: 2, type: "grammar", e: "備忘錄日期是 March 3，試辦從 April 1 才開始，是未來的事，用 will have。had、were having 是過去式，have had 表示已經擁有，都與日期矛盾。" },
      { o: ["maintain", "remain", "contain", "pertain"], a: 0, type: "vocab", e: "maintain coverage 是「維持人力配置」的常見搭配，主管要確認團隊整天仍有足夠人手。remain、pertain 是不及物動詞，後面不能直接接受詞；contain「包含」語意不通。" },
      { o: ["However", "Otherwise", "For example", "Therefore"], a: 3, type: "connector", e: "前句說所有人在 10 點到 3 點都必須在場，「因此」會議只能排在這段核心時間，是因果關係，用 Therefore。However 表轉折，但前後並無對比。" },
      { o: ["The survey was sent to all employees last month.", "Their feedback will help us decide whether to continue the program.", "Marketing staff have moved to the fourth floor.", "Please return your parking permits by Friday."], a: 1, type: "insert", e: "前句說試辦結束後會請參加者填問卷，接著說明「他們的意見將幫助我們決定是否繼續」，後句再接「如果結果正面就擴大實施」，前後連貫，Their 指 participants。「上個月已寄出問卷」與「試辦結束後才調查」時間矛盾。" },
    ],
  },
  // 2. notice：快煮壺召回
  {
    passage: {
      kind: "notice",
      title: "Product Recall: Brevia Model K-200 Electric Kettle",
      body: "Brevia Home Appliances is voluntarily recalling its Model K-200 electric kettle, which {{1}} in stores across the country between January and June of this year. In rare cases, the handle can become loose, which may cause the kettle to fall while it is full of hot water. {{2}}\n\nTo find out whether your kettle is affected, check the model number. It is printed on the {{3}} on the bottom of the base, just below the power cord.\n\nAffected customers may return the kettle to any Brevia retailer for a full refund. A receipt is not necessary. {{4}}, they may call our customer service center at 1-800-555-0148 to arrange for a free replacement kettle to be sent to their home.\n\nBrevia is committed to the safety of its customers, and we sincerely apologize for any inconvenience this recall may cause.",
    },
    qs: [
      { o: ["distributed", "was distributed", "has distributed", "distributing"], a: 1, type: "grammar", e: "which 指 the kettle，快煮壺是「被」配銷到各地商店，要用被動語態 was distributed；時間是今年一到六月，用過去式。distributed、has distributed 是主動，表示快煮壺自己去配銷，不合理。" },
      { o: ["The kettle has received excellent reviews for its modern design.", "Production of the kettle will increase next month.", "The handle was redesigned to make the kettle heavier.", "Customers who own this model should stop using it immediately."], a: 3, type: "insert", e: "前句說明把手可能鬆脫、熱水壺掉落的危險，接著提醒「擁有此型號的顧客應立即停止使用」最合理，也自然帶到下一段「如何確認是否受影響」。「下個月增產」與召回的內容矛盾。" },
      { o: ["level", "table", "lever", "label"], a: 3, type: "vocab", e: "型號是印在底座下方的「標籤」上，選 label。level「水平、等級」和 lever「槓桿」是拼字相近的陷阱，意思完全不同。" },
      { o: ["Alternatively", "Consequently", "Similarly", "Nevertheless"], a: 0, type: "connector", e: "前句是第一個選擇「退回商店拿全額退款」，後句是另一個選擇「打電話換一台新的」，表示「或者、另一個選擇是」用 Alternatively。Consequently 表結果、Nevertheless 表讓步，都不合邏輯。" },
    ],
  },
  // 3. email：回覆家具破損客訴
  {
    passage: {
      kind: "email",
      title: "E-mail",
      meta: [["To", "Luis Castillo"], ["From", "Nadia Brooks, Oakhurst Furniture"], ["Date", "October 16"], ["Subject", "RE: Damaged bookshelf"]],
      body: "Dear Mr. Castillo,\n\nThank you for your e-mail of October 14 regarding the bookshelf you ordered from our Web site. We are very sorry that it arrived with a cracked side panel. {{1}}\n\nOur records show that the item {{2}} carefully before it left our warehouse, so the damage most likely occurred during shipping. We have already contacted the delivery company about the problem.\n\nIn the meantime, we have arranged for a replacement panel to be sent to you by express mail. It {{3}} your address by October 21, and it can be attached with the same tools that came with the bookshelf.\n\nIf you would prefer to return the bookshelf instead, we will send a courier to {{4}} it from your home at no charge, and you will receive a full refund.\n\nSincerely,\nNadia Brooks\nCustomer Care, Oakhurst Furniture",
    },
    qs: [
      { o: ["The photos you attached clearly show the damage.", "We are pleased that you are satisfied with your purchase.", "Your order will be shipped once payment is received.", "Our store will be closed for the holiday on October 20."], a: 0, type: "insert", e: "前句說書櫃送達時側板裂開，接著說「您附上的照片清楚顯示了損壞」，延續客訴的話題最自然。「很高興您對商品滿意」與客訴內容矛盾；「付款後才出貨」也不對，因為商品已經送到。" },
      { o: ["inspected", "has inspected", "was inspected", "inspecting"], a: 2, type: "grammar", e: "主詞 the item（商品）是「被」檢查，要用被動語態；離開倉庫是過去的事，所以用 was inspected。inspected、has inspected 是主動，表示商品自己去檢查，不合理。" },
      { o: ["reached", "should reach", "has reached", "reaching"], a: 1, type: "grammar", e: "信件日期是 October 16，零件預計 October 21 才會送到，是未來的事，用 should reach（應該會送達）。reached、has reached 表示已經送到，與日期矛盾；reaching 不能單獨當動詞。" },
      { o: ["attract", "correct", "collect", "select"], a: 2, type: "vocab", e: "退貨時派快遞到府「收取」書櫃，用 collect。attract「吸引」、correct「更正」、select「挑選」都是字尾相似的干擾選項，語意不通。" },
    ],
  },
  // 4. article：物流公司合併
  {
    passage: {
      kind: "article",
      title: "Harlow Freight to Acquire Pinecrest Logistics",
      body: "LEEDS (June 9) — Harlow Freight announced yesterday that it {{1}} Pinecrest Logistics, a regional delivery company based in Sheffield. The deal is expected to be completed by the end of September.\n\nHarlow currently operates more than 300 trucks and serves large retailers across northern England. Pinecrest, {{2}}, specializes in same-day deliveries for small businesses and has a fleet of about 60 vans.\n\nBy combining their operations, the two companies hope to offer customers faster and more flexible service. {{3}}\n\nHarlow's chief executive, Anita Rowe, said that no job cuts are planned. \"Pinecrest's drivers and managers know the local markets extremely well, and their {{4}} will be valuable as we expand into new cities,\" she said. Pinecrest will continue to operate under its own name for at least one year.",
    },
    qs: [
      { o: ["acquired", "has acquired", "had acquired", "will acquire"], a: 3, type: "grammar", e: "後句說交易「預計九月底才完成」，所以收購是未來的事，用 will acquire。acquired、has acquired 都表示已經收購完成，與後文矛盾，要看上下文才能判斷。" },
      { o: ["therefore", "by contrast", "for example", "in addition"], a: 1, type: "connector", e: "前句說 Harlow 規模大、服務大型零售商；這句說 Pinecrest 專做小型企業的當日配送、車隊小，兩者形成對比，用 by contrast。therefore 表因果、for example 表舉例，都不合。" },
      { o: ["They also expect to lower costs by sharing warehouses and vehicles.", "The merger was called off after negotiations failed.", "Shares of both companies are traded in New York.", "Customers were asked to complete a satisfaction survey."], a: 0, type: "insert", e: "前句說兩家公司希望合併後提供更快的服務，接著用 also 補充「也預期共用倉庫和車輛來降低成本」，They 指兩家公司，前後連貫。「談判失敗、合併取消」與整篇文章矛盾。" },
      { o: ["expertise", "expense", "exposure", "expiration"], a: 0, type: "vocab", e: "前面說 Pinecrest 員工很了解當地市場，所以他們的「專業知識」對擴張很有價值，選 expertise。expense「費用」、expiration「到期」是字首相似的陷阱，語意不通。" },
    ],
  },
  // 5. announcement：公司 25 週年晚宴
  {
    passage: {
      kind: "announcement",
      title: "Delmont Insurance Celebrates 25 Years",
      body: "This year marks the 25th anniversary of Delmont Insurance, and we would like all staff to celebrate with us. Since its founding in 2001, Delmont {{1}} from a small office of five people into a company with more than 400 employees in six cities.\n\nThe celebration will take place on Friday, November 14, at the Riverside Grand Hotel, beginning at 6:30 P.M. The evening will include dinner, live music, and a short {{2}} by our founder, Ruth Delmont. {{3}}\n\nFamily members are welcome to join us. Please reply to Jae-won Lim in Human Resources by November 3 to confirm your attendance. Employees {{4}} family members will attend should include their names in the reply so that we can prepare name cards and seating.\n\nWe hope to see you there!",
    },
    qs: [
      { o: ["grows", "is growing", "has grown", "will grow"], a: 2, type: "grammar", e: "Since its founding in 2001「從 2001 年創立至今」，表示從過去持續到現在的變化，要用現在完成式 has grown。grows 是現在簡單式，不能搭配 since。" },
      { o: ["admission", "exhibit", "audience", "address"], a: 3, type: "vocab", e: "address 除了「地址」，也有「演說、致詞」的意思，a short address by our founder 指創辦人的簡短致詞。admission「入場」、audience「聽眾」都不是由創辦人「發表」的東西。" },
      { o: ["The hotel was recently sold to a new owner.", "Awards will also be presented to employees who have been with the company for twenty years or more.", "Tickets for the concert are available at the box office.", "Please submit your expense reports by the end of the month."], a: 1, type: "insert", e: "前句介紹晚宴的節目（晚餐、音樂、致詞），接著用 also 補充「也將頒獎給服務滿 20 年以上的員工」，延續節目內容最連貫。「飯店剛被賣掉」與節目無關；「繳交報帳單」與晚宴無關。" },
      { o: ["who", "whose", "whom", "which"], a: 1, type: "grammar", e: "空格後面是 family members will attend，「員工的家人」要出席，表示所有格關係，用 whose。who 後面應直接接動詞（Employees who will attend），不能再接另一個主詞。" },
    ],
  },
  // 6. notice：系統維護
  {
    passage: {
      kind: "notice",
      title: "Notice to All Staff: Scheduled System Maintenance",
      body: "Our company's e-mail and file-sharing systems will be unavailable from 8:00 P.M. on Saturday, May 17, until 6:00 A.M. on Sunday, May 18, while our servers are being {{1}}. The new equipment will allow the systems to run faster and store more data.\n\nDuring this time, any messages sent to company addresses {{2}} on a backup server and delivered as soon as the work is complete. No e-mails will be lost.\n\nPlease note that you will also be unable to open shared folders from home. {{3}}, if you plan to work over the weekend, we recommend downloading any files you need before Saturday evening.\n\nOnce the work is finished, you may need to restart your computer before logging in. {{4}} We appreciate your patience and cooperation.\n\nInformation Technology Department",
    },
    qs: [
      { o: ["uploaded", "upgraded", "upheld", "uprooted"], a: 1, type: "vocab", e: "後句說新設備會讓系統更快、容量更大，表示伺服器正在「升級」，選 upgraded。uploaded「上傳」是拼字相近的陷阱，伺服器本身不會被上傳。" },
      { o: ["will be stored", "stored", "have stored", "storing"], a: 0, type: "grammar", e: "主詞 messages 是「被」儲存，且維護發生在未來，用未來式被動 will be stored，並與後面的 (will be) delivered 對稱。stored、have stored 是主動，表示信件自己去儲存，不合理。" },
      { o: ["However", "In contrast", "Therefore", "Otherwise"], a: 2, type: "connector", e: "前句說週末無法從家裡開啟共用資料夾，「因此」建議週六晚上前先下載需要的檔案，是因果關係，用 Therefore。However、In contrast 表轉折、對比，前後並無相反。" },
      { o: ["The maintenance was completed ahead of schedule last weekend.", "Visitors must sign in at the front desk.", "All employees will receive new laptops next month.", "If you still have trouble after that, please contact the help desk at extension 2400."], a: 3, type: "insert", e: "前句說完成後可能需要重新開機才能登入，接著說「如果重開後仍有問題，請聯絡技術支援」，after that 指重新開機，前後緊密連接。「上週末已提前完成」與公告的時間矛盾。" },
    ],
  },
  // 7. ad：徵才廣告
  {
    passage: {
      kind: "ad",
      title: "Now Hiring: Customer Support Specialist",
      body: "Lumora Software, a fast-growing provider of accounting software for small businesses, is looking for a customer support specialist to join our team in Taipei. The successful {{1}} will answer customer questions by phone, e-mail, and live chat and help users solve technical problems.\n\nApplicants must have at least two years of experience in customer service and must be {{2}} in both English and Mandarin. {{3}}\n\nWe offer a competitive salary, health insurance, and flexible working hours. {{4}}, all new employees receive four weeks of paid training before they begin handling customer calls on their own.\n\nTo apply, please send your résumé and a short cover letter to jobs@lumorasoft.com by May 15. Only applicants selected for an interview will be contacted.",
    },
    qs: [
      { o: ["employer", "attendant", "participant", "candidate"], a: 3, type: "vocab", e: "The successful candidate「錄取的應徵者」是徵才廣告的固定說法。employer「雇主」身分相反；participant「參加者」用於活動，不用於應徵職位。" },
      { o: ["fluently", "fluency", "fluent", "fluence"], a: 2, type: "grammar", e: "be 動詞後面要接形容詞當補語，be fluent in「精通（某語言）」，選 fluent。fluently 是副詞，不能放在 be 動詞後；fluency 是名詞，be fluency 不合文法。" },
      { o: ["Previous experience with accounting software is a plus but not required.", "The position has already been filled by an internal candidate.", "Customers can download a free trial from our Web site.", "Please call our support line if your software stops working."], a: 0, type: "insert", e: "這段在列出應徵條件，接著補充「有會計軟體經驗是加分但非必要」最連貫。「職位已由內部人選補上」與整則徵才廣告矛盾；其他兩句是給顧客看的內容，不屬於徵才條件。" },
      { o: ["However", "In addition", "As a result", "Instead"], a: 1, type: "connector", e: "前句列出薪資、保險、彈性工時等福利，後句「另外」再提供四週帶薪訓練，是補充關係，用 In addition。However 表轉折、Instead 表取代，都不合語意。" },
    ],
  },
  // 8. review：餐廳老闆回覆評論
  {
    passage: {
      kind: "review",
      title: "Response from the Owner",
      meta: [["Restaurant", "Basil & Thyme"], ["In reply to", "Review by Carla Navarro, ★★★☆☆"]],
      body: "Dear Ms. Navarro,\n\nThank you for taking the time to review Basil & Thyme. We are glad you enjoyed our seafood pasta, and we were {{1}} to read that our servers helped make your birthday dinner special.\n\nWe are sorry, however, that you had to wait almost forty minutes for your main course. {{2}} We know that this is not an excuse, and we have taken steps to make sure it does not happen again.\n\nWe have since hired an additional cook for Friday and Saturday evenings. {{3}}, we have introduced a new ordering system that sends orders from the tables directly to the kitchen.\n\nWe hope you will give us another {{4}} the next time you are in the area. Please ask for me when you visit, and dessert will be on us.\n\nWarm regards,\nPaolo Ricci, Owner",
    },
    qs: [
      { o: ["pleased", "pleasing", "pleasure", "please"], a: 0, type: "grammar", e: "主詞 we 是「感到高興」的人，表示人的感受要用 -ed 形容詞 pleased。pleasing 是「令人愉快的」，用來形容事物；pleasure 是名詞，we were pleasure 不合文法。" },
      { o: ["That evening, two of our kitchen staff were unexpectedly absent.", "We are pleased that your meal was served so quickly.", "Reservations are required for groups of eight or more.", "Our restaurant will close permanently next month."], a: 0, type: "insert", e: "前句為等候四十分鐘道歉，接著說明原因「那晚有兩位廚房員工臨時缺席」，後句「這不是藉口」正好回應這個原因。「餐點很快就上」與等候太久矛盾；「下個月永久歇業」與後文「希望您再次光臨」矛盾。" },
      { o: ["Instead", "Otherwise", "In addition", "In other words"], a: 2, type: "connector", e: "前句是第一項改善措施（多請一位廚師），後句是第二項（新點餐系統），是補充關係，用 In addition。In other words「換句話說」用於重述同一件事，但這兩項措施內容不同。" },
      { o: ["occasion", "change", "choice", "chance"], a: 3, type: "vocab", e: "give someone another chance「再給某人一次機會」是固定搭配。change「改變」是拼字相近的陷阱；occasion、choice 都不和 give … another 搭配成這個意思。" },
    ],
  },
  // 9. letter：供應商調漲價格
  {
    passage: {
      kind: "letter",
      title: "Letter",
      meta: [["To", "Ms. Grace Tan, Purchasing Manager, Sunfield Bakeries"], ["From", "Oakridge Paper Company"], ["Date", "August 1"]],
      body: "Dear Ms. Tan,\n\nFor the past ten years, Oakridge Paper has been proud to supply Sunfield Bakeries with high-quality boxes and bags. Over the last twelve months, however, the cost of raw materials {{1}} by nearly 20 percent, and our shipping costs have also increased.\n\nAfter careful consideration, we have decided to {{2}} our prices by 6 percent, effective October 1. This is the first price change we have made in four years.\n\nWe understand that this change may affect your budget. {{3}}, any orders placed before October 1 will be charged at the current rates. {{4}}\n\nThank you for your continued business. If you have any questions, please do not hesitate to contact your account manager, Kevin Ellis, at 555-0193.\n\nSincerely,\nDiane Ward\nSales Director, Oakridge Paper Company",
    },
    qs: [
      { o: ["rises", "will rise", "has risen", "is risen"], a: 2, type: "grammar", e: "Over the last twelve months「過去十二個月以來」表示一段持續到現在的期間，要用現在完成式 has risen，後句的 have also increased 也是同樣時態。rises 是現在簡單式，is risen 文法錯誤（rise 是不及物動詞，沒有被動）。" },
      { o: ["rise", "raise", "arise", "rouse"], a: 1, type: "vocab", e: "raise 是及物動詞「提高（某物）」，後面接受詞 our prices。rise 是不及物動詞「上升」，不能接受詞，是多益最常考的易混淆字；arise「發生」也不及物。" },
      { o: ["Similarly", "Instead", "Otherwise", "For this reason"], a: 3, type: "connector", e: "前句說「我們了解漲價可能影響您的預算」，「因為這個原因」，十月一日前的訂單仍以原價計算，是因果關係，用 For this reason。Otherwise「否則」、Instead「反而」都不合語意。" },
      { o: ["You may wish to place any large orders before that date.", "The new prices took effect on July 1.", "Our paper is made from 100 percent recycled materials.", "Your last order was delivered to the wrong address."], a: 0, type: "insert", e: "前句說十月一日前下單仍用舊價，接著建議「您可以在那天之前下大量訂單」，that date 指 October 1，前後連貫。「新價格七月一日已生效」與信中 October 1 生效矛盾。" },
    ],
  },
  // 10. email：資安訓練提醒
  {
    passage: {
      kind: "email",
      title: "E-mail",
      meta: [["To", "All Customer Accounts Staff"], ["From", "Owen Fletcher, Training Coordinator"], ["Date", "February 18"], ["Subject", "Reminder: Data security workshop"]],
      body: "Dear team members,\n\nThis is a reminder that the data security workshop will take place this Thursday, February 20, from 2:00 to 4:00 P.M. in Conference Room B. {{1}}\n\nDuring the session, an expert from Cyberline Consulting will explain how to recognize suspicious e-mails and how to create strong passwords. Participants {{2}} a certificate after completing a short quiz at the end of the workshop.\n\nPlease bring your laptop, as several of the practice {{3}} will require you to log in to our system.\n\nA second session will be offered on March 5 for those who are unable to attend this week. {{4}}, seating for that session is limited to twenty people, so please register as soon as possible.\n\nBest regards,\nOwen Fletcher",
    },
    qs: [
      { o: ["The workshop was postponed because of low registration.", "Conference Room B is being renovated this month.", "Thank you for attending last Thursday's session.", "Attendance is required for all employees who handle customer information."], a: 3, type: "insert", e: "前句提醒工作坊的時間地點，接著說明「處理客戶資料的員工都必須參加」最自然，收件人正是客戶帳務部門。「工作坊已延期」、「B 會議室整修中」都與提醒內容矛盾；「感謝參加上週的課程」時間不符。" },
      { o: ["were given", "giving", "will be given", "have given"], a: 2, type: "grammar", e: "信件日期 February 18，工作坊在 February 20，是未來的事；參加者是「被」頒發證書，用未來式被動 will be given。were given 是過去式；have given 是主動，表示參加者給出證書，不合理。" },
      { o: ["exercises", "expenses", "excuses", "extensions"], a: 0, type: "vocab", e: "practice exercises「練習題、實作練習」需要用筆電登入系統，選 exercises。expenses「費用」、excuses「藉口」都是字首相似的干擾選項，語意不通。" },
      { o: ["Therefore", "For example", "However", "As a result"], a: 2, type: "connector", e: "前句說三月五日會再開一場（好消息），後句說名額只有二十人（限制），是轉折關係，用 However。Therefore、As a result 表因果，但「多開一場」並不會造成「名額有限」。" },
    ],
  },
  // 11. memo：辦公室搬遷
  {
    passage: {
      kind: "memo",
      title: "Memo",
      meta: [["To", "All Employees"], ["From", "Thomas Reid, Office Manager"], ["Date", "September 2"], ["Subject", "Office move"]],
      body: "As many of you know, our company {{1}} into a new office at 450 Harbor Avenue next month. The new building is larger than our current one and is only a five-minute walk from the subway station. {{2}}, it has an employee cafeteria and a small fitness room on the ground floor.\n\nThe move will take place over the weekend of October 11. Before then, each employee is responsible for {{3}} his or her personal belongings and files in the boxes provided by the moving company.\n\n{{4}} Please do not attempt to pack them yourself. Each item will be labeled by our IT staff on Thursday, October 9.\n\nLabels for your boxes will be distributed next week. If you have any questions about the move, please contact me at extension 115.",
    },
    qs: [
      { o: ["moved", "is moving", "has moved", "had moved"], a: 1, type: "grammar", e: "句尾有 next month，搬遷是已排定的未來計畫，可用現在進行式 is moving 表示未來。moved、has moved、had moved 都表示已經搬完，與 next month 矛盾。" },
      { o: ["However", "As a result", "Otherwise", "In addition"], a: 3, type: "connector", e: "前句列出新大樓的優點（更大、離捷運近），後句再補充另一個優點（員工餐廳和健身房），用 In addition。As a result 表因果，但大樓近捷運並不會「導致」有餐廳。" },
      { o: ["parking", "packing", "picking", "backing"], a: 1, type: "vocab", e: "把個人物品和文件「裝進」紙箱，用 packing … in the boxes。parking「停車」、picking「挑選」、backing「支持」都是拼字相近的陷阱。" },
      { o: ["Computers and other equipment will be moved by a professional moving company.", "The move was completed ahead of schedule.", "Employees should bring their own lunch on Fridays.", "Our old office has been our home for over fifteen years."], a: 0, type: "insert", e: "後句說「請不要自己打包它們」，them 必須指前面提到的複數物品；「電腦和其他設備將由專業搬家公司搬運」正好提供 them 的對象。「搬遷已提前完成」與 next month 搬家矛盾；其他兩句沒有可讓 them 指涉的設備。" },
    ],
  },
  // 12. webpage：美術館會員
  {
    passage: {
      kind: "webpage",
      title: "Become a Member: Halston Museum of Art",
      body: "Members of the Halston Museum of Art enjoy free {{1}} to all permanent and special exhibitions throughout the year, with no need to wait in line at the ticket counter.\n\nMembers also receive a 10 percent discount at the museum shop and café. In addition, they are invited to special preview evenings before new exhibitions {{2}} to the public.\n\n{{3}} Family memberships, {{4}} cover two adults and up to three children under the age of eighteen, are available for $110 per year. Students and seniors may join for $40.\n\nAll membership fees support the museum's educational programs for local schools. To join, simply complete the online form below, and your membership card will be mailed to you within ten days.",
    },
    qs: [
      { o: ["advice", "excess", "assess", "admission"], a: 3, type: "vocab", e: "free admission to the exhibitions「免費入場參觀展覽」是固定搭配，後面也提到不必在售票口排隊。excess「過量」是 access 的形近陷阱；assess 是動詞「評估」，不能放在 free 後當名詞。" },
      { o: ["open", "opened", "opening", "are opening"], a: 0, type: "grammar", e: "before 引導的時間子句表示未來時，用現在簡單式代替未來式，所以是 before new exhibitions open。opened 是過去式，與「會員受邀參加預展」的一般情況不符；opening 不能當子句的動詞。" },
      { o: ["Thank you for renewing your membership last year.", "Visitors must check large bags at the entrance.", "Individual memberships are available for $60 per year.", "The café menu changes with the seasons."], a: 2, type: "insert", e: "後句開始說明家庭會員 $110、學生和長者 $40，前面先介紹「個人會員每年 $60」最連貫，形成完整的價目說明。「感謝您去年續約」與「成為會員」的招募網頁不符；其他兩句與會費無關。" },
      { o: ["what", "which", "who", "whose"], a: 1, type: "grammar", e: "逗號後的非限定關係子句修飾 Family memberships（物），且關係代名詞在子句中當主詞，用 which。who 只能指人；what 不能引導修飾名詞的關係子句。" },
    ],
  },
  // 13. article：機場快捷公車
  {
    passage: {
      kind: "article",
      title: "New Express Bus to Serve Airport",
      body: "BRIGHTON FALLS (March 2) — The city's transit authority announced on Monday that a new express bus route {{1}} the downtown area with Brighton Falls Airport. Service is scheduled to begin on April 1.\n\nBuses will run every fifteen minutes from 5:00 A.M. to midnight, and the trip is expected to take about 25 minutes. Officials say the route will be especially {{2}} for business travelers and airport employees who work early shifts.\n\nCurrently, the only public transportation to the airport is a train that stops at eleven stations along the way. {{3}}, the trip by train can take more than an hour.\n\nA one-way ticket on the new route will cost $4.50. {{4}} More information, including a full timetable, is available on the transit authority's Web site.",
    },
    qs: [
      { o: ["connected", "has connected", "will connect", "connecting"], a: 2, type: "grammar", e: "後句說服務 April 1 才開始，而報導日期是 March 2，所以公車路線是未來才會連接，用 will connect。connected、has connected 表示已經開通，與後文矛盾；connecting 不能當子句的動詞。" },
      { o: ["conventional", "considerable", "consistent", "convenient"], a: 3, type: "vocab", e: "班次多、車程短，對商務旅客和早班員工特別「方便」，選 convenient。conventional「傳統的」、considerable「相當大的」都是字首 con- 的形近陷阱，語意不通。" },
      { o: ["Nevertheless", "As a result", "Instead", "In contrast"], a: 1, type: "connector", e: "前句說火車沿途要停十一站，「因此」車程可能超過一小時，是因果關係，用 As a result。Nevertheless 表讓步、In contrast 表對比，前後並無相反。" },
      { o: ["The train service to the airport ended last year.", "Construction of the new terminal was completed in 2019.", "Riders with a monthly transit pass will be able to use the service at no extra charge.", "Bus drivers have been on strike since February."], a: 2, type: "insert", e: "前句說明單程票價，接著補充「持月票的乘客可免費搭乘」，同樣是票價資訊，前後連貫。「機場火車去年已停駛」與前文「目前唯一的大眾運輸是火車」矛盾。" },
    ],
  },
]);
