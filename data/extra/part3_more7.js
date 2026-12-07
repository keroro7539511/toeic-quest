// Part 3 追加練習（第 7 批）：25 組對話（p3:125–p3:149）
window.PART3.push(...[
  {
    lines: [
      ["W", "Excuse me, is this where I catch the shuttle to the Grandview Convention Center? I'm attending the medical equipment expo."],
      ["M", "Yes, it is, but the shuttle just left. They run every forty minutes, so the next one isn't until 11:15 A.M."],
      ["W", "Oh, no. My presentation starts at 11:30. I don't think I'll make it in time."],
      ["M", "In that case, I'd recommend taking a taxi. The taxi stand is just outside baggage claim, at door six, and the ride takes about fifteen minutes."],
      ["W", "Thanks. I'll do that. Do you know if the drivers here accept credit cards?"],
      ["M", "Most of them do, but you might want to check with the driver before you get in."],
    ],
    qs: [
      { q: "Where most likely are the speakers?", o: ["At a convention center", "At an airport", "At a car rental agency", "At a medical clinic"], a: 1, e: "男子提到 baggage claim（行李提領處）和計程車招呼站 → 兩人在機場。convention center 是女子要去的地方，medical 來自 medical equipment expo，都是提到但不是答案。" },
      { q: "Why is the woman concerned?", o: ["She may be late for a presentation", "She lost her conference badge", "The expo has been canceled", "She missed her flight"], a: 0, e: "下一班接駁車 11:15 才來，而她的簡報 11:30 開始，她說 I don't think I'll make it in time → 擔心簡報遲到。" },
      { q: "What does the man suggest?", o: ["Calling the convention center", "Waiting for the next shuttle", "Taking a different form of transportation", "Paying with cash"], a: 2, e: "男子說 I'd recommend taking a taxi → 改搭另一種交通工具。taxi 被換句話說成 a different form of transportation；等下一班接駁車正是他不建議的。" },
    ],
  },
  {
    lines: [
      ["M", "Hi, Grace. I'm registering our team for the Pacific Marketing Forum in Vancouver. Are you still planning to go?"],
      ["W", "Yes, but I can't stay for all three days. We have the quarterly review with Hollis Foods on Friday, and I have to be back for it."],
      ["M", "So you'll attend on Wednesday and Thursday only? That's fine. Did you want to sign up for the hands-on workshop, too? It's on Friday afternoon."],
      ["W", "No, I'll have to skip that one. By the way, our department gets reimbursed for registration fees, right?"],
      ["M", "Yes, but you need to submit the receipt to accounting within thirty days, or the request won't be approved."],
    ],
    graphic: { kind: "table", title: "Pacific Marketing Forum: Registration Rates", headers: ["Registration Type", "Price"], rows: [["Full Conference (3 days)", "$450"], ["Full Conference + Workshop", "$600"], ["Two-Day Pass", "$320"], ["One-Day Pass", "$180"]] },
    qs: [
      { q: "Why can't the woman attend the entire conference?", o: ["She is going on vacation", "She has to train new staff", "She has a meeting with a client", "The registration deadline has passed"], a: 2, e: "她說星期五要和 Hollis Foods 開季度檢討會 → 和客戶有會議。quarterly review with Hollis Foods 被改寫成 a meeting with a client。" },
      { q: "Look at the graphic. How much will the woman's registration cost?", o: ["$180", "$320", "$450", "$600"], a: 1, e: "她只參加星期三和星期四兩天，也不參加工作坊 → 對照表格是 Two-Day Pass，$320。$450 是三天全程，$600 含工作坊，都不符合。" },
      { q: "What does the man remind the woman to do?", o: ["Book a hotel room early", "Get approval from a manager", "Register for a workshop", "Submit a document within a time limit"], a: 3, e: "男子說要在三十天內把收據交給會計部 → 在期限內繳交文件。receipt 被改寫成 a document，within thirty days 改成 within a time limit。" },
    ],
  },
  {
    lines: [
      ["W", "Okay, the launch of our new frozen meal line is six weeks away. Where are we on the advertising campaign?"],
      ["M", "The video ads for social media are finished. But I just heard that the billboard space on Route Nine that we wanted has already been booked by another company."],
      ["M2", "I talked to the agency this morning. They offered us two spots near Central Station instead. Thousands of commuters pass by there every day."],
      ["W", "That could work even better for us. How does the price compare?"],
      ["M2", "It's about fifteen percent higher, but they'll include a month of free digital signs inside the station."],
      ["W", "All right. Kevin, could you forward me the agency's proposal? I'd like to show it to the director before we sign anything."],
    ],
    qs: [
      { q: "What product is being advertised?", o: ["A transportation service", "A line of frozen meals", "A social media app", "A kitchen appliance"], a: 1, e: "開頭女子說 the launch of our new frozen meal line → 冷凍餐系列。Central Station、social media 都是對話中出現的字，但不是要宣傳的產品。" },
      { q: "What problem does the man mention?", o: ["A video ad has not been finished", "An agency has raised its prices", "An advertising location is unavailable", "A product launch has been delayed"], a: 2, e: "男子說 Route Nine 的看板位置已經被別家公司訂走 → 廣告地點無法使用。影片廣告其實已經完成；價格較高是後面第二位男子講的新地點，不是漲價。" },
      { q: "What does the woman ask Kevin to do?", o: ["Forward a proposal", "Contact the director", "Visit Central Station", "Sign a contract"], a: 0, e: "最後女子說 Kevin, could you forward me the agency's proposal → 轉寄提案。她說要先給 director 看再簽約，所以聯絡主管、簽約都不是請 Kevin 做的事。" },
    ],
  },
  {
    lines: [
      ["M", "Hi, Ms. Larsen. I got an e-mail saying my expense report from the Chicago trip was returned. Is something wrong with it?"],
      ["W", "Yes, you included a dinner for eighty-five dollars, but the company limit for meals is sixty dollars per day."],
      ["M", "Oh, that was a dinner with two clients from Brennan Logistics. My manager told me to take them out."],
      ["W", "Then it's business entertainment, which is a different category. If a client was with you, it isn't covered by the daily meal limit."],
      ["M", "So what should I do?"],
      ["W", "Just move that receipt to the entertainment section, list the clients' names, and resubmit the report. Our system closes for this month's reimbursements on Thursday, though."],
    ],
    qs: [
      { q: "Who most likely is the woman?", o: ["A travel agent", "An accounting staff member", "A restaurant manager", "A client of the man"], a: 1, e: "她處理出差報帳、說明餐費上限與報銷系統 → 會計（財務）人員。restaurant 與 client 都和晚餐內容有關，是聯想陷阱。" },
      { q: "Why was the man's report returned?", o: ["A receipt was missing", "It was submitted late", "A client's name was misspelled", "A meal cost seemed to exceed a limit"], a: 3, e: "女子說晚餐 85 美元，但每日餐費上限是 60 美元 → 餐費看起來超過上限。收據並沒有遺失，只是放錯類別。" },
      { q: "What does the woman imply when she says, \"Our system closes for this month's reimbursements on Thursday, though\"?", o: ["The man should resubmit the report soon", "The system is being replaced", "The man will be paid on Thursday", "The report can no longer be changed"], a: 0, e: "句尾的 though 帶出提醒：星期四系統就關閉本月報銷 → 暗示他要盡快重新提交。不是說星期四會付款，也不是說不能修改。" },
    ],
  },
  {
    lines: [
      ["W", "Good afternoon, Riverside Dental Care. This is Mina speaking."],
      ["M", "Hi, I recently moved to the area, and I'm looking for a new dentist. I'd like to make an appointment for a checkup."],
      ["W", "We're happy to see new patients. Dr. Haddad has an opening next Tuesday at 2:00 P.M. Would that work for you?"],
      ["M", "Tuesday afternoon is fine. Do you accept Northstar insurance?"],
      ["W", "Yes, we do. Please bring your insurance card, and try to arrive fifteen minutes early to fill out some forms."],
    ],
    qs: [
      { q: "Why is the man calling?", o: ["To change an appointment", "To ask about a bill", "To schedule a dental checkup", "To get directions to the office"], a: 2, e: "男子說 I'd like to make an appointment for a checkup → 預約牙齒檢查。他是新病人，所以不是「更改」預約。" },
      { q: "What does the man ask about?", o: ["Whether his insurance is accepted", "Parking near the office", "Weekend office hours", "The dentist's experience"], a: 0, e: "男子問 Do you accept Northstar insurance? → 是否接受他的保險。" },
      { q: "What is the man asked to do?", o: ["Send his medical records by e-mail", "Call back to confirm", "Pay a deposit in advance", "Arrive before his appointment time"], a: 3, e: "女子請他 arrive fifteen minutes early 填表 → 在預約時間前到達。另一個要求是帶保險卡，選項中沒有。" },
    ],
  },
  {
    lines: [
      ["W", "Thanks for coming in, Andre. I've been looking at the attendance figures for our programs from the fall."],
      ["M", "I saw the chart. The children's coding class was really popular. We had a waiting list every week."],
      ["W", "Right. Next year the city is reducing our programming budget, so we'll have to drop one program. I think we should cut the one with the lowest attendance."],
      ["M", "I understand, but the members of that group come every single week. Could we move it to the community room and let a volunteer lead it? That wouldn't cost anything."],
      ["W", "That's a good idea. Can you ask some of the members whether anyone would be willing to lead it?"],
    ],
    graphic: { kind: "bars", title: "Fairmont Library: Average Attendance per Session (Fall)", unit: "people", items: [["Coding for Kids", 34], ["Book Club", 12], ["Job Search Workshop", 27], ["Gardening Talks", 18]] },
    qs: [
      { q: "Where do the speakers most likely work?", o: ["At a bookstore", "At a public library", "At a school", "At a city council office"], a: 1, e: "圖表標題是 Fairmont Library，兩人討論館內課程的出席率與市政府給的預算 → 在公共圖書館工作。city 只是經費來源。" },
      { q: "Look at the graphic. Which program does the woman want to discontinue?", o: ["Coding for Kids", "Book Club", "Job Search Workshop", "Gardening Talks"], a: 1, e: "女子說要刪掉 the one with the lowest attendance → 圖表中出席人數最少的是 Book Club（12 人）。Coding for Kids 是最受歡迎的。" },
      { q: "What does the man suggest?", o: ["Having a volunteer run a program", "Charging a fee for a program", "Combining two programs", "Asking the city for more funding"], a: 0, e: "男子建議 let a volunteer lead it → 讓志工來帶這個活動。lead 被換句話說成 run。" },
    ],
  },
  {
    lines: [
      ["M", "Thank you for meeting with us, Ms. Okonkwo. My partner and I are hoping to get a loan to open a second location of our bakery."],
      ["W", "Of course. I've reviewed your application. Your sales have grown steadily for three years, which is a good sign."],
      ["W2", "Thank you. We've already found a space on Harbor Street. The landlord wants a decision by the end of the month."],
      ["W", "I see. Well, the loan committee meets every other Wednesday, and the next meeting is on the twenty-eighth."],
      ["M", "That's cutting it close. Is there anything we can do to speed things up?"],
      ["W", "Make sure I have your tax returns for the last two years by Friday. Then your application will definitely be on the agenda."],
    ],
    qs: [
      { q: "What do the man and the second woman want to do?", o: ["Buy a building", "Hire more bakers", "Expand their business", "Change banks"], a: 2, e: "男子說要貸款 to open a second location of our bakery → 開第二家店＝擴展事業。他們找到的店面是要「租」的（有 landlord），不是買下建築。" },
      { q: "Why does the man say, \"That's cutting it close\"?", o: ["He thinks a fee is too high", "He wants to reduce the loan amount", "He disagrees with a committee decision", "He is worried there is little time left"], a: 3, e: "房東要在月底前得到答覆，而委員會 28 號才開會 → cutting it close 表示時間很緊，他擔心來不及。" },
      { q: "What does the bank employee ask for?", o: ["A signed lease", "Some financial records", "A sales forecast", "A list of investors"], a: 1, e: "她要求星期五前交 tax returns for the last two years → 財務文件。tax returns（報稅單）被改寫成 financial records。" },
    ],
  },
  {
    lines: [
      ["M", "Hello, I'd like two adult tickets, please."],
      ["W", "Sure. That's twenty-four dollars. By the way, if you're planning to visit more than twice this year, an annual membership might save you money. It's only forty-five dollars and includes free entry for two."],
      ["M", "Really? We do come here pretty often. Does the membership include the special exhibition on ancient Egypt?"],
      ["W", "Yes, members get free access to all special exhibitions, plus ten percent off in the gift shop."],
      ["M", "Then let's do the membership."],
      ["W", "Great. I'll just need you to fill out this form with your name and address."],
    ],
    qs: [
      { q: "Where most likely does the conversation take place?", o: ["At a museum", "At a travel agency", "At a gift shop", "At a history class"], a: 0, e: "買門票、special exhibition on ancient Egypt、會員 → 在博物館。gift shop 是博物館裡的商店，只是提到；Egypt 讓人聯想到旅行社或歷史課。" },
      { q: "What does the woman recommend?", o: ["Joining a guided tour", "Visiting on a weekday", "Reserving tickets online", "Purchasing an annual membership"], a: 3, e: "她說 an annual membership might save you money → 建議買年度會員。" },
      { q: "What will the man most likely do next?", o: ["Show a photo ID", "Pay for some gifts", "Complete a form", "Enter an exhibition"], a: 2, e: "最後女子請他 fill out this form → 填寫表格。fill out 被換成 complete。" },
    ],
  },
  {
    lines: [
      ["W", "Hi, Lucas. I'm booking the train tickets for our trip to the supplier's factory in Lyon on Thursday. Our meeting there starts at eleven."],
      ["M", "We should arrive at least thirty minutes before the meeting. The factory is just a short taxi ride from the station."],
      ["W", "The earliest express is sold out. There's a regional train with seats, but it takes over three hours."],
      ["M", "I'd rather not take the slow one. I want to go over the contract on the way, and regional trains are usually crowded."],
      ["W", "All right. I'll book the next express, then. Should I reserve first-class seats?"],
      ["M", "No, second class is fine. But could you ask for seats with a table? I'll be bringing my laptop."],
    ],
    graphic: { kind: "table", title: "Northern Rail: Thursday Departures to Lyon", headers: ["Train", "Departs", "Arrives", "Seats"], rows: [["Express 410", "7:05 A.M.", "9:20 A.M.", "Sold out"], ["Regional 228", "6:50 A.M.", "10:05 A.M.", "Available"], ["Express 412", "8:15 A.M.", "10:30 A.M.", "Available"], ["Express 414", "9:30 A.M.", "11:45 A.M.", "Available"]] },
    qs: [
      { q: "Why are the speakers going to Lyon?", o: ["To visit a supplier's facility", "To attend a trade show", "To interview job candidates", "To open a new office"], a: 0, e: "女子說 our trip to the supplier's factory in Lyon → 去拜訪供應商的工廠。factory 被改寫成 facility。" },
      { q: "Look at the graphic. Which train will the speakers most likely take?", o: ["Express 410", "Regional 228", "Express 412", "Express 414"], a: 2, e: "最早的快車 410 已售完；區間車 228 太慢他不想搭；要在 10:30 前到 → 下一班快車 412，10:30 抵達剛好。414 抵達 11:45 太晚。" },
      { q: "What does the man ask the woman to do?", o: ["Upgrade to first class", "Request a specific type of seat", "Book a taxi", "Print a contract"], a: 1, e: "男子請她 ask for seats with a table → 要求特定類型的座位。他明確說不需要頭等艙。" },
    ],
  },
  {
    lines: [
      ["W", "Hi, Mr. Ferraro. I'm calling from the Westbrook Community Association. We're organizing a cleanup at Linden Park on Saturday the ninth, and we heard your company might be interested in helping."],
      ["M", "Yes, our staff enjoy volunteering. How many people do you need?"],
      ["W", "About twenty volunteers. We'll provide gloves and trash bags, and the city is lending us a truck to take everything away."],
      ["M", "I should be able to find that many. Will people need to bring anything?"],
      ["W", "Just water and sunscreen. Oh, and the forecast says it might rain."],
      ["M", "Our team has worked in the rain before."],
      ["W", "That's great to hear. I'll e-mail you a sign-up link you can share with your staff."],
    ],
    qs: [
      { q: "What is the purpose of the call?", o: ["To sell cleaning supplies", "To reserve a park facility", "To announce a city policy", "To recruit volunteers for an event"], a: 3, e: "女子說社區協會要辦公園清潔活動，聽說對方公司可能願意幫忙 → 招募志工。" },
      { q: "What will the city provide?", o: ["Gloves and bags", "Bottles of water", "A vehicle", "Lunch for volunteers"], a: 2, e: "the city is lending us a truck → 市政府提供車輛。手套和垃圾袋是協會（we）提供的；水是志工自己帶，都是陷阱。" },
      { q: "What does the man imply when he says, \"Our team has worked in the rain before\"?", o: ["His staff will still take part", "The event should be postponed", "He needs to buy rain gear", "He has organized cleanups before"], a: 0, e: "女子提醒可能下雨，他回答團隊以前也在雨中工作過 → 暗示下雨也沒關係，員工還是會參加。" },
    ],
  },
  {
    lines: [
      ["M", "Excuse me, I have an appointment with Dr. Ivanova at 3:15. She's treating me for a knee injury, and she wants me to get an X-ray first."],
      ["W", "Let me check. Yes, I see you here, Mr. Duarte. Actually, Dr. Ivanova called a few minutes ago. She's running about half an hour behind schedule."],
      ["M", "Oh, that's fine. That gives me time to get the X-ray done before I see her."],
      ["W", "Exactly. Head to the X-ray department first. They'll send the images directly to Dr. Ivanova."],
      ["M", "Thanks. And can I fill my prescription here after my appointment?"],
      ["W", "Yes, our pharmacy is open until seven."],
    ],
    graphic: { kind: "table", title: "Greenhill Medical Center: Directory", headers: ["Floor", "Department"], rows: [["1", "Reception, Pharmacy"], ["2", "Radiology"], ["3", "Physical Therapy"], ["4", "Dermatology"]] },
    qs: [
      { q: "Why is the man visiting the medical center?", o: ["He needs a vaccination", "He has a knee injury", "He is picking up test results", "He is visiting a patient"], a: 1, e: "男子說醫生在治療他的 knee injury → 膝蓋受傷。" },
      { q: "What does the woman say about Dr. Ivanova?", o: ["She has left for the day", "She moved to another floor", "She is behind schedule", "She wants to speak with the man by phone"], a: 2, e: "She's running about half an hour behind schedule → 醫生進度落後（會晚半小時）。醫生是打電話來，但並不是要跟男子講電話。" },
      { q: "Look at the graphic. Which floor will the man go to next?", o: ["Floor 1", "Floor 2", "Floor 3", "Floor 4"], a: 1, e: "櫃台請他先去 X-ray department；照 X 光屬於 Radiology（放射科）→ 2 樓。膝傷會讓人聯想到 Physical Therapy（3 樓），藥局（1 樓）是看完診之後才去。" },
    ],
  },
  {
    lines: [
      ["M", "Hello, I'm calling from Torvald Engineering. We have twelve employees attending the Renewable Energy Conference next month, and they'll need rooms at your hotel."],
      ["W", "Certainly. Is that the conference at the Kingsley Exhibition Hall? We offer a special group rate for attendees."],
      ["M", "Yes, it is. How much is the group rate?"],
      ["W", "It's one hundred thirty-nine dollars per night, and it includes breakfast and a free shuttle to the exhibition hall."],
      ["M", "Perfect. Could you hold twelve rooms for the nights of May fourth through seventh?"],
      ["W", "Of course. I'll need a credit card number to guarantee the reservation."],
    ],
    qs: [
      { q: "Why is the man calling?", o: ["To register for a conference", "To arrange a shuttle service", "To ask about a refund", "To reserve rooms for his coworkers"], a: 3, e: "他說公司有十二位員工參加研討會，需要飯店房間 → 幫同事訂房。conference 和 shuttle 都有提到，但不是來電目的。" },
      { q: "What is included in the group rate?", o: ["Free parking", "Late checkout", "Conference admission", "Breakfast and transportation to a venue"], a: 3, e: "團體價 includes breakfast and a free shuttle to the exhibition hall → 早餐和到會場的接駁。研討會門票並不包含在內。" },
      { q: "What does the woman ask for?", o: ["Payment information", "A list of guest names", "A company address", "A confirmation number"], a: 0, e: "她說 I'll need a credit card number to guarantee the reservation → 付款資訊。credit card number 被改寫成 payment information。" },
    ],
  },
  {
    lines: [
      ["W", "Let's review the results of the summer promotion for our sparkling tea. Sales went up eight percent, but that's below the twelve percent we were aiming for."],
      ["M", "The coupon mailers did well in grocery stores. Where we fell short was with younger customers."],
      ["W2", "I think that's because we only advertised in newspapers and on the radio. Most people in their twenties don't use either."],
      ["W", "Good point. So for the winter campaign, should we hire some online video creators to promote it?"],
      ["M", "Well, our budget for the winter campaign hasn't been approved yet."],
      ["W2", "Then let me put together some cost estimates so we can include them in the budget request."],
    ],
    qs: [
      { q: "What product are the speakers discussing?", o: ["A grocery store chain", "A newspaper subscription", "A video camera", "A beverage"], a: 3, e: "開頭提到 our sparkling tea（氣泡茶）→ 飲料。grocery store、newspaper、video 都是對話中出現的字，屬於提到但不是答案的陷阱。" },
      { q: "According to the second woman, why did the campaign fail to reach some customers?", o: ["Its advertising channels did not suit a certain age group", "The coupons expired too soon", "The product was priced too high", "Stores ran out of stock"], a: 0, e: "她說只在報紙和廣播打廣告，而二十幾歲的人兩者都不用 → 廣告管道不適合年輕族群。" },
      { q: "Why does the man say, \"our budget for the winter campaign hasn't been approved yet\"?", o: ["To ask for more time to finish a report", "To criticize a manager's decision", "To point out that a plan may not be possible yet", "To suggest reducing the number of ads"], a: 2, e: "女子提議請網路影片創作者，他回答預算還沒通過 → 表示這個計畫目前還不確定能不能做。所以第二位女子接著說要先做成本估算放進預算申請。" },
    ],
  },
  {
    lines: [
      ["W", "Hi, I have a reservation for a midsize car. The name is Ingrid Solberg."],
      ["M", "Welcome, Ms. Solberg. Unfortunately, we don't have any midsize cars available right now. A large group returned their vehicles late."],
      ["W", "Oh, no. I have a meeting downtown in an hour."],
      ["M", "Don't worry. I can give you a full-size car for the same price. It's parked in space fourteen, right outside this office."],
      ["W", "That would be great, thanks. Do I need to return it with a full tank?"],
      ["M", "Yes, or we'll charge a refueling fee. There's a gas station just before the airport exit."],
    ],
    qs: [
      { q: "What problem does the man mention?", o: ["Her reservation cannot be found", "The car she reserved is not available", "Her credit card was declined", "The office is about to close"], a: 1, e: "男子說目前沒有中型車 → 她預訂的車型沒有了。她的訂位其實有找到。" },
      { q: "What does the man offer?", o: ["A larger vehicle at no extra cost", "A discount on her next rental", "A ride downtown", "A free tank of fuel"], a: 0, e: "I can give you a full-size car for the same price → 同樣價格換更大的車。full-size 對 midsize 是「更大」，for the same price 就是 at no extra cost。" },
      { q: "What does the man say about returning the car?", o: ["It must be returned by noon", "It should be washed first", "The keys should be left in a box", "The fuel tank should be filled"], a: 3, e: "她問是否要加滿油還車，男子說 Yes，否則收加油費 → 油箱要加滿。" },
    ],
  },
  {
    lines: [
      ["M", "Hi, I'd like to open a savings account. I'm saving for a down payment on an apartment."],
      ["W", "Great. Here's a list of the accounts we offer. How much were you planning to deposit to start?"],
      ["M", "About three thousand dollars. And I'd like the highest interest rate I can get with that amount."],
      ["W", "Then you might consider the Goal Saver. But keep in mind that with that account, you can only withdraw money once a year."],
      ["M", "Hmm, I may need to take money out more often than that for moving expenses. I'll go with the other option, then."],
      ["W", "Sure. I'll just need to see a photo ID, and then we can get started."],
    ],
    graphic: { kind: "table", title: "Crestmont Bank: Savings Accounts", headers: ["Account", "Minimum Balance", "Interest Rate"], rows: [["Basic Saver", "$100", "1.2%"], ["Plus Saver", "$1,000", "2.0%"], ["Premier Saver", "$5,000", "2.8%"], ["Goal Saver", "$500", "2.4%"]] },
    qs: [
      { q: "Why does the man want to open an account?", o: ["To receive his salary payments", "To pay for a vacation", "To save for a home purchase", "To start a business"], a: 2, e: "他說 saving for a down payment on an apartment → 存錢買房子（頭期款）。" },
      { q: "Look at the graphic. Which account will the man most likely open?", o: ["Basic Saver", "Plus Saver", "Premier Saver", "Goal Saver"], a: 1, e: "他只有約 3,000 美元，達不到 Premier 的 5,000 門檻；利率最高的 Goal Saver 一年只能提款一次，他不要 → 剩下利率最高的是 Plus Saver（2.0%）。" },
      { q: "What does the woman ask the man to provide?", o: ["A deposit slip", "Proof of address", "A bank statement", "A form of identification"], a: 3, e: "她說 I'll just need to see a photo ID → 身分證明文件。" },
    ],
  },
  {
    lines: [
      ["W", "Hi, I'm returning these two books. I'm afraid they're a week late. I was away on a business trip."],
      ["M", "No problem. Let me scan them. Actually, there's no late fee this month. The library is having a fine-free month to celebrate its fiftieth anniversary."],
      ["W", "Oh, what good timing! Is anything else going on for the anniversary?"],
      ["M", "Yes, on Saturday there's an author talk at 2:00 P.M. in the main hall, followed by a reception."],
      ["W", "That sounds nice. Do I need to sign up for it?"],
      ["M", "Seating is limited, so it's best to register online. There's a link on our home page."],
    ],
    qs: [
      { q: "Why did the woman return the items late?", o: ["She was traveling for work", "She was ill", "She forgot the due date", "The library was closed"], a: 0, e: "她說 I was away on a business trip → 出差。business trip 被改寫成 traveling for work。" },
      { q: "Why is the library not charging a fee?", o: ["She is a new member", "The computer system is not working", "The library is celebrating an anniversary", "The books were returned to another branch"], a: 2, e: "男子說這個月不收逾期費 to celebrate its fiftieth anniversary → 圖書館在慶祝週年。" },
      { q: "What does the man recommend?", o: ["Arriving early for a talk", "Registering for an event in advance", "Buying the author's book", "Renewing her library card"], a: 1, e: "座位有限，it's best to register online → 建議事先報名。「提早到場」聽起來合理，但他沒有這樣說。" },
    ],
  },
  {
    lines: [
      ["M", "Hi, Hannah. It's Theo. I'm at the airport in Frankfurt. My connecting flight to Oslo has been canceled because of the snowstorm."],
      ["W", "Oh, no. You're supposed to give the opening speech at the distributor meeting tomorrow morning."],
      ["M", "I know. The airline has put me on the first flight tomorrow, but it doesn't land until 10:40 A.M."],
      ["W", "The meeting starts at nine. Well, Ms. Bergstrom has seen your slides several times."],
      ["M", "That's true. Could you ask her if she'd be willing to do it? I'll e-mail her my speaker notes tonight."],
      ["W", "Sure, I'll call her right away. And I'll book a car to pick you up at the airport tomorrow."],
    ],
    qs: [
      { q: "What problem does the man report?", o: ["His luggage was lost", "A hotel reservation was canceled", "A meeting was postponed", "His next flight will not depart"], a: 3, e: "他的轉機航班因暴風雪取消 → 下一段航班不會起飛。canceled 是航班不是飯店；會議並沒有延期，這正是問題所在。" },
      { q: "What does the woman imply when she says, \"Ms. Bergstrom has seen your slides several times\"?", o: ["Ms. Bergstrom could give the speech instead", "The slides need to be updated", "Ms. Bergstrom does not need to attend", "The presentation is too long"], a: 0, e: "男子趕不上九點的會議，女子提到 Bergstrom 很熟悉他的投影片 → 暗示可以由她代替演講。男子接著就請她去問 Bergstrom 願不願意。" },
      { q: "What will the woman arrange?", o: ["A new flight", "A hotel room near the airport", "A video conference", "Transportation from the airport"], a: 3, e: "她說 I'll book a car to pick you up at the airport → 安排機場接送。新航班是航空公司安排的。" },
    ],
  },
  {
    lines: [
      ["W", "Jonas, Pedro, the Home Design Expo opens on Thursday. Is everything ready for our booth?"],
      ["M", "Almost. The display furniture was shipped yesterday, and it should reach the convention center tomorrow."],
      ["M2", "But there's one problem. The printing company made a mistake on our banner. Our phone number is wrong."],
      ["W", "That's not good. Can they fix it in time?"],
      ["M2", "They said they could reprint it by Wednesday morning, but I'd have to pick it up myself, since their delivery service is fully booked."],
      ["W", "Okay, please do that. And Jonas, could you print extra copies of our product catalog? Last year we ran out on the first day."],
    ],
    qs: [
      { q: "What event are the speakers preparing for?", o: ["A store opening", "A furniture sale", "A trade exhibition", "A product photo shoot"], a: 2, e: "Home Design Expo、booth、convention center → 準備參加商展。Expo 被改寫成 trade exhibition；furniture 是要運去展位的展示品。" },
      { q: "What problem does the second man mention?", o: ["A shipment has been delayed", "A banner has an error on it", "Their booth space is too small", "A printer is out of order"], a: 1, e: "印刷公司把布條上的電話號碼印錯了 → 布條有錯誤。家具已經寄出並沒有延誤；printing company 出錯不等於印表機壞掉。" },
      { q: "What does the woman ask Jonas to do?", o: ["Pick up a banner", "Contact the convention center", "Print additional catalogs", "Order more furniture"], a: 2, e: "她最後說 Jonas, could you print extra copies of our product catalog → 多印一些型錄。去拿布條的是另一位男子 Pedro。" },
    ],
  },
  {
    lines: [
      ["W", "Hello, this is Clara from Lakeview Family Clinic. I'm calling to remind you about your annual checkup with Dr. Mensah tomorrow at 8:30 A.M."],
      ["M", "Thanks for calling. I almost forgot about it."],
      ["W", "The doctor has ordered a blood test, so please don't eat anything after midnight tonight. You can drink water, though."],
      ["M", "Okay. How long will the appointment take? I have to be at work by ten."],
      ["W", "It usually takes about forty-five minutes, so you should be fine."],
      ["M", "Great. Is parking still free in the lot behind the building?"],
      ["W", "Yes, it is. Just show your appointment card at the gate."],
    ],
    qs: [
      { q: "Why is the woman calling?", o: ["To remind a patient about an appointment", "To share some test results", "To reschedule a checkup", "To request a payment"], a: 0, e: "她說 I'm calling to remind you about your annual checkup → 提醒病人看診。" },
      { q: "What is the man asked to do before the appointment?", o: ["Drink plenty of water", "Bring his insurance card", "Arrive fifteen minutes early", "Not eat for several hours"], a: 3, e: "因為要抽血，don't eat anything after midnight → 幾個小時不要進食。水是「可以喝」，不是「要多喝」，是陷阱。" },
      { q: "What does the man ask about?", o: ["Whether parking is still free", "The cost of a blood test", "Directions to the clinic", "The doctor's office hours"], a: 0, e: "他問 Is parking still free in the lot behind the building? → 停車是否仍然免費。他也問了看診要多久，但選項中沒有。" },
    ],
  },
  {
    lines: [
      ["M", "Ayesha, I've put the March numbers for our language-learning app into a chart. Search ads brought in the most sign-ups again."],
      ["W", "Yes, but they also cost us the most. What surprised me was the channel that came in second. We only started using it in February."],
      ["M", "I know. And it's the cheapest one, since we send it to our existing subscribers ourselves."],
      ["W", "Let's put more effort there next quarter. Could you draft a plan for sending it twice a month instead of once?"],
      ["M", "Sure. I'll have something ready by Monday. Should I share it with the design team as well?"],
      ["W", "Yes, they'll need to create more templates."],
    ],
    graphic: { kind: "bars", title: "App Sign-ups by Ad Channel (March)", unit: "sign-ups", items: [["Podcasts", 320], ["Search Ads", 540], ["Billboards", 150], ["E-mail Newsletter", 410]] },
    qs: [
      { q: "What does the speakers' company offer?", o: ["A podcast service", "A language-learning app", "Graphic design software", "An e-mail program"], a: 1, e: "男子說 our language-learning app → 語言學習 App。podcast、e-mail 是廣告管道名稱，design 是設計團隊，都是提到但不是產品。" },
      { q: "Look at the graphic. Which channel did the company begin using in February?", o: ["Podcasts", "Search Ads", "Billboards", "E-mail Newsletter"], a: 3, e: "女子說二月才開始用的管道 came in second（排第二）；圖中第二高的是 E-mail Newsletter（410）。男子也說是寄給現有訂戶，正符合電子報。Search Ads 是第一名。" },
      { q: "What does the woman ask the man to do?", o: ["Reduce spending on search ads", "Meet with the design team", "Draft a plan to send something more often", "Contact existing subscribers"], a: 2, e: "她請他 draft a plan for sending it twice a month instead of once → 擬定提高寄送頻率的計畫。和設計團隊分享是男子自己問的後續動作。" },
    ],
  },
  {
    lines: [
      ["W", "Thanks for coming, both of you. As you know, the external auditors will be here on the fifteenth to review last year's accounts."],
      ["M", "Yes. I've already gathered most of the invoices, but some of the receipts from the Seoul office still haven't arrived."],
      ["W", "Can't they just scan them and e-mail them to us?"],
      ["M2", "I asked them that, but the auditors want to see the originals. The Seoul office sent them by courier on Monday, so they should be here by Thursday."],
      ["W", "Good. Felix, once they arrive, please check them against our expense records before we hand anything over."],
      ["M2", "Will do. I'll also book the small conference room for the auditors' visit."],
    ],
    qs: [
      { q: "What are the speakers preparing for?", o: ["An office relocation", "A client visit", "A software installation", "An inspection of financial records"], a: 3, e: "外部稽核員要來 review last year's accounts → 財務帳目的查核。audit 被改寫成 inspection of financial records；稽核員來訪不是 client visit。" },
      { q: "Why can't some documents be sent electronically?", o: ["Original copies are required", "The scanner is broken", "The files are too large", "The office in Seoul is closed"], a: 0, e: "第二位男子說 the auditors want to see the originals → 需要正本，所以不能掃描寄電子檔。" },
      { q: "What will Felix do after the documents arrive?", o: ["Scan them into the system", "Return them to Seoul", "Compare them with existing records", "Hand them to the auditors immediately"], a: 2, e: "女子請 Felix check them against our expense records → 和既有的支出紀錄核對。她特別說核對完才交出去，所以「立刻交給稽核員」是錯的。" },
    ],
  },
  {
    lines: [
      ["M", "Hi, I saw a poster saying the community center offers free help with filing tax returns. Is that right?"],
      ["W", "Yes. Volunteers from a local accounting firm are here every Tuesday and Thursday evening until April fifteenth."],
      ["M", "That's great. Do I need an appointment?"],
      ["W", "Appointments are recommended, but you can also just walk in. Usually the wait isn't too long."],
      ["M", "What should I bring with me?"],
      ["W", "Bring the income statements from your employer and last year's tax return, if you have it."],
    ],
    qs: [
      { q: "What service does the community center offer?", o: ["Job training", "Assistance with tax forms", "Legal advice", "Accounting courses"], a: 1, e: "free help with filing tax returns → 協助報稅。accounting 只是志工所屬的事務所，不是開會計課程。" },
      { q: "Who provides the service?", o: ["Government officials", "University students", "Community center staff", "Workers from a local business"], a: 3, e: "Volunteers from a local accounting firm → 當地一家公司（會計師事務所）的員工。accounting firm 被換成 a local business。" },
      { q: "What does the woman tell the man to bring?", o: ["Some earnings records", "A photo ID", "A registration fee", "An appointment card"], a: 0, e: "她請他帶 income statements from your employer → 收入證明，也就是 earnings records。服務免費，不需要報名費。" },
    ],
  },
  {
    lines: [
      ["W", "Hi, Raj. Are you going to the keynote this afternoon? Everyone's talking about Dr. Nwosu's research."],
      ["M", "I was planning to, but the organizers just sent a message. She's stuck in traffic, so she's switching places with the session right before hers."],
      ["W", "Hmm, that's a problem for me. I have a call with a client at two that I can't move."],
      ["M", "Don't worry. I'll be there, and I'll take detailed notes for you."],
      ["W", "Thanks. I heard the session is being recorded, too, but it won't be online until next week."],
    ],
    graphic: { kind: "list", title: "Digital Health Summit: Day 2 Afternoon", items: ["1:00 P.M.  Panel: Patient Data Security", "2:00 P.M.  Workshop: Telemedicine Tools", "3:00 P.M.  Keynote: Dr. Amara Nwosu", "4:00 P.M.  Networking Reception"] },
    qs: [
      { q: "Where most likely are the speakers?", o: ["At a hospital", "At a university lecture", "At a television studio", "At an industry event"], a: 3, e: "keynote、organizers、session，加上議程是 Digital Health Summit → 在業界研討會。Health 與 research 容易讓人聯想到醫院或大學。" },
      { q: "Look at the graphic. What time will the keynote speech most likely begin?", o: ["1:00 P.M.", "2:00 P.M.", "3:00 P.M.", "4:00 P.M."], a: 1, e: "原本 3:00 的主題演講和前一場（2:00 的工作坊）對調 → 改成 2:00。女子 2 點有電話會議，所以才說聽不到。3:00 是原本的時間，是陷阱。" },
      { q: "What does the man offer to do?", o: ["Reschedule the woman's call", "Record the session", "Write down key points from a talk", "Introduce the woman to a speaker"], a: 2, e: "他說 I'll take detailed notes for you → 幫她記下演講重點。錄影是主辦單位做的，不是他。" },
    ],
  },
  {
    lines: [
      ["M", "Good morning. I'm checking out of room five oh eight today, but my flight isn't until 9:00 P.M. Would it be possible to check out late?"],
      ["W", "I'm sorry, we're fully booked tonight, so the latest we can offer is 1:00 P.M. But we'd be happy to keep your luggage at the front desk until you leave."],
      ["M", "That would help. I have a few meetings downtown this afternoon, and I didn't want to carry my suitcase around."],
      ["W", "Not a problem. Also, if you'd like to freshen up before your flight, guests can use the fitness center showers for free after checkout."],
      ["M", "Oh, perfect. And could you call a taxi for me at around six?"],
      ["W", "Of course. I'll arrange it now and leave a note for the evening staff."],
    ],
    qs: [
      { q: "What does the man ask for?", o: ["A room upgrade", "A refund for one night", "Permission to leave his room later than usual", "A ride to the airport"], a: 2, e: "他問 Would it be possible to check out late? → 延後退房。他後來請櫃台叫計程車，但一開始的請求是延遲退房。" },
      { q: "What does the woman offer to do?", o: ["Hold the man's bags", "Lower his room rate", "Reserve a meeting room", "Print a boarding pass"], a: 0, e: "she'd be happy to keep your luggage at the front desk → 幫他保管行李。luggage 被改寫成 bags。" },
      { q: "What does the woman say about the fitness center?", o: ["It closes at 6:00 P.M.", "Departing guests may use its showers", "It charges a daily fee", "It is under renovation"], a: 1, e: "guests can use the fitness center showers for free after checkout → 已退房的客人可以免費使用淋浴間。six 是叫計程車的時間，是數字陷阱。" },
    ],
  },
  {
    lines: [
      ["M", "Hi, I'm calling from Selwyn Pharmaceuticals. We're interested in holding our annual awards dinner in your museum's sculpture hall in November."],
      ["W", "Wonderful. The hall seats up to one hundred twenty guests for dinner. How many people are you expecting?"],
      ["M", "About one hundred fifty, I'm afraid."],
      ["W", "Well, the glass atrium next to it holds two hundred, and it overlooks the garden."],
      ["M", "That sounds lovely. Do we have to use your caterer?"],
      ["W", "We have a list of approved caterers, and you'd choose one from that. I'll send it along with the rental contract. Also, your guests are welcome to visit the galleries during the event at no extra charge."],
    ],
    qs: [
      { q: "Why is the man calling?", o: ["To arrange a location for a company event", "To buy tickets for an exhibition", "To donate some artwork", "To book a guided tour"], a: 0, e: "他想在博物館的雕塑廳舉辦公司的 annual awards dinner → 為公司活動安排場地。" },
      { q: "What does the woman imply when she says, \"the glass atrium next to it holds two hundred\"?", o: ["The sculpture hall is being renovated", "The man should reduce his guest list", "The rental fee will increase", "Another room could accommodate the group"], a: 3, e: "雕塑廳最多 120 人，對方有 150 人；她接著提到可容納 200 人的中庭 → 暗示另一個空間可以容納他們。" },
      { q: "What does the woman say about catering?", o: ["The museum provides all meals", "Outside food is not permitted", "A caterer must be selected from a list", "Catering is included in the rental fee"], a: 2, e: "We have a list of approved caterers, and you'd choose one from that → 必須從核可名單中挑選外燴業者。免費的是參觀展廳，不是餐飲。" },
    ],
  },
]);
