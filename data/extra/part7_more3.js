// Part 7 追加練習（第 3 批）：單篇 6 組、雙篇 2 組、三篇 1 組（p7:32–p7:40）
window.PART7.push(...[
  // ===== p7:32 單篇：公告（社區圖書館活動）=====
  {
    passages: [
      {
        kind: "announcement",
        title: "Fernhill Public Library — Tech Help Tuesdays",
        body: "Starting February 3, Fernhill Public Library will offer Tech Help Tuesdays, free one-on-one sessions for residents who need help using smartphones, tablets, and laptops. Volunteers from Fernhill Community College's computer science program will be available in the Media Room from 4:00 P.M. to 7:00 P.M. every Tuesday.\n\nEach session lasts 30 minutes. Because space is limited, patrons are asked to reserve a time at the front desk or by calling 555-0182. Please bring your own device, fully charged, along with any passwords you may need. Please note that volunteers cannot repair damaged equipment or install software that you have not purchased."
      }
    ],
    qs: [
      { q: "What is the purpose of the announcement?", o: ["To recruit volunteers from a local college", "To introduce a new free service", "To announce the opening of a Media Room", "To advertise discounted laptops"], a: 1, e: "公告開頭說圖書館將推出免費的一對一 3C 使用協助，目的是介紹新服務。志工來自當地大學，但不是在招募志工。", type: "main" },
      { q: "What is indicated about the sessions?", o: ["They are led by library staff.", "They are held twice a week.", "They last half an hour each.", "They include equipment repairs."], a: 2, e: "Each session lasts 30 minutes，也就是半小時。帶領者是大學志工而非館員；每週二一次；公告明說不修理損壞設備。", type: "detail" }
    ]
  },

  // ===== p7:33 單篇：收據（餐廳）=====
  {
    passages: [
      {
        kind: "receipt",
        title: "Olive & Ember Trattoria — Receipt",
        meta: [["Date", "February 14"], ["Table", "12"], ["Party size", "8"], ["Server", "Paolo"]],
        table: {
          headers: ["Item", "Qty", "Amount"],
          rows: [
            ["Margherita pizza", "2", "$28.00"],
            ["Mushroom risotto", "3", "$51.00"],
            ["Grilled sea bass", "2", "$48.00"],
            ["Fresh lemonade", "8", "$32.00"],
            ["Subtotal", "", "$159.00"],
            ["Service charge (15%)", "", "$23.85"],
            ["Total", "", "$182.85"]
          ]
        },
        body: "A 15% service charge is automatically added for parties of eight or more.\n\nThank you for dining with us! Present this receipt on your next visit before March 31 to receive a free dessert of your choice."
      }
    ],
    qs: [
      { q: "Why was a service charge added to the bill?", o: ["The group was large.", "The meal was served on a holiday.", "Drinks were ordered.", "The customers used a private room."], a: 0, e: "收據下方說明八人以上自動加收 15% 服務費，而這桌 Party size 是 8，所以是因為人數多。點了飲料只是「提到但不是答案」。", type: "detail" },
      { q: "What can the customers receive on a future visit?", o: ["A discount on drinks", "A complimentary dessert", "A free pizza", "A waived service charge"], a: 1, e: "3 月 31 日前再次光臨出示收據可獲得免費甜點；complimentary 就是「免費招待的」。", type: "detail" }
    ]
  },

  // ===== p7:34 單篇：線上聊天（製造業／供應商，intent）=====
  {
    passages: [
      {
        kind: "chat",
        title: "Kessler Components — Production Team Chat",
        messages: [
          ["Andrea Holm", "2:32 P.M.", "The shipment of aluminum housings from Treva Metals didn't arrive this morning. Line 3 can only keep running until noon tomorrow with what we have."],
          ["Victor Nguyen", "2:35 P.M.", "I just spoke with Treva. A machine at their plant broke down, so the order won't ship until Thursday."],
          ["Andrea Holm", "2:36 P.M.", "That means two days of downtime for Line 3. Do we have any other options?"],
          ["Grace Ibe", "2:39 P.M.", "Dalton Alloys supplied us last year when Treva had a similar problem. Their quality was fine, but they charge about ten percent more."],
          ["Andrea Holm", "2:40 P.M.", "Can they deliver by tomorrow morning?"],
          ["Grace Ibe", "2:41 P.M.", "I've already got their sales manager on the other line."],
          ["Andrea Holm", "2:42 P.M.", "Great. If they can, order 500 units to cover us until Thursday. Victor, please let Treva know we'll be reducing our order."],
          ["Victor Nguyen", "2:44 P.M.", "Will do."]
        ]
      }
    ],
    qs: [
      { q: "At 2:41 P.M., what does Ms. Ibe most likely mean when she writes, \"I've already got their sales manager on the other line\"?", o: ["She is too busy to discuss the problem now.", "She is checking with the supplier at the moment.", "She has already placed an order with Dalton Alloys.", "She wants Ms. Holm to speak to the manager."], a: 1, e: "Ms. Holm 問對方明早能否送貨，她回答「我已經在另一條線上和他們的業務經理通話」，表示正在向供應商確認。接著 Ms. Holm 才說「如果可以就下單」，所以還沒下單。", type: "intent" },
      { q: "Why will the shipment from Treva Metals be delayed?", o: ["A delivery truck was in an accident.", "An order form contained an error.", "A piece of equipment stopped working.", "The price of aluminum increased."], a: 2, e: "Victor 說 Treva 工廠的一台機器故障（broke down），換句話說就是設備停止運作。漲價 10% 是另一家供應商的情況。", type: "detail" },
      { q: "What is indicated about Dalton Alloys?", o: ["It has supplied the company before.", "It is located near the Kessler plant.", "It charges less than Treva Metals.", "It cannot deliver until Thursday."], a: 0, e: "Grace 說去年 Treva 出問題時 Dalton Alloys 曾供貨給他們，所以以前合作過。它的價格是「貴」約一成，不是比較便宜。", type: "infer" }
    ]
  },

  // ===== p7:35 單篇：顧客評論（科技產品，vocab）=====
  {
    passages: [
      {
        kind: "review",
        title: "Customer Review — Brevo HomeCam 2",
        meta: [["Rating", "4 out of 5 stars"], ["Reviewer", "Daniel Ortiz"], ["Date", "March 3"]],
        body: "I bought the Brevo HomeCam 2 to keep an eye on my small bakery after hours. Setup took less than ten minutes: I simply downloaded the app, scanned a code on the camera, and connected it to my wireless network. The picture is sharp, even at night, and motion alerts arrive on my phone within seconds.\n\nMy only complaint concerns storage. The camera saves just 24 hours of video for free. To keep recordings for 30 days, you must subscribe to the Brevo Cloud plan at $4 per month, and the box does not clearly mention this. Still, after two months of use, I would recommend this camera to other business owners."
      }
    ],
    qs: [
      { q: "Why did Mr. Ortiz buy the product?", o: ["To monitor his business", "To record cooking videos", "To replace a broken phone", "To test a wireless network"], a: 0, e: "keep an eye on my small bakery after hours 就是下班後監看自己的店，也就是 monitor his business。烘焙坊只是他的店，不是要拍料理影片。", type: "detail" },
      { q: "What does Mr. Ortiz complain about?", o: ["The setup process is complicated.", "The images are unclear at night.", "Longer video storage requires an extra fee.", "Motion alerts arrive too slowly."], a: 2, e: "他唯一的抱怨是儲存空間：免費只存 24 小時，要存 30 天得每月付 $4 訂閱。安裝很快、夜間畫面清楚、通知幾秒就到，都是優點。", type: "detail" },
      { q: "In the review, the word \"sharp\" in paragraph 1 is closest in meaning to", o: ["sudden", "pointed", "intelligent", "clear"], a: 3, e: "The picture is sharp 指畫面「清晰」。sharp 也有「尖的（pointed）」「聰明的」「急遽的」等意思，但形容畫面時是 clear。", type: "vocab" }
    ]
  },

  // ===== p7:36 單篇：報導（不動產／租約，句子插入）=====
  {
    passages: [
      {
        kind: "article",
        title: "Old Textile Mill to Become Shops and Offices",
        body: "HARLOW (May 12) — The former Whitcombe Textile Mill on Canal Street, empty for nearly fifteen years, will soon have new occupants. Brightstone Properties announced on Monday that it has signed lease agreements with four businesses for the building's ground floor, which is being converted into retail space. [1]\n\nAmong the new tenants are a bicycle shop, a coffee roaster, and a children's bookstore. The fourth, Marla's Kitchen, a restaurant now located on Pine Avenue, will relocate there in September. \"Our current space has only 30 seats,\" said owner Marla Diaz. \"The mill gives us room for 80, plus an outdoor patio along the canal.\" [2]\n\nThe upper three floors will be leased as offices. According to Brightstone spokesperson Kevin Ashby, roughly 40 percent of that space has already been reserved, mostly by small technology firms. [3] Office leases run for a minimum of three years, and tenants who commit to five years will receive their first two months rent-free.\n\nRenovation work is expected to be completed by the end of August. [4] Brightstone will host an open house for prospective tenants on June 7."
      }
    ],
    qs: [
      { q: "What is the article mainly about?", o: ["The reuse of an old building", "The closing of a textile company", "A restaurant's new menu", "The growth of technology firms in Harlow"], a: 0, e: "整篇在講空置 15 年的舊紡織廠改建成店面和辦公室並招租，也就是舊建築再利用。科技公司只是承租者之一。", type: "main" },
      { q: "What is indicated about Marla's Kitchen?", o: ["It will open a second location.", "It will be able to seat more customers.", "It is owned by Brightstone Properties.", "It has been in business for fifteen years."], a: 1, e: "店主說現址只有 30 個座位，搬到舊廠後可容納 80 人，所以能接待更多客人。它是「搬遷」不是開分店；fifteen years 是工廠空置的時間。", type: "detail" },
      { q: "What will some office tenants receive?", o: ["A free parking space", "Discounted renovation work", "A shorter minimum lease", "Two months without paying rent"], a: 3, e: "簽五年約的承租者前兩個月免租金（rent-free）。最短租期是三年，並沒有提供更短的租期。", type: "detail" },
      { q: "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"The company expects the remaining office units to be filled by the end of the year.\"", o: ["[1]", "[2]", "[3]", "[4]"], a: 2, e: "the remaining office units（剩下的辦公空間）要接在「已有約 40% 的辦公空間被預訂」之後，所以放在 [3]。", type: "insert" }
    ]
  },

  // ===== p7:37 單篇：信件（帳單／財務，句子插入）=====
  {
    passages: [
      {
        kind: "letter",
        title: "Letter",
        meta: [["From", "Customer Accounts Department, Northvale Electric"], ["To", "Ms. Priya Raman, 418 Elm Court, Danford"], ["Date", "October 2"]],
        body: "Dear Ms. Raman,\n\nWe are writing to inform you of changes to the way Northvale Electric bills its residential customers. Beginning January 1, you will receive a bill every month instead of every two months. [1] Monthly billing will make each payment smaller and easier to plan for.\n\nIn addition, paper bills will be replaced by electronic statements for customers who have registered an e-mail address with us. Our records show that you have not yet done so. [2] If you would like to switch to electronic statements, you may add your e-mail address through our Web site at any time.\n\nCustomers who enroll in automatic payment before December 15 will receive a one-time credit of $10 on their first monthly bill. [3] You can enroll at www.northvale-electric.com/autopay or by calling our customer service center, which is open weekdays from 8:00 A.M. to 6:00 P.M.\n\n[4] Thank you for being a valued Northvale Electric customer.\n\nSincerely,\nCustomer Accounts Department\nNorthvale Electric"
      }
    ],
    qs: [
      { q: "What is the purpose of the letter?", o: ["To request an overdue payment", "To announce an increase in electricity rates", "To confirm a new e-mail address", "To explain upcoming billing changes"], a: 3, e: "信一開頭就說要通知帳單方式的改變（改為每月寄送、改電子帳單），並沒有提到漲價或催繳。", type: "main" },
      { q: "How can Ms. Raman receive a credit?", o: ["By signing up for automatic payment", "By paying her bill early", "By registering an e-mail address", "By calling before 8:00 A.M."], a: 0, e: "12 月 15 日前申請自動扣款可得一次 $10 的抵扣額（credit）。登記 e-mail 只是改收電子帳單，沒有回饋。", type: "detail" },
      { q: "What is NOT mentioned in the letter?", o: ["The date monthly billing will begin", "A way to enroll in automatic payment", "The hours of a customer service center", "The amount of Ms. Raman's most recent bill"], a: 3, e: "每月帳單 1 月 1 日開始、可上網或打電話申請自動扣款、客服時間平日 8 點到 6 點都有寫；信中沒有提到她上一期帳單的金額。", type: "not" },
      { q: "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong?\n\"Therefore, you will continue to receive your bills by mail.\"", o: ["[1]", "[2]", "[3]", "[4]"], a: 1, e: "前一句說她還沒登記 e-mail，「因此」會繼續收到紙本郵寄帳單，接著才說若想改電子帳單可上網登記，所以放在 [2]。", type: "insert" }
    ]
  },

  // ===== p7:38 雙篇：手冊 + 電子郵件（不動產／辦公室租賃）=====
  {
    passages: [
      {
        kind: "brochure",
        title: "Linden Court Business Suites — Spaces Available",
        body: "Located two blocks from Fairview Station, Linden Court offers fully furnished office suites with high-speed Internet, a shared kitchen, and 24-hour security. All leases include cleaning service twice a week. Free parking is available to tenants of suites larger than 50 square meters.\n\nThe minimum lease is 12 months. A security deposit equal to two months' rent is due at signing. To arrange a tour, contact leasing agent Sofia Brandt at sbrandt@lindencourt.com.",
        table: {
          headers: ["Suite", "Size", "Floor", "Monthly Rent"],
          rows: [
            ["2A", "35 sq. m", "2", "$1,400"],
            ["3C", "48 sq. m", "3", "$1,850"],
            ["4B", "62 sq. m", "4", "$2,300"],
            ["5A", "90 sq. m", "5", "$3,200"]
          ]
        }
      },
      {
        kind: "email",
        title: "E-mail",
        meta: [["From", "Hiroshi Tanaka <htanaka@tanakaaccounting.com>"], ["To", "Sofia Brandt <sbrandt@lindencourt.com>"], ["Date", "January 20"], ["Subject", "Office space inquiry"]],
        body: "Dear Ms. Brandt,\n\nI run a small accounting firm that is moving from Westbrook to Fairview this spring. We have five employees, and I estimate that we need at least 55 square meters. Because two of my staff members drive to work from outside the city, parking is essential for us.\n\nOur budget for rent is $2,500 per month. I would like to see the suite that meets these needs on Thursday afternoon, if possible. I would also like to know whether a lease could begin on April 1 instead of March 1, as our current lease does not end until the end of March.\n\nBest regards,\nHiroshi Tanaka\nTanaka Accounting"
      }
    ],
    qs: [
      { q: "According to the brochure, what is NOT included with every lease at Linden Court?", o: ["Furniture", "Cleaning service", "Free parking", "Internet access"], a: 2, e: "家具、網路、每週兩次清潔所有租約都有；免費停車只限 50 平方公尺以上的套房，不是每個租戶都有。", type: "not" },
      { q: "What is the main purpose of the e-mail?", o: ["To arrange to view a property", "To complain about a parking space", "To cancel a lease agreement", "To apply for an accounting job"], a: 0, e: "Mr. Tanaka 說明需求後，希望週四下午去看符合條件的套房，主要目的是安排看房。他是會計事務所老闆，不是來應徵會計工作。", type: "main" },
      { q: "Which suite will Mr. Tanaka most likely be shown?", o: ["Suite 2A", "Suite 3C", "Suite 4B", "Suite 5A"], a: 2, e: "要結合兩篇：至少 55 平方公尺、需要停車（50 平方公尺以上才有）、預算 $2,500 以內，只有 62 平方公尺、月租 $2,300 的 4B 符合。5A 夠大但超出預算。", type: "cross" },
      { q: "If Mr. Tanaka leases the suite, how much will he most likely pay as a security deposit?", o: ["$2,300", "$4,600", "$5,000", "$6,400"], a: 1, e: "手冊說押金是兩個月租金；他最可能租 4B（月租 $2,300），所以押金是 $4,600。$5,000 是用他的預算算的陷阱。", type: "cross" },
      { q: "What is indicated about Tanaka Accounting?", o: ["It has offices in several cities.", "It plans to hire more staff in April.", "It has worked with Ms. Brandt before.", "Its current lease ends at the end of March."], a: 3, e: "信中說目前的租約到三月底才結束，所以希望新租約從 4 月 1 日開始。文中沒有提到擴編或與 Ms. Brandt 合作過。", type: "detail" }
    ]
  },

  // ===== p7:39 雙篇：發票 + 電子郵件（製造業供應商／帳務）=====
  {
    passages: [
      {
        kind: "invoice",
        title: "Corwin Packaging Supply — Invoice #58314",
        meta: [["Bill to", "Haldane Foods, 22 Mill Road, Brixton"], ["Order number", "HF-2207"], ["Invoice date", "June 4"], ["Payment due", "July 4"]],
        table: {
          headers: ["Item", "Qty", "Unit Price", "Amount"],
          rows: [
            ["Shipping boxes, large", "1,200", "$0.85", "$1,020.00"],
            ["Shipping boxes, small", "2,000", "$0.40", "$800.00"],
            ["Packing tape (case of 36 rolls)", "6", "$54.00", "$324.00"],
            ["Recyclable paper fill (roll)", "10", "$28.00", "$280.00"],
            ["Subtotal", "", "", "$2,424.00"],
            ["Delivery", "", "", "$120.00"],
            ["Total due", "", "", "$2,544.00"]
          ]
        },
        body: "Delivery is free on orders over $2,500, not including delivery charges. Customers who pay within 10 days of the invoice date receive a 2% discount. Questions about this invoice may be sent to billing@corwinpack.com."
      },
      {
        kind: "email",
        title: "E-mail",
        meta: [["From", "Owen Reilly <oreilly@haldanefoods.com>"], ["To", "billing@corwinpack.com"], ["Date", "June 6"], ["Subject", "Invoice #58314"]],
        body: "To whom it may concern:\n\nWe received order HF-2207 yesterday, and thank you for the quick delivery. However, when our warehouse staff checked the shipment against your invoice, they found that only four cases of packing tape were included. Your driver explained that the remaining tape is temporarily out of stock and will be delivered separately next week.\n\nSince we have not received all of the tape, I would appreciate it if you could remove the missing cases from this invoice and bill us for them once they arrive. We plan to make our payment on June 12, so I would be grateful to receive a revised invoice before then.\n\nAll other items arrived in excellent condition.\n\nOwen Reilly\nPurchasing Manager, Haldane Foods"
      }
    ],
    qs: [
      { q: "Why was Haldane Foods charged for delivery?", o: ["It requested express shipping.", "Its order did not exceed a certain amount.", "It is located outside the delivery area.", "It placed its order after a deadline."], a: 1, e: "發票註明訂單超過 $2,500 才免運，而這筆小計只有 $2,424，所以要付運費。", type: "detail" },
      { q: "Why did Mr. Reilly write the e-mail?", o: ["To request a corrected bill", "To report damaged items", "To place an additional order", "To complain about a late delivery"], a: 0, e: "他請對方把還沒送到的膠帶從發票上刪掉，並在付款前寄修正後的發票。他說其他物品狀況良好、也感謝快速送貨，所以不是抱怨損壞或延遲。", type: "main" },
      { q: "By how much will the revised invoice most likely be reduced?", o: ["$54.00", "$120.00", "$324.00", "$108.00"], a: 3, e: "要結合兩篇：發票上訂了 6 箱膠帶、每箱 $54，信中說只收到 4 箱，缺的 2 箱共 $108 要先刪除。$324 是 6 箱的全額。", type: "cross" },
      { q: "What is suggested about Haldane Foods' planned payment?", o: ["It will be made after the due date.", "It will include a refund of the delivery fee.", "It will qualify for a discount.", "It will be sent by mail."], a: 2, e: "發票日期是 6 月 4 日，10 天內付款可享 2% 折扣；Mr. Reilly 打算 6 月 12 日付款，在 10 天內，所以能拿到折扣。", type: "cross" },
      { q: "In the e-mail, the word \"checked\" in paragraph 1, line 2, is closest in meaning to", o: ["compared", "marked", "stopped", "paid"], a: 0, e: "checked the shipment against your invoice 是「把貨物和發票逐項比對」，所以是 compared。check 也有「打勾（mark）」「阻止（stop）」等意思，但這裡不適用。", type: "vocab" }
    ]
  },

  // ===== p7:40 三篇：手冊 + 電子郵件 + 問卷（科技產品／餐廳）=====
  {
    passages: [
      {
        kind: "brochure",
        title: "TableTap Tablet Ordering — Choose Your Plan",
        body: "Let diners browse your menu, order, and pay right from their table. Every plan includes menu setup by our design team and free software updates.\n\nAdditional tablets can be added to any plan for $8 per tablet per month.",
        table: {
          headers: ["Plan", "Tablets Included", "Monthly Fee", "Features"],
          rows: [
            ["Starter", "5", "$79", "Ordering and payment"],
            ["Plus", "12", "$149", "Ordering, payment, and sales reports"],
            ["Premium", "25", "$249", "All Plus features and menus in multiple languages"]
          ]
        }
      },
      {
        kind: "email",
        title: "E-mail",
        meta: [["From", "Leah Kim <leah@saffronbowl.com>"], ["To", "support@tabletap.com"], ["Date", "April 18"], ["Subject", "Account 30418 — two questions"]],
        body: "Hello,\n\nMy restaurant, Saffron Bowl, has been using TableTap since February. We have 15 tables, so we chose the Plus plan and pay for three additional tablets. Our staff and customers are very happy with the system overall.\n\nI have two questions. First, one of our tablets fell off a table last weekend, and its screen is now cracked. Is a replacement covered under our plan? Second, a growing number of our customers are tourists from Japan and Korea. Is there any way to offer our menu in their languages without changing our current plan?\n\nThank you,\nLeah Kim\nOwner, Saffron Bowl"
      },
      {
        kind: "survey",
        title: "TableTap Customer Satisfaction Survey",
        meta: [["Business", "Saffron Bowl"], ["Completed by", "Leah Kim"], ["Date", "July 2"]],
        table: {
          headers: ["Category", "Rating"],
          rows: [
            ["Ease of setup", "Excellent"],
            ["Customer support", "Good"],
            ["Tablet durability", "Fair"],
            ["Value for money", "Good"]
          ]
        },
        body: "Comments: Since we changed plans in May, our international guests have been ordering much more easily, and our sales have risen. The support team answered my questions quickly. However, we have now had two cracked screens, so I hope future tablets will be built to last longer."
      }
    ],
    qs: [
      { q: "According to the brochure, what is included in every plan?", o: ["Sales reports", "Menu setup", "Menus in multiple languages", "Extra tablets"], a: 1, e: "手冊說每個方案都包含設計團隊的菜單設定和免費軟體更新。銷售報表從 Plus 才有，多國語言菜單只有 Premium。", type: "detail" },
      { q: "How much did Saffron Bowl most likely pay TableTap per month in April?", o: ["$149", "$197", "$249", "$173"], a: 3, e: "要結合手冊與信件：Plus 方案每月 $149，信中說另外加購 3 台平板，手冊寫加購每台每月 $8，所以是 $149 + $24 = $173。$197 是誤加 6 台的陷阱。", type: "cross" },
      { q: "What problem does Ms. Kim mention in her e-mail?", o: ["A tablet was damaged.", "Her bill was incorrect.", "Menu updates were slow.", "A payment was not processed."], a: 0, e: "她說有一台平板從桌上掉落、螢幕破裂，也就是設備受損。信中沒有提到帳單錯誤。", type: "detail" },
      { q: "What most likely happened in May?", o: ["Saffron Bowl reduced the number of its tablets.", "Saffron Bowl signed a one-year contract.", "Saffron Bowl began using the Premium plan.", "Saffron Bowl hired more staff."], a: 2, e: "要結合三篇：只有 Premium 提供多國語言菜單；問卷說五月換方案後外國客人點餐更方便，可推知改用了 Premium。", type: "cross" },
      { q: "Which aspect of TableTap was Ms. Kim least satisfied with?", o: ["Ease of setup", "Customer support", "Value for money", "Tablet durability"], a: 3, e: "問卷中平板耐用度只得 Fair，是最低分；評語也說已經有兩台螢幕破裂，希望耐用一點。", type: "detail" }
    ]
  }
]);
