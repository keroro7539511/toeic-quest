// Part 3 追加練習（第 5 批）：25 組對話（p3:75–p3:99）
window.PART3.push(...[
  {
    lines: [
      ["W", "Excuse me, I'm looking for the Voltra fourteen-inch laptop that was in your weekly flyer. I couldn't find it on the shelf."],
      ["M", "I'm sorry, we sold the last one this morning. That model has been very popular since the sale started."],
      ["W", "Oh, that's too bad. I need it for a business trip next Monday."],
      ["M", "Let me check our Riverside branch. Yes, they have two in stock. I can ask them to hold one for you under your name until tomorrow evening."],
      ["W", "That would be great. My name is Ingrid Solberg."],
    ],
    qs: [
      { q: "Where most likely does the conversation take place?", o: ["At a travel agency", "At an electronics store", "At a printing shop", "At a repair center"], a: 1, e: "女子在找傳單上的筆電、店員說最後一台賣掉了 → 電器（3C）賣場。business trip 是她要用筆電的原因，旅行社是陷阱。" },
      { q: "What problem does the man mention?", o: ["A sale has ended", "A store is closing early", "An item is sold out", "A model was delivered late"], a: 2, e: "we sold the last one this morning → 商品賣完了。男子說的是特價開始後很熱賣（since the sale started），不是特價結束。" },
      { q: "What does the man offer to do?", o: ["Reserve an item at another location", "Deliver a laptop to her office", "Give her a discount", "Order a newer model"], a: 0, e: "他請 Riverside 分店 hold one for you → 在另一家分店幫她保留商品。hold 被改寫成 reserve，branch 改寫成 another location。" },
    ],
  },
  {
    lines: [
      ["M", "Good morning, front desk. This is Rafael."],
      ["W", "Hi, I'm in room seven-oh-eight. My flight home was moved to later tonight, so I was wondering if I could check out late."],
      ["M", "Of course. Our late check-out options are listed on the card on your desk. What time were you thinking?"],
      ["W", "My airport shuttle leaves at four thirty, so I'd need the room until about four."],
      ["M", "No problem, I'll update your reservation. And if you'd like, you can leave your luggage with the bell desk after you check out."],
      ["W", "That would help. Thank you."],
    ],
    graphic: { kind: "table", title: "Harborline Hotel: Late Check-Out", headers: ["Check-Out Time", "Fee"], rows: [["12:00 P.M.", "Free"], ["2:00 P.M.", "$20"], ["4:00 P.M.", "$40"], ["6:00 P.M.", "Half the nightly rate"]] },
    qs: [
      { q: "Why does the woman want to check out late?", o: ["Her meeting ran long", "Her room was not ready", "Her shuttle was canceled", "Her flight schedule was changed"], a: 3, e: "My flight home was moved to later tonight → 班機時間改了。shuttle 有提到，但只是說幾點出發，沒有取消。" },
      { q: "Look at the graphic. How much will the woman most likely pay?", o: ["$40", "$20", "Nothing", "Half the nightly rate"], a: 0, e: "她需要房間用到大約四點（until about four）→ 對照表格 4:00 P.M. 是 $40。四點半是接駁車出發時間，不是退房時間。" },
      { q: "What does the man say the woman can do?", o: ["Get a free shuttle ride", "Use the business center", "Store her bags at the hotel", "Change her room"], a: 2, e: "leave your luggage with the bell desk → 把行李寄放在飯店。luggage 被改寫成 bags。" },
    ],
  },
  {
    lines: [
      ["W", "Marco, Dev, I just got a call from Coastline Seafood. Because of the storm, their boats didn't go out, so they can't deliver the salmon for tonight."],
      ["M", "That's a problem. The salmon special is already printed on tonight's menu cards, and we have a party of twelve that preordered it."],
      ["M2", "What if we offer the grilled trout instead? Our regular supplier has plenty, and I can prepare it with the same lemon sauce."],
      ["W", "Good idea. Marco, can you call the customer who booked the party and explain the change?"],
      ["M", "Sure. I'll also offer them a free dessert to make up for it."],
    ],
    qs: [
      { q: "What problem does the woman report?", o: ["A storm damaged the restaurant", "Some menu cards contain errors", "A delivery will not arrive", "A party canceled a reservation"], a: 2, e: "供應商 can't deliver the salmon for tonight → 貨送不來。storm 是原因，但受損的是出海，不是餐廳本身。" },
      { q: "What does one of the men suggest?", o: ["Printing new menus", "Serving a different fish", "Changing suppliers permanently", "Removing a sauce from a dish"], a: 1, e: "Dev 建議 offer the grilled trout instead → 改供應另一種魚。lemon sauce 是照用，不是拿掉。" },
      { q: "What will Marco offer the customer?", o: ["A discount on the bill", "A private dining room", "A later reservation", "A complimentary dessert"], a: 3, e: "Marco 說 offer them a free dessert → 免費甜點。free 換成 complimentary 是多益常見改寫。" },
    ],
  },
  {
    lines: [
      ["M", "Thank you for calling Telvio Mobile customer care. This is Arjun. How can I help you?"],
      ["W", "Hi. My bill this month is almost twice the usual amount. There's a charge for international data, but I was only in Canada for two days."],
      ["M", "Let me take a look. It seems the travel package wasn't added to your account before your trip, so you were charged the standard daily rate."],
      ["W", "I see. But I've been a customer for nine years."],
      ["M", "I understand. In that case, I can apply the travel package rate retroactively. That will lower the charge by about sixty dollars, and you'll see the credit on your next statement."],
      ["W", "Thank you. That's much better."],
    ],
    qs: [
      { q: "Why is the woman calling?", o: ["To question a charge on her bill", "To cancel her phone service", "To report a lost phone", "To buy a new phone plan"], a: 0, e: "她說帳單幾乎是平常的兩倍、有一筆國際數據費 → 對帳單上的費用有疑問。travel package 是客服提到的，不是她要買新方案。" },
      { q: "What does the woman imply when she says, \"I've been a customer for nine years\"?", o: ["She wants to upgrade her phone", "She plans to switch companies", "She knows the billing system well", "She hopes to receive special consideration"], a: 3, e: "客服說明是她自己沒加旅遊方案後，她強調自己是九年老客戶 → 暗示希望對方通融。客服接著就說 In that case 幫她追溯套用優惠，印證這個意思。" },
      { q: "What will the woman see on her next statement?", o: ["A new monthly fee", "A reduction in charges", "A loyalty bonus", "A list of travel destinations"], a: 1, e: "lower the charge by about sixty dollars、you'll see the credit → 費用減少。雖然她是老客戶，但沒有提到忠誠獎勵，loyalty bonus 是聯想陷阱。" },
    ],
  },
  {
    lines: [
      ["W", "Hi, this is Mei Lin from Brookfield Accounting on the fifth floor. Water is dripping from the ceiling near our reception desk."],
      ["M", "Thanks for letting us know. It might be a pipe from the restroom upstairs. Is it a lot of water?"],
      ["W", "Not much, but it's getting worse. I've put a bucket under it and moved some files away."],
      ["M", "Good. I'll send a maintenance worker up within twenty minutes. In the meantime, please keep people away from that area so no one slips."],
    ],
    qs: [
      { q: "Where does the woman work?", o: ["At a plumbing company", "At a law office", "At a property management office", "At an accounting firm"], a: 3, e: "她自我介紹 Mei Lin from Brookfield Accounting → 會計事務所。打電話給的才是大樓管理處，水管相關的是陷阱。" },
      { q: "What has the woman already done?", o: ["Called a plumber", "Turned off the water", "Placed a container under a leak", "Closed the reception area"], a: 2, e: "I've put a bucket under it → 在漏水處下方放了容器。bucket 被改寫成 container。" },
      { q: "What does the man ask the woman to do?", o: ["Keep people away from an area", "Move to another floor", "Send a photo of the ceiling", "Wait at the reception desk"], a: 0, e: "please keep people away from that area → 讓大家遠離那個區域。reception desk 是漏水位置，不是叫她在那裡等。" },
    ],
  },
  {
    lines: [
      ["M", "Hi, I'd like to return this coffee maker. It was a gift, so I don't have the receipt."],
      ["W", "That's fine. Without a receipt, we can't give a cash refund, but we can offer store credit for the current selling price."],
      ["M", "Hmm, the current price? I think it was on sale last month."],
      ["W", "Let me scan it. It's actually forty-five dollars right now, which is ten dollars more than the sale price."],
      ["M", "Oh, that works out well, then. Can I use the credit today?"],
      ["W", "Yes, it'll be loaded onto a gift card. Many customers use it right away in our kitchenware section, which is having a sale this week."],
    ],
    qs: [
      { q: "Why can't the man get cash back?", o: ["The item was damaged", "He does not have proof of purchase", "The return period has ended", "The item was on sale"], a: 1, e: "Without a receipt, we can't give a cash refund → 沒有購買證明。receipt 改寫成 proof of purchase。商品上個月特價是真的，但不是不能退現金的原因。" },
      { q: "What does the woman say about the item's current price?", o: ["It is higher than the sale price", "It is lower than last month's price", "It has not changed since last month", "It includes a gift card"], a: 0, e: "ten dollars more than the sale price → 現在比特價時貴。所以男子說 that works out well，因為抵用金照現價算，反而划算。" },
      { q: "What does the woman mention about the kitchenware section?", o: ["It has moved to another floor", "It accepts only cash", "It is offering discounts", "It has new products"], a: 2, e: "kitchenware section, which is having a sale this week → 正在打折。sale 改寫成 offering discounts。" },
    ],
  },
  {
    lines: [
      ["W", "Hello, this is Hannah from Restwell Furniture. I'm calling to schedule the delivery of the mattress and bed frame you purchased on Tuesday."],
      ["M", "Oh, great. Is Saturday possible? I work on weekdays."],
      ["W", "Yes, we have openings on Saturday. Which time window works for you?"],
      ["M", "Well, I have a dentist appointment that morning until eleven. So anything in the afternoon is fine, but the earlier the better."],
      ["W", "OK, I'll put you down for the earliest afternoon window. Just a reminder, our team will take away your old mattress for free if you'd like."],
      ["M", "That's perfect. I was wondering what to do with it."],
    ],
    graphic: { kind: "table", title: "Restwell Furniture: Saturday Delivery Windows", headers: ["Window", "Time"], rows: [["Window 1", "8:00 A.M. to 10:00 A.M."], ["Window 2", "10:00 A.M. to 12:00 P.M."], ["Window 3", "1:00 P.M. to 3:00 P.M."], ["Window 4", "3:00 P.M. to 5:00 P.M."]] },
    qs: [
      { q: "What did the man buy?", o: ["A sofa", "A desk", "Some bedroom furniture", "Some kitchen appliances"], a: 2, e: "the mattress and bed frame → 床墊和床架，也就是臥室家具。" },
      { q: "Look at the graphic. Which delivery window will the man most likely have?", o: ["Window 1", "Window 2", "Window 4", "Window 3"], a: 3, e: "他早上有牙醫約診，要下午、越早越好，女子說 the earliest afternoon window → 下午最早的是 1:00 P.M. 開始的 Window 3。" },
      { q: "What service does the woman mention?", o: ["Assembling a bed frame", "Removing an old item", "Extending a warranty", "Delivering on weekdays"], a: 1, e: "take away your old mattress for free → 免費把舊床墊載走。take away 改寫成 remove。bed frame 有出現但沒提組裝。" },
    ],
  },
  {
    lines: [
      ["W", "Hi, Mr. Duarte. This is Keiko Mori from Fennimore Consulting. I'm calling about our client reception on Thursday. We now have sixty guests instead of fifty."],
      ["M", "Thanks for the update, Ms. Mori. That shouldn't be a problem, but let me check with our head chef. Paula, can we handle ten more guests on Thursday?"],
      ["W2", "Yes, but I'd need to know how many of them are vegetarian. I order the vegetables from the market on Tuesday."],
      ["W", "I'm not sure yet. I'll send a short survey to the new guests this afternoon and let you know by Monday."],
      ["M", "Great. And Ms. Mori, the extra guests will be added to your invoice, so I'll send you a revised quote today."],
    ],
    qs: [
      { q: "What is the purpose of the call?", o: ["To report a change in the number of guests", "To cancel a reception", "To book a new venue", "To complain about a meal"], a: 0, e: "We now have sixty guests instead of fifty → 通知賓客人數有變動。" },
      { q: "What information does the chef need?", o: ["The location of an event", "How many guests have a particular dietary preference", "The time the reception starts", "The budget for an event"], a: 1, e: "主廚說 I'd need to know how many of them are vegetarian → 需要知道有特殊飲食需求（素食）的人數。vegetarian 被改寫成 dietary preference。" },
      { q: "What will the man send today?", o: ["A guest survey", "A list of ingredients", "A sample menu", "An updated price estimate"], a: 3, e: "I'll send you a revised quote today → 修改後的報價。quote 改寫成 price estimate。問卷是女子要寄給賓客的，是陷阱。" },
    ],
  },
  {
    lines: [
      ["M", "Hi, I'm looking for a book called The Quiet Harbor by Elena Vasquez. Your Web site says it's available at this store."],
      ["W", "Let me see. Hmm, our system shows one copy, but it isn't on the shelf. Someone may have bought it this morning."],
      ["M", "That's disappointing. It's for my book club meeting on Friday, and I haven't started reading it yet."],
      ["W", "We get shipments every Tuesday."],
      ["M", "Oh, so I could have it in a couple of days. Could you order a copy for me, then?"],
      ["W", "Sure. Just fill out this form, and we'll call you when it comes in. You don't need to pay until you pick it up."],
    ],
    qs: [
      { q: "What is the man looking for?", o: ["A store membership card", "A book club schedule", "A gift for a friend", "A particular book"], a: 3, e: "I'm looking for a book called The Quiet Harbor → 找一本特定的書。book club 有出現，但他找的不是讀書會時間表。" },
      { q: "What does the woman imply when she says, \"We get shipments every Tuesday\"?", o: ["The man could get the book before Friday", "The store is closed on Tuesdays", "The man should come back next week", "A delivery was delayed"], a: 0, e: "男子擔心週五讀書會前拿不到書，她說每週二進貨 → 暗示週五前就能拿到。男子接著說 I could have it in a couple of days 也印證了。" },
      { q: "What does the woman say about payment?", o: ["A deposit is required", "Only cash is accepted", "It can be made when the item is collected", "A discount will be applied"], a: 2, e: "You don't need to pay until you pick it up → 取書時再付款。pick up 改寫成 collected。" },
    ],
  },
  {
    lines: [
      ["W", "Hello, I'd like to book a meeting room at your hotel for a training workshop on March fourteenth. There will be about twenty participants."],
      ["M", "Certainly. Our Willow Room holds up to twenty-five people. Will you need any equipment?"],
      ["W", "Yes, a projector and a screen. And we'd like coffee and tea served at ten thirty."],
      ["M", "All of our rooms already have projectors, so that's included. I'll add the coffee service. Could you give me an e-mail address? I'll send you a booking confirmation."],
    ],
    qs: [
      { q: "Why is the woman calling?", o: ["To ask about room rates for guests", "To reserve a space for an event", "To cancel a workshop", "To order office equipment"], a: 1, e: "I'd like to book a meeting room ... for a training workshop → 為活動預訂場地。book 改寫成 reserve。" },
      { q: "What does the woman request?", o: ["A larger room", "An earlier start time", "Lunch for participants", "Hot drinks"], a: 3, e: "we'd like coffee and tea served → 熱飲。她沒有要求午餐或更大的房間。" },
      { q: "What does the man ask for?", o: ["Contact information", "A credit card number", "The number of participants", "A list of equipment"], a: 0, e: "Could you give me an e-mail address? → 聯絡資訊。參加人數是女子一開始就主動說的，不是男子要求的。" },
    ],
  },
  {
    lines: [
      ["M", "Hi, I dropped off my bike yesterday for a brake repair. My name is Tomasz Nowak. Is it ready?"],
      ["W", "Let me check, Mr. Nowak. Our mechanic looked at it, and the brakes need new pads. Unfortunately, we've run out of the right size."],
      ["M", "Oh. When will you get more?"],
      ["W", "Our supplier is delivering on Thursday morning, so it should be ready by Thursday afternoon. Would you like us to send you a text message when it's done?"],
      ["M", "Yes, please. I use it to commute, so I'll take the bus until then."],
    ],
    qs: [
      { q: "Where does the woman most likely work?", o: ["At a bus station", "At a car dealership", "At a bicycle shop", "At a sporting goods factory"], a: 2, e: "男子送腳踏車來修煞車，店裡有 mechanic → 腳踏車店。bus 是男子這幾天的通勤方式，是陷阱。" },
      { q: "What is the problem?", o: ["Some parts are not in stock", "A mechanic is absent", "A bill is incorrect", "A bike was damaged during repair"], a: 0, e: "we've run out of the right size → 需要的零件（煞車皮）缺貨。run out of 改寫成 not in stock。" },
      { q: "What does the woman offer to do?", o: ["Lend the man a bike", "Notify the man by text", "Give the man a discount", "Deliver the bike to the man's home"], a: 1, e: "send you a text message when it's done → 用簡訊通知他。" },
    ],
  },
  {
    lines: [
      ["W", "Ahmed, Carla, two of the self-checkout machines just stopped working, and the lines are getting long."],
      ["M", "I saw that. The screens froze when the system updated this morning. I've already called the technician, but he can't come until two o'clock."],
      ["W2", "Then I can open register five. I'm just restocking the dairy shelves, and that can wait."],
      ["W", "Thanks, Carla. Ahmed, could you put a sign next to the machines so customers know they're out of order?"],
      ["M", "Sure. I'll also make an announcement asking customers to use the staffed registers."],
    ],
    qs: [
      { q: "Where do the speakers most likely work?", o: ["At a supermarket", "At a computer store", "At a bank", "At a dairy farm"], a: 0, e: "自助結帳機、收銀台、補乳製品貨架 → 超市。dairy 是同字陷阱。" },
      { q: "What does Carla offer to do?", o: ["Repair a machine", "Call a technician", "Work at a checkout counter", "Restock some shelves"], a: 2, e: "Carla 說 I can open register five → 去開一個收銀台結帳。補貨是她原本在做、可以先放著的事。" },
      { q: "What will Ahmed do?", o: ["Update some software", "Change the store hours", "Move some machines", "Post a notice"], a: 3, e: "女子請 Ahmed put a sign next to the machines，他答應 → 張貼告示。sign 改寫成 notice。技師已經叫過了。" },
    ],
  },
  {
    lines: [
      ["M", "Hi, I'd like to reserve a private room for a dinner on the eighteenth. It's for our sales team, and there will be eighteen of us."],
      ["W", "Certainly. Will you need anything for presentations?"],
      ["M", "Yes, our manager wants to show a short video about this year's results."],
      ["W", "Then I'd recommend this room. It fits your group perfectly. We also require a set menu for private dining, so I'll e-mail you the options."],
      ["M", "That's fine. Our office is quite far from you, though. Is there parking nearby?"],
      ["W", "Yes, there's a public garage across the street, and we validate parking tickets for our diners."],
    ],
    graphic: { kind: "table", title: "Bellacasa Ristorante: Private Dining", headers: ["Room", "Seats", "Features"], rows: [["Olive Room", "10", "Garden view"], ["Terrace Room", "16", "Outdoor seating"], ["Vine Room", "20", "Projector"], ["Cellar Room", "30", "Projector"]] },
    qs: [
      { q: "What kind of event is the man planning?", o: ["A product launch", "A team dinner", "A client presentation", "A retirement party"], a: 1, e: "a dinner ... for our sales team → 部門（團隊）聚餐。會放影片，但不是對客戶簡報。" },
      { q: "Look at the graphic. Which room will the man most likely reserve?", o: ["Olive Room", "Terrace Room", "Cellar Room", "Vine Room"], a: 3, e: "十八個人、要放影片（需要投影機），女子說 fits your group perfectly → 有投影機、坐得下 18 人又剛好的是 20 人的 Vine Room。Cellar Room 也有投影機但太大。" },
      { q: "What does the woman say about parking?", o: ["It is free on the street", "It must be reserved in advance", "The restaurant will cover the cost", "The garage closes early"], a: 2, e: "we validate parking tickets → 餐廳會幫停車券蓋章折抵，也就是餐廳負擔停車費。validate 是較難的字，要聽懂才能選。" },
    ],
  },
  {
    lines: [
      ["W", "Hi, I picked up this blouse from you yesterday, but the coffee stain on the sleeve is still there."],
      ["M", "I'm very sorry about that. Some stains need a special treatment. We'll clean it again at no charge."],
      ["W", "OK. I need it for a job interview on Friday, though."],
      ["M", "We can have it ready by Thursday at noon. Here's your new ticket. And please accept this coupon for ten percent off your next visit."],
    ],
    qs: [
      { q: "What is the woman's problem?", o: ["A blouse is the wrong size", "A ticket was lost", "A button is missing", "A garment is still dirty"], a: 3, e: "the coffee stain on the sleeve is still there → 衣服上的污漬還在。blouse 被改寫成 garment。" },
      { q: "Why does the woman need the item by Friday?", o: ["She is going on a trip", "She has an interview", "She is attending a wedding", "She is giving a presentation"], a: 1, e: "I need it for a job interview on Friday → 她週五要面試。" },
      { q: "What does the man give the woman?", o: ["A discount coupon", "A refund", "A new blouse", "A free bag"], a: 0, e: "a coupon for ten percent off → 折價券。重洗是免費，但沒有退款。" },
    ],
  },
  {
    lines: [
      ["M", "Can I help you find something?"],
      ["W", "Yes. I'm repainting the waiting room in my dental office, and I'd like this light green color. I'm not sure how much I need, though."],
      ["M", "How large are the walls?"],
      ["W", "About thirty square meters in total, but I'm only doing one coat, since the walls are already a similar color."],
      ["M", "Then one can of the right size will be enough. And since it's a waiting room, I'd suggest our washable finish. It's easier to wipe clean."],
      ["W", "Good idea. Can you mix it now? I'd like to start painting this evening after the office closes."],
    ],
    graphic: { kind: "table", title: "Paint Can Sizes", headers: ["Size", "Covers", "Price"], rows: [["Sample", "2 square meters", "$6"], ["Quart", "10 square meters", "$18"], ["Gallon", "35 square meters", "$42"], ["Five Gallons", "175 square meters", "$190"]] },
    qs: [
      { q: "Who most likely is the woman?", o: ["A professional painter", "An interior designer", "A dentist", "A store clerk"], a: 2, e: "她說 the waiting room in my dental office → 自己的牙醫診所，所以她最可能是牙醫。她在油漆，但不是專業油漆工。" },
      { q: "Look at the graphic. How much will the woman most likely pay for the paint?", o: ["$42", "$18", "$190", "$6"], a: 0, e: "牆面約三十平方公尺、只刷一層，男子說一罐就夠 → 能涵蓋 30 平方公尺的單罐是 Gallon（35 平方公尺），$42。" },
      { q: "When does the woman plan to paint?", o: ["Tomorrow morning", "Over the weekend", "During her lunch break", "After work today"], a: 3, e: "this evening after the office closes → 今天下班後。" },
    ],
  },
  {
    lines: [
      ["W", "Thank you for calling FreshCrate. My name is Lucia. How can I help you?"],
      ["M", "Hi. I'll be traveling for work for the next three weeks, so I won't be home to receive my meal kits."],
      ["W", "I see. You can pause your deliveries in our app. Just go to your account settings and select the weeks you'll be away."],
      ["M", "That's actually why I'm calling. Every time I try, the app shows an error message."],
      ["W", "I'm sorry about that. We're aware of the problem, and our technicians are working on it. I'll pause the deliveries for you now, so your next box will arrive on the twenty-eighth."],
      ["M", "Perfect. Thanks for your help."],
    ],
    qs: [
      { q: "What does the man want to do?", o: ["Temporarily stop a service", "Change his delivery address", "Order more meal kits", "Cancel his account"], a: 0, e: "他要出差三週，想 pause deliveries → 暫停服務，不是取消帳號。pause 改寫成 temporarily stop。" },
      { q: "Why does the man say, \"That's actually why I'm calling\"?", o: ["To ask for a refund", "To introduce himself", "To explain that a suggestion did not work", "To complain about a delivery"], a: 2, e: "客服建議用 app 暫停，他回這句後說 app 一直出錯 → 表示對方建議的方法行不通。" },
      { q: "What does the woman say about the problem?", o: ["It was caused by the man's phone", "It is being fixed", "It happens only on weekends", "It has been reported by the man before"], a: 1, e: "our technicians are working on it → 正在修復中。work on 改寫成 being fixed。" },
    ],
  },
  {
    lines: [
      ["M", "Hi, I'm Viktor from Precision Appliance Service. You called about a washing machine?"],
      ["W", "Yes, thanks for coming so quickly. It's this one by the window. It fills with water, but the drum won't spin."],
      ["M", "Let me take a look. It's the belt. It's completely worn out. I have a new one in my van, so I can fix it in about thirty minutes."],
      ["W", "That's great. Saturday's our busiest day, and customers have been waiting for machines all morning."],
      ["M", "I'll get started right away. Since the machine is still under warranty, there won't be a charge for the part."],
    ],
    qs: [
      { q: "Who most likely is the man?", o: ["A delivery driver", "A repair technician", "A laundromat customer", "A store manager"], a: 1, e: "他來自 Precision Appliance Service、來看故障的洗衣機 → 維修技師。van 有出現，但他不是送貨司機。" },
      { q: "What does the man say he has in his van?", o: ["A new washing machine", "Some cleaning supplies", "A tool kit", "A replacement part"], a: 3, e: "皮帶壞了，I have a new one in my van → 車上有替換零件（新皮帶）。不是整台新洗衣機。" },
      { q: "Why will the woman not pay for the part?", o: ["She has a coupon", "The man made a mistake", "The machine is covered by a warranty", "The part was used"], a: 2, e: "still under warranty, there won't be a charge → 機器還在保固內。" },
    ],
  },
  {
    lines: [
      ["W", "Good morning, Jun, Elena. A group of executives from Marlow Pharmaceuticals is checking in at three o'clock today, so we need their rooms on the twelfth floor ready early."],
      ["M", "Understood. I'll start with the suites. Should we put the welcome baskets in the rooms as usual?"],
      ["W", "Yes, but one of the guests has a nut allergy, so please make sure his basket doesn't include any nuts. That's room twelve fifteen."],
      ["W2", "I'll take care of the baskets. The kitchen can make a special one with fresh fruit and cheese."],
      ["W", "Thanks, Elena. And Jun, when you're done, please check that the minibars are fully stocked."],
    ],
    qs: [
      { q: "What are the speakers preparing for?", o: ["A staff training session", "A hotel renovation", "A kitchen inspection", "The arrival of some guests"], a: 3, e: "一群主管今天三點入住，要先把房間準備好 → 為客人抵達做準備。check in 改寫成 arrival。" },
      { q: "What does the woman say about one of the guests?", o: ["He has a food allergy", "He will arrive late", "He requested a different floor", "He is a returning guest"], a: 0, e: "one of the guests has a nut allergy → 有食物過敏。nut 改寫成 food。" },
      { q: "What does the woman ask Jun to do later?", o: ["Deliver some baskets", "Check some supplies in the rooms", "Clean the suites", "Call the kitchen"], a: 1, e: "Jun, when you're done, please check that the minibars are fully stocked → 檢查房內迷你吧的備品。籃子是 Elena 負責的。" },
    ],
  },
  {
    lines: [
      ["M", "Hi, I'd like to send flowers to a colleague who just got promoted. Can you deliver today?"],
      ["W", "Yes, if the order is placed before two o'clock. Where does your colleague work?"],
      ["M", "Her office is in the Lakeview Business Park. Actually, wait. She told me she's working at our downtown branch all this week. Let's send them there."],
      ["W", "Sure. What kind of arrangement would you like?"],
      ["M", "Something bright, maybe sunflowers. And could you include a card that says congratulations from the design team?"],
      ["W", "Of course. I'll write it by hand."],
    ],
    graphic: { kind: "table", title: "Petal and Stem: Delivery Fees", headers: ["Zone", "Area", "Fee"], rows: [["Zone 1", "Downtown", "$8"], ["Zone 2", "Northside", "$12"], ["Zone 3", "Lakeview", "$15"], ["Zone 4", "Airport District", "$20"]] },
    qs: [
      { q: "Why is the man sending flowers?", o: ["To celebrate an anniversary", "To thank a client", "To congratulate a coworker", "To welcome a new employee"], a: 2, e: "a colleague who just got promoted → 恭喜同事升職。colleague 改寫成 coworker。" },
      { q: "Look at the graphic. How much will the man pay for delivery?", o: ["$15", "$8", "$12", "$20"], a: 1, e: "他先說 Lakeview，又改口送到 downtown branch → 對照表格 Downtown 是 $8。$15 是先提到的 Lakeview，陷阱。" },
      { q: "What does the man ask the woman to include?", o: ["A message card", "A box of chocolates", "A vase", "A photo"], a: 0, e: "include a card that says congratulations → 附上一張寫祝賀詞的卡片。" },
    ],
  },
  {
    lines: [
      ["W", "Will that be all for today?"],
      ["M", "Yes, just these running shoes. Oh, I'm a member of your rewards program. Can I use my points?"],
      ["W", "Let me check. You have three hundred and forty points. You could use them for a discount on these shoes right now."],
      ["M", "Hmm. Actually, I'm about to start training for a marathon, so I'll need another pair soon. How many points will these shoes earn?"],
      ["W", "You get one point per dollar, so this purchase adds a hundred and twenty. But members get double points this month."],
      ["M", "In that case, I'll save my points. After today, I should have enough for a bigger discount on my next pair."],
    ],
    graphic: { kind: "table", title: "StrideLine Rewards", headers: ["Points", "Reward"], rows: [["150", "Shoe cleaning kit"], ["300", "$20 off"], ["500", "$50 off"], ["800", "$90 off"]] },
    qs: [
      { q: "What is the man buying?", o: ["Athletic footwear", "Training equipment", "Socks", "A gift card"], a: 0, e: "just these running shoes → 運動鞋。running shoes 改寫成 athletic footwear。training 是他要做的事，是陷阱。" },
      { q: "What does the man say he will do soon?", o: ["Join a gym", "Travel abroad", "Return some shoes", "Prepare for a race"], a: 3, e: "I'm about to start training for a marathon → 準備參加馬拉松比賽。marathon 改寫成 race。" },
      { q: "Look at the graphic. Which reward will the man most likely use next time?", o: ["Shoe cleaning kit", "$20 off", "$50 off", "$90 off"], a: 2, e: "原有 340 點，這次 120 點加倍成 240 點，共 580 點 → 夠換 500 點的 $50 off，但不夠 800 點。要兩步計算，聽到 double points 是關鍵。" },
    ],
  },
  {
    lines: [
      ["W", "Hi, this is Grace Adeyemi from Daybreak Coffee on Fulton Street. Our espresso machine is leaking, and the coffee is coming out lukewarm."],
      ["M", "Sorry to hear that. It sounds like a problem with the heater or a seal. Our earliest available appointment is tomorrow at nine A.M."],
      ["W", "Our busiest time starts at seven."],
      ["M", "I understand. Let me see. One of our technicians, Paolo, starts early tomorrow. He could be there at six fifteen, before you open. There's an extra fee of thirty dollars for early visits, though."],
      ["W", "That's fine. It's better than losing our morning customers."],
      ["M", "OK. In the meantime, I'd recommend turning the machine off tonight so it doesn't leak any further."],
    ],
    qs: [
      { q: "Why is the woman calling?", o: ["To order coffee beans", "To request a repair", "To hire a new employee", "To change her opening hours"], a: 1, e: "咖啡機漏水、咖啡不夠熱 → 打來叫修。" },
      { q: "What does the woman imply when she says, \"Our busiest time starts at seven\"?", o: ["She needs to hire more staff", "She cannot talk for long", "A nine A.M. appointment is too late", "The shop opens at nine"], a: 2, e: "對方說最早明天九點，她回最忙是七點開始 → 暗示九點太晚。男子接著安排更早的時段，印證此意。" },
      { q: "What does the man recommend?", o: ["Using a different machine", "Buying a new seal", "Calling another company", "Switching the machine off"], a: 3, e: "turning the machine off tonight → 把機器關掉。turn off 改寫成 switch off。seal 只是可能的故障原因。" },
    ],
  },
  {
    lines: [
      ["M", "Hi, I bought these wireless headphones here on Saturday, but the left side stopped working."],
      ["W", "I'm sorry about that. Do you have your receipt?"],
      ["M", "Yes, here it is. I'd like to exchange them for the same model, if possible."],
      ["W", "Let me check our stock. We don't have that color right now, but we have them in black or white."],
      ["M", "White is fine."],
      ["W", "OK. I'll just need you to sign this exchange form."],
    ],
    qs: [
      { q: "What is the problem with the headphones?", o: ["They are the wrong color", "They are too expensive", "They were not charged", "Part of them is not working"], a: 3, e: "the left side stopped working → 有一邊壞了。顏色是後來換貨時才提到的。" },
      { q: "What does the man want to do?", o: ["Get his money back", "Replace the item with the same model", "Buy a different brand", "Have them repaired"], a: 1, e: "exchange them for the same model → 換一副同型號的。不是退錢。" },
      { q: "What does the woman ask the man to do?", o: ["Sign a document", "Show his receipt", "Come back on Saturday", "Pay an extra fee"], a: 0, e: "最後她說 sign this exchange form → 簽一份文件。收據已經給過了，Saturday 是購買日。" },
    ],
  },
  {
    lines: [
      ["W", "Thanks for coming on such short notice. Our main kitchen sink is completely blocked, and dinner service starts in two hours."],
      ["M", "Let me see. I'll need to take this pipe apart. Has anything unusual been going down the drain?"],
      ["M2", "I'm the head cook. Last night one of our new dishwashers poured a lot of cooking oil into it. I think that's the problem."],
      ["M", "That would do it. Oil hardens in the pipes. I can clear it now, but you should train your staff to put used oil in a separate container."],
      ["W", "We will. Henri, can you put up a sign over the sink as a reminder?"],
      ["M2", "I'll do it right after we finish our prep work."],
    ],
    qs: [
      { q: "Where most likely are the speakers?", o: ["At a hardware store", "At a cooking school", "At a restaurant", "At a food factory"], a: 2, e: "廚房水槽、兩小時後 dinner service、head cook → 餐廳。" },
      { q: "According to the head cook, what caused the problem?", o: ["Oil was poured down a drain", "A pipe was installed incorrectly", "Food was left in a sink", "A dishwasher was overloaded"], a: 0, e: "a new dishwasher poured a lot of cooking oil into it → 有人把油倒進排水管。這裡 dishwasher 是洗碗工（人），「洗碗機超載」是同字陷阱。" },
      { q: "What does the plumber recommend?", o: ["Replacing the sink", "Training employees on a procedure", "Closing the kitchen early", "Buying a new dishwasher"], a: 1, e: "train your staff to put used oil in a separate container → 訓練員工照正確程序處理廢油。" },
    ],
  },
  {
    lines: [
      ["W", "Hi, I bought this scarf and some gloves, and I'd like to have them gift-wrapped and shipped to my sister in Seoul."],
      ["M", "Sure. Gift wrapping is free, and international shipping to South Korea usually takes seven to ten business days."],
      ["W", "Her birthday is on the twentieth. That should give me plenty of time, right?"],
      ["M", "The holiday rush has already started."],
      ["W", "Oh, I see. Is there a faster option?"],
      ["M", "Yes, express shipping takes three days, but it's twenty-five dollars more. I'd recommend it, just to be safe."],
    ],
    qs: [
      { q: "What does the woman want to do?", o: ["Send a gift overseas", "Return a scarf", "Exchange some gloves", "Buy a birthday card"], a: 0, e: "包裝後寄給在首爾的妹妹當生日禮物 → 寄禮物到國外。shipped to ... Seoul 改寫成 overseas。" },
      { q: "What does the man imply when he says, \"The holiday rush has already started\"?", o: ["The store will be closed soon", "Some items are sold out", "Gift wrapping is no longer free", "A delivery may take longer than usual"], a: 3, e: "她以為時間很充裕，他說節日旺季已經開始 → 暗示寄送可能比平常慢。她接著問有沒有更快的方式，印證此意。" },
      { q: "What does the man recommend?", o: ["Shopping online", "Wrapping the gift herself", "Paying for faster delivery", "Visiting a post office"], a: 2, e: "express shipping ... I'd recommend it → 多付錢用快遞。express shipping 改寫成 faster delivery。" },
    ],
  },
  {
    lines: [
      ["M", "Hi, I'm here to pick up an online order. The name is Samuel Osei."],
      ["W", "Welcome, Mr. Osei. Here's your order: a ladder, two cans of wood stain, and a pack of brushes."],
      ["M", "Hmm, I also ordered a box of sandpaper. It was on my confirmation e-mail."],
      ["W", "You're right, it's on the list. I'm sorry. It must still be in the stockroom. I'll go and get it. It'll take about five minutes."],
      ["M", "No problem. I'll wait in my car."],
    ],
    qs: [
      { q: "Why is the man at the store?", o: ["To return a ladder", "To collect an order", "To apply for a job", "To get a price estimate"], a: 1, e: "I'm here to pick up an online order → 來取網路訂單。pick up 改寫成 collect。" },
      { q: "What problem does the man mention?", o: ["A ladder is damaged", "He was charged twice", "An item is missing", "His e-mail was not received"], a: 2, e: "他還訂了砂紙，但沒拿到 → 少了一樣商品。confirmation e-mail 是他的證據，不是問題本身。" },
      { q: "What will the woman do next?", o: ["Issue a refund", "Call a manager", "Send an e-mail", "Retrieve an item from a storage area"], a: 3, e: "It must still be in the stockroom. I'll go and get it → 去倉庫拿商品。stockroom 改寫成 storage area。" },
    ],
  },
]);
