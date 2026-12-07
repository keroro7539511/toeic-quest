// Part 7 追加練習（第 2 批）：單篇 6 組、雙篇 2 組、三篇 1 組（p7:23–p7:31）
window.PART7.push(...[
  // ===== p7:23 單篇：簡訊（intent）零售 =====
  {
    passages: [
      {
        kind: "text",
        title: "Text-message chain",
        messages: [
          ["Felix Grant", "9:02 A.M.", "Nora, the spring window display arrived this morning, but two of the mannequins have cracked arms."],
          ["Nora Kim", "9:05 A.M.", "That's frustrating. Did you take photos of the damage?"],
          ["Felix Grant", "9:06 A.M.", "Yes, and I set the box aside. The supplier's return label is inside."],
          ["Nora Kim", "9:10 A.M.", "Good. The whole display has to be up before the sale starts on Thursday."],
          ["Felix Grant", "9:13 A.M.", "Should I ask Display Works to send replacements by express shipping?"],
          ["Nora Kim", "9:15 A.M.", "I'm already on it."],
          ["Felix Grant", "9:16 A.M.", "Great. In the meantime, I'll start dressing the three mannequins that arrived in good condition."],
          ["Nora Kim", "9:24 A.M.", "Thanks. Display Works just confirmed that the new ones will arrive Wednesday afternoon."]
        ]
      }
    ],
    qs: [
      { q: "At 9:15 A.M., what does Ms. Kim most likely mean when she writes, \"I'm already on it\"?", o: ["She has started contacting the supplier herself.", "She is standing next to the window display.", "She has already finished setting up the display.", "She is checking the photos Mr. Grant took."], a: 0, e: "Mr. Grant 問要不要請 Display Works 快遞補寄，她回「我已經在處理了」，表示她自己已經在聯絡供應商；9:24 她也回報對方確認了到貨時間。on it 不是字面上「站在上面」。", type: "intent" },
      { q: "What will Mr. Grant most likely do next?", o: ["Pick up a package from Display Works", "Take more photos of the damaged items", "Prepare the undamaged mannequins", "Move the sale to a later date"], a: 2, e: "9:16 他說會先開始幫狀況良好的三個假人穿衣布置，所以接下來會處理沒損壞的假人。拍照已經做過了，特賣日期也沒有要改。", type: "infer" }
    ]
  },

  // ===== p7:24 單篇：公告（main / NOT）旅遊 =====
  {
    passages: [
      {
        kind: "notice",
        title: "Notice to Passengers — Westbrook Ferry Terminal",
        body: "From October 2 to November 15, the main building of the Westbrook Ferry Terminal will be closed for renovation. During this time, the ticket office will operate from a temporary booth in Parking Lot B, next to the terminal entrance. The booth will be open daily from 5:30 A.M. to 9:00 P.M.\n\nPassengers are encouraged to purchase tickets in advance on our Web site or through the Westbrook Ferries mobile app. Tickets bought online can be scanned directly at the boarding gate.\n\nPlease note that the terminal café will be closed during the renovation, although vending machines will be available near the waiting area. Passengers traveling with bicycles should board using the south ramp. Ferry departure times will not be affected, but we recommend arriving at least 15 minutes earlier than usual.\n\nWe apologize for any inconvenience and look forward to welcoming you to our updated terminal."
      }
    ],
    qs: [
      { q: "What is the purpose of the notice?", o: ["To announce a new ferry route", "To explain temporary changes at a terminal", "To introduce a new mobile application", "To ask passengers for feedback on a renovation"], a: 1, e: "公告主要說明航站整修期間（10/2–11/15）售票處搬到停車場、咖啡廳關閉、腳踏車改走南側坡道等暫時性的變動。手機 app 只是順帶提到的購票方式。", type: "main" },
      { q: "What is NOT mentioned in the notice?", o: ["Where the temporary ticket booth is located", "How passengers with bicycles should board", "Where passengers can buy snacks", "When the ferry schedule will be reduced"], a: 3, e: "公告明確說 departure times will not be affected，班次並不會減少，所以「班次何時減少」沒有出現。臨時售票亭在 Parking Lot B、腳踏車走南側坡道、可在販賣機買點心都有提到。", type: "not" }
    ]
  },

  // ===== p7:25 單篇：廣告（detail / infer / vocab）活動 =====
  {
    passages: [
      {
        kind: "ad",
        title: "Brightfield Party & Event Rentals",
        body: "Planning a company picnic, a wedding reception, or an outdoor festival? Brightfield has everything you need to make your event a success.\n\nOur weatherproof tents come in five sizes, the largest of which can accommodate up to 200 guests. We also rent folding tables, padded chairs, string lighting, portable stages, and sound systems. New this year: propane patio heaters to keep your guests comfortable on cool evenings.\n\nOur experienced crew will deliver, set up, and take down all equipment, so you can focus on your guests. Delivery is free within 20 miles of our Fairview warehouse on orders over $500.\n\nBook at least 30 days before your event and receive 10 percent off your entire order. Visit www.brightfieldrentals.com or call 555-0148 for a free quote."
      }
    ],
    qs: [
      { q: "How can customers receive a discount?", o: ["By picking up equipment from the warehouse", "By renting more than one tent", "By making a reservation well in advance", "By ordering through the Web site"], a: 2, e: "廣告最後說活動前至少 30 天預訂可享九折，也就是提早預約。免費運送（20 英里內、滿 $500）是另一項優惠，不是折扣；到倉庫自取並沒有提到。", type: "detail" },
      { q: "For whom is the advertisement most likely intended?", o: ["People organizing large gatherings", "Companies selling camping equipment", "Musicians looking for performance venues", "Homeowners who want to buy patio furniture"], a: 0, e: "廣告開頭就提到公司野餐、婚宴、戶外活動，出租帳篷、桌椅、舞台等，對象是籌辦活動的人。是「租」不是「賣」，所以想買家具的屋主不對。", type: "infer" },
      { q: "In the advertisement, the word \"accommodate\" in paragraph 2 is closest in meaning to", o: ["adjust", "hold", "welcome", "provide"], a: 1, e: "the largest of which can accommodate up to 200 guests 是「最大的帳篷可容納 200 人」，accommodate 在這裡是 hold（容納）。welcome 雖然也和招待客人有關，但不是容量的意思。", type: "vocab" }
    ]
  },

  // ===== p7:26 單篇：備忘錄（main / detail / insert）人資 =====
  {
    passages: [
      {
        kind: "memo",
        title: "Memo",
        meta: [["To", "All Tidewell Insurance Staff"], ["From", "Monica Hale, Director of Human Resources"], ["Date", "February 6"], ["Subject", "Flexible start times"]],
        body: "I am pleased to announce that, beginning March 1, employees will be able to choose their own start time between 7:00 A.M. and 10:00 A.M. [1] Regardless of when you arrive, you will still be expected to complete an eight-hour workday, including a one-hour lunch break.\n\nTo make sure that meetings can still be scheduled easily, all employees must be available between 10:00 A.M. and 3:00 P.M. [2] Please note that members of the customer service team are not included in this program, as their hours are based on our telephone coverage schedule.\n\nIf you would like to take part, discuss your preferred start time with your supervisor and then submit the request form on the company intranet by February 20. [3] Once approved, your start time should remain the same for at least three months.\n\nThis program is being introduced on a trial basis. [4] We will review it in June, based on feedback from employees and managers."
      }
    ],
    qs: [
      { q: "What is the purpose of the memo?", o: ["To announce a change in the company's lunch policy", "To ask employees to attend a meeting", "To explain the duties of the customer service team", "To introduce an option regarding working hours"], a: 3, e: "備忘錄宣布 3 月 1 日起員工可以在 7–10 點之間自選上班時間，是介紹與工時相關的新選項。午休一小時只是規定的一部分，並不是改變。", type: "main" },
      { q: "Who is unable to participate in the program?", o: ["Employees who joined the company recently", "Staff who answer customer telephone calls", "Supervisors who schedule meetings", "Workers who started before March 1"], a: 1, e: "第二段說 customer service team 不適用，因為他們的班表是依電話值班安排的，也就是負責接客戶電話的人員。", type: "detail" },
      { q: "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"Requests received after that date will be considered for the following month.\"", o: ["[1]", "[2]", "[3]", "[4]"], a: 2, e: "that date 指的是前一句的申請截止日 February 20，所以放在 [3]，說明逾期申請會延到下個月處理。", type: "insert" }
    ]
  },

  // ===== p7:27 單篇：報導（main / insert / detail / vocab）零售 =====
  {
    passages: [
      {
        kind: "article",
        title: "Hardware Store Builds Loyalty with Weekend Workshops",
        body: "MILLBROOK (September 12) — When a large home-improvement chain opened just outside Millbrook two years ago, many people expected Halvorsen Hardware to close. [1] Instead, the 40-year-old family business has found a new way to attract customers: hands-on classes.\n\nEvery Saturday morning, owner Greta Halvorsen and her staff teach small groups how to complete common household projects, such as fixing a leaky faucet, painting a room, or building a simple bookshelf. [2] Each class costs $15, and participants can apply the full fee toward any purchase made in the store that day.\n\n\"People don't just want to buy a tool,\" Ms. Halvorsen said. \"They want to feel confident using it.\" Since the workshops began, the store has seen a steady increase in weekend visitors, and sales are up 18 percent compared with last year. [3]\n\nMs. Halvorsen now plans to convert a storage area into a second classroom. [4] She is also in talks with Millbrook Community College about offering a certificate course in basic home repair."
      }
    ],
    qs: [
      { q: "What is the article mainly about?", o: ["A local store's successful strategy", "The opening of a home-improvement chain", "A new course at a community college", "The history of a family business"], a: 0, e: "文章重點是 Halvorsen Hardware 面對大型連鎖店競爭，靠週末實作課程吸引顧客、業績成長。連鎖店開幕和社區大學課程都只是背景或後續計畫。", type: "main" },
      { q: "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"This will allow her to hold two sessions at the same time.\"", o: ["[1]", "[2]", "[3]", "[4]"], a: 3, e: "This 指前一句「把儲藏區改成第二間教室」，有兩間教室才能同時開兩堂課，所以放在 [4]。", type: "insert" },
      { q: "What is indicated about the workshop fee?", o: ["It is lower for returning participants.", "It can be used toward store purchases.", "It includes the cost of all materials.", "It will increase when a new classroom opens."], a: 1, e: "第二段說學員可以把 $15 課程費全額抵當天在店內的消費。文中沒提到回流學員優惠、材料費或漲價。", type: "detail" },
      { q: "In the article, the word \"steady\" in paragraph 3 is closest in meaning to", o: ["firm", "calm", "consistent", "sudden"], a: 2, e: "a steady increase 是「穩定持續的成長」，最接近 consistent。firm 是「堅固」、calm 是「平靜」，用在 steady hand 或 steady voice 時才接近；sudden 意思相反。", type: "vocab" }
    ]
  },

  // ===== p7:28 單篇：網頁（detail / NOT / infer）旅遊 =====
  {
    passages: [
      {
        kind: "webpage",
        title: "Stowaway Bags — Luggage Storage near Central Station",
        body: "How it works\nBook a storage spot on our Web site and choose one of our partner shops near Central Station. When you arrive, simply show the booking code on your phone to a staff member, who will attach a security seal to each bag. Pick up your bags anytime during the shop's opening hours.\n\nPrices\nStandard bags and suitcases: $7 per bag per day\nOversized items, such as bicycles, skis, and instruments: $12 per item per day\nEvery bag is insured for up to $1,000 at no extra cost.\n\nCancellations\nBookings can be canceled free of charge up to one hour before your drop-off time.\n\nWhat we can't store\nFor safety reasons, partner shops cannot accept food, cash, jewelry, or any items that are flammable.\n\nOur partner shops include cafés, bookstores, and souvenir shops, so you can drop off your bags, explore the city, and collect them on your way back to the train."
      }
    ],
    qs: [
      { q: "How much would it cost to store one suitcase for two days?", o: ["$7", "$12", "$24", "$14"], a: 3, e: "一般行李箱每件每天 $7，兩天就是 $14。$12 是大型物品（腳踏車、雪板）的一天價格，是陷阱。", type: "detail" },
      { q: "What must customers do when dropping off their bags?", o: ["Show a code on their phone", "Pay an insurance fee", "Fill out a security form", "Lock each bag with a seal"], a: 0, e: "網頁說到店後出示手機上的預約代碼即可；封條是店員幫忙貼的，不是顧客自己上鎖，保險也是免費附贈。", type: "detail" },
      { q: "What is NOT mentioned on the Web page?", o: ["The types of businesses that store the bags", "The deadline for a free cancellation", "Delivery of bags to customers' hotels", "Items that cannot be stored"], a: 2, e: "合作店家類型（咖啡店、書店、紀念品店）、免費取消期限（一小時前）、不能寄放的物品都有提到；送行李到飯店的服務完全沒有出現。", type: "not" },
      { q: "Who would most likely use the service?", o: ["Shop owners who need more storage space", "Travelers who want to sightsee before a train departs", "Commuters who ride bicycles to the station every day", "Musicians who perform at Central Station"], a: 1, e: "最後一段說可以先寄放行李、逛逛城市，回程搭火車時再領取，主要對象是想在搭車前觀光的旅客。腳踏車、樂器只是可寄放的物品種類。", type: "infer" }
    ]
  },

  // ===== p7:29 雙篇：時程表 + 電子郵件（活動）=====
  {
    passages: [
      {
        kind: "schedule",
        title: "Coastal Marketing Summit — Saturday, April 18",
        table: {
          headers: ["Time", "Session", "Speaker", "Room"],
          rows: [
            ["9:00 A.M.", "Keynote: Brands That Listen", "Dr. Amara Fields", "Main Hall"],
            ["10:30 A.M.", "Workshop: Social Media Analytics", "Kenji Moto", "Room B"],
            ["1:00 P.M.", "Workshop: Writing E-mail Campaigns That Get Opened", "Paula Ortiz", "Room C"],
            ["2:30 P.M.", "Workshop: Video Marketing on a Small Budget", "Liam Shah", "Room B"],
            ["4:00 P.M.", "Panel: The Future of Retail Advertising", "Various", "Main Hall"]
          ]
        },
        body: "Workshops require advance registration. Rooms B and C each hold 40 people, and all workshops are currently full."
      },
      {
        kind: "email",
        title: "E-mail",
        meta: [["To", "Daniel Brooks"], ["From", "Paula Ortiz"], ["Date", "April 13"], ["Subject", "My workshop on Saturday"]],
        body: "Dear Mr. Brooks,\n\nI'm afraid I have run into a scheduling problem. My flight from Denver was changed, and it now lands at 12:15 P.M. on Saturday. Since the airport is about 45 minutes from the conference center, I won't be able to start my workshop on time. Would it be possible for me to switch time slots with the other speaker who is presenting in the afternoon? I would be happy to contact that person myself if that would help.\n\nIn addition, my talk will address several real campaign examples, so I will need a projector that can connect to my laptop with an HDMI cable. I would also like a printed handout to be given to every participant. I will e-mail you the file by Wednesday.\n\nThank you for your help.\n\nBest regards,\nPaula Ortiz"
      }
    ],
    qs: [
      { q: "Why did Ms. Ortiz write the e-mail?", o: ["To register for a workshop", "To request a change to the schedule", "To recommend another speaker", "To cancel her travel arrangements"], a: 1, e: "她的班機改到 12:15 才降落，趕不上 1:00 的課，所以寫信請求和另一位下午的講者對調時段，也就是要求更改時程。", type: "main" },
      { q: "With whom does Ms. Ortiz most likely want to change time slots?", o: ["Dr. Amara Fields", "Kenji Moto", "Daniel Brooks", "Liam Shah"], a: 3, e: "她想和「另一位下午的講者」對調。對照時程表，下午另一場工作坊是 2:30 由 Liam Shah 主講，所以是他。這題要結合兩篇。", type: "cross" },
      { q: "How many handouts will most likely be needed for Ms. Ortiz's workshop?", o: ["40", "45", "80", "200"], a: 0, e: "信中說每位學員都要一份講義；時程表註記 Room C 可容納 40 人且工作坊都已額滿，所以約需 40 份。45 是機場到會場的分鐘數，是陷阱。", type: "cross" },
      { q: "In the e-mail, the word \"address\" in paragraph 2 is closest in meaning to", o: ["speak to", "send to", "deal with", "write down"], a: 2, e: "my talk will address several real campaign examples 是「我的演講會探討幾個實際案例」，address 在這裡是 deal with（處理、討論）。send to 是「寄送地址」的聯想陷阱。", type: "vocab" },
      { q: "What does Ms. Ortiz say she will do by Wednesday?", o: ["Contact another speaker", "Purchase an HDMI cable", "Confirm her new flight", "Send a document to Mr. Brooks"], a: 3, e: "第二段最後說她會在週三前把講義檔案寄給 Mr. Brooks。聯絡另一位講者只是「如果有幫助的話」的提議，沒有說週三前做。", type: "detail" }
    ]
  },

  // ===== p7:30 雙篇：徵才廣告 + 電子郵件（人資）=====
  {
    passages: [
      {
        kind: "ad",
        title: "Now Hiring: Front Desk Supervisor — Marlowe Harbor Hotel",
        body: "Marlowe Harbor Hotel, a 220-room waterfront property, is looking for an energetic Front Desk Supervisor to lead a team of eight receptionists.\n\nRequirements:\n- At least three years of experience in hotel guest services\n- At least one year of experience in a supervisory role\n- Ability to work rotating shifts, including weekends and overnight shifts\n- Knowledge of Spanish or Japanese is a plus\n\nWe offer full health insurance, free meals during shifts, and discounted stays at all 14 Marlowe hotels.\n\nTo apply, e-mail your résumé and two letters of reference to careers@marloweharbor.com by June 30. Interviews will be held during the week of July 7."
      },
      {
        kind: "email",
        title: "E-mail",
        meta: [["To", "careers@marloweharbor.com"], ["From", "Rafael Duarte"], ["Date", "June 24"], ["Subject", "Front Desk Supervisor position"]],
        body: "Dear Hiring Manager,\n\nI am writing to apply for the Front Desk Supervisor position advertised on your Web site. For the past five years, I have worked at the front desk of the Seaview Inn, and for the last two years I have served as shift leader, training new staff and handling guest complaints. I grew up in Mexico City, so I am also fluent in Spanish.\n\nI have attached my résumé and a letter of reference from the Seaview Inn's general manager. My second reference, a former supervisor, is traveling overseas until July 2 and has promised to send her letter as soon as she returns.\n\nI would also like to ask about the shift schedule. I am currently taking an evening course in hotel management that ends in August, so I would appreciate knowing how often overnight shifts would be required.\n\nThank you for your consideration.\n\nSincerely,\nRafael Duarte"
      }
    ],
    qs: [
      { q: "What is the main purpose of the e-mail?", o: ["To apply for a job", "To request a reference letter", "To complain about a work schedule", "To book a stay at a hotel"], a: 0, e: "開頭就說 I am writing to apply for the Front Desk Supervisor position，目的是應徵工作。", type: "main" },
      { q: "What is NOT offered to the successful applicant?", o: ["Health insurance", "Meals while working", "Help with moving expenses", "Reduced rates at hotels"], a: 2, e: "廣告列出的福利有健康保險、值班供餐、旗下 14 家飯店住宿折扣；搬家補助沒有提到。", type: "not" },
      { q: "Which preferred qualification does Mr. Duarte have?", o: ["Experience at a waterfront hotel", "Knowledge of a particular language", "A degree in hotel management", "Experience supervising eight people"], a: 1, e: "廣告說懂西班牙文或日文是加分；他在信中說自己西班牙文流利。他的旅館管理課程還沒上完，不是學位。這題要結合兩篇。", type: "cross" },
      { q: "What part of Mr. Duarte's application will most likely arrive after the deadline?", o: ["His résumé", "His course certificate", "His letter from the Seaview Inn", "His second letter of reference"], a: 3, e: "廣告的截止日是 6 月 30 日；他說第二封推薦信的推薦人 7 月 2 日才回國寄出，所以會晚於截止日。履歷和 Seaview Inn 經理的推薦信已經附上。", type: "cross" },
      { q: "Why is Mr. Duarte concerned about the shift schedule?", o: ["He has classes in the evenings.", "He will be traveling overseas in July.", "He prefers not to work on weekends.", "He lives far from Marlowe Harbor Hotel."], a: 0, e: "他說自己正在上晚間的旅館管理課程到 8 月，所以想知道多常要上大夜班。出國到 7 月 2 日的是他的推薦人，不是他本人。", type: "infer" }
    ]
  },

  // ===== p7:31 三篇：發票 + 電子郵件 + 電子郵件（差旅）=====
  {
    passages: [
      {
        kind: "invoice",
        title: "Pinecrest Travel — Invoice #T-5583",
        meta: [["Client", "Lerner Biotech (Traveler: Joanna Reyes)"], ["Date", "October 1"], ["Trip", "Boston to Montreal, October 14–17"]],
        table: {
          headers: ["Item", "Details", "Amount"],
          rows: [
            ["Round-trip flight", "Boston–Montreal, economy", "$420.00"],
            ["Hotel Belvue", "3 nights at $189.00", "$567.00"],
            ["Airport transfer", "Private car, both ways", "$60.00"],
            ["Travel insurance", "Business trip plan", "$35.00"],
            ["Total", "", "$1,082.00"]
          ]
        },
        body: "Changes requested within seven days of departure are subject to a $50 service fee."
      },
      {
        kind: "email",
        title: "E-mail",
        meta: [["To", "Owen Mercer, Pinecrest Travel"], ["From", "Joanna Reyes"], ["Date", "October 10"], ["Subject", "Change to my Montreal trip"]],
        body: "Dear Mr. Mercer,\n\nMy client in Montreal has just moved our meeting to the morning of October 14, so I will need to fly out on October 13 instead. My return date will stay the same, which means I will need four nights of accommodation rather than three. I would prefer to stay at the Hotel Belvue for the whole trip if possible.\n\nAlso, my client has kindly offered to pick me up at the airport and drive me back at the end of my stay, so please cancel the car service.\n\nThank you,\nJoanna Reyes"
      },
      {
        kind: "email",
        title: "E-mail",
        meta: [["To", "Joanna Reyes"], ["From", "Owen Mercer, Pinecrest Travel"], ["Date", "October 10"], ["Subject", "RE: Change to my Montreal trip"]],
        body: "Dear Ms. Reyes,\n\nI have rebooked your outbound flight for the evening of October 13. The new fare is $40 higher than the original one.\n\nUnfortunately, the Hotel Belvue is fully booked on the night of October 13. However, I was able to secure a room for that night at the Belvue Annex, its sister property directly across the street, at the same nightly rate. You will move to the Hotel Belvue on October 14 for the rest of your stay.\n\nAs you requested, I have canceled the car service, and the full amount will be refunded to Lerner Biotech. Please note that our standard service fee will apply to these changes. An updated invoice will be sent to your accounting department tomorrow.\n\nBest regards,\nOwen Mercer"
      }
    ],
    qs: [
      { q: "Why did Ms. Reyes write to Mr. Mercer?", o: ["To complain about a hotel room", "To ask for a refund for her flight", "To change the dates of a trip", "To book a trip for a client"], a: 2, e: "她因為會議提前，要改成 10 月 13 日出發、多住一晚，所以寫信是為了更改行程日期。", type: "main" },
      { q: "Why will Ms. Reyes's company be charged a service fee?", o: ["Because the hotel was fully booked", "Because the changes were requested shortly before departure", "Because a more expensive flight was chosen", "Because the car service was canceled"], a: 1, e: "發票註明出發前七天內更改要收 $50 服務費；她 10 月 10 日來信，原定 10 月 14 日出發，在七天內，所以要收費。這題要結合發票和第二封信。", type: "cross" },
      { q: "How much will be refunded to Lerner Biotech for the canceled service?", o: ["$35.00", "$40.00", "$50.00", "$60.00"], a: 3, e: "第三篇說取消的接送車費會全額退還；對照發票，Airport transfer 是 $60。$40 是機票差價、$50 是服務費，都是陷阱。", type: "cross" },
      { q: "Where will Ms. Reyes stay on the night of October 13?", o: ["At a hotel across from the Hotel Belvue", "At the Hotel Belvue", "At her client's home", "At a hotel near the airport"], a: 0, e: "Mr. Mercer 說 Hotel Belvue 13 日客滿，改訂對面的姊妹館 Belvue Annex，14 日起才搬回 Hotel Belvue。", type: "detail" },
      { q: "In the third e-mail, the word \"secure\" in paragraph 2 is closest in meaning to", o: ["protect", "obtain", "fasten", "guarantee"], a: 1, e: "I was able to secure a room 是「我設法訂到一間房」，secure 在此是 obtain（取得）。protect、fasten 是 secure 的其他字義（保護、固定），放在這裡不通。", type: "vocab" }
    ]
  }
]);
