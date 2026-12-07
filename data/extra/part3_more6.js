// Part 3 追加練習（第 6 批）：25 組對話（p3:100–p3:124）
window.PART3.push(...[
  {
    lines: [
      ["W","Victor, I just checked the samples from this morning's run on line two. The bottle caps are a lighter blue than the color the client approved."],
      ["M","Hmm. We started using a new batch of dye last night. Maybe the supplier changed the formula."],
      ["W","That's what I was thinking. Should we stop production until we figure it out?"],
      ["M","Yes, let's pause line two. I'll call Ridgeway Chemicals and ask whether anything about the dye is different. Could you set aside the caps we've already made so they don't get packed?"],
      ["W","Sure. I'll move them to the inspection area and put labels on the boxes."],
    ],
    qs: [
      { q: "Where do the speakers most likely work?", o: ["At a manufacturing plant","At a paint store","At a chemical laboratory","At a shipping company"], a: 0, e: "提到 line two 生產線、this morning's run、暫停生產 → 在工廠。Ridgeway Chemicals 是供應商，「At a chemical laboratory」是提到但不是答案的陷阱。" },
      { q: "What problem does the woman mention?", o: ["A machine is making a strange noise","A delivery of dye is late","Some caps do not fit the bottles","Some products are the wrong shade"], a: 3, e: "女子說瓶蓋 a lighter blue than the color the client approved → 顏色深淺不對。shade（色調）是 lighter blue 的換句話說。" },
      { q: "What does the man ask the woman to do?", o: ["Contact a supplier","Keep some finished items separate","Order a new batch of dye","Repair a production line"], a: 1, e: "男子請她 set aside the caps we've already made → 把已做好的產品分開放。聯絡供應商是男子自己要做的事。" },
    ],
  },
  {
    lines: [
      ["M","Grace, I just heard from the driver whose truck is scheduled for nine thirty. He's stuck in traffic near the river bridge and won't get here until around noon."],
      ["W","That's a problem. His load includes the frozen seafood for the Lanford supermarket chain, and it has to go straight into cold storage."],
      ["M","I know. And our cold storage team leaves at one o'clock today because of the staff training."],
      ["W","Then let's ask two people from that team to stay an extra hour. I'll approve the overtime."],
      ["M","Thanks. I'll let them know, and I'll update the schedule in the system."],
    ],
    graphic: {"kind":"table","title":"Northgate Warehouse: Incoming Trucks, Thursday","headers":["Dock","Carrier","Scheduled Arrival"],"rows":[["Dock 1","Pacific Freight","8:00 A.M."],["Dock 2","Delmar Transport","9:30 A.M."],["Dock 3","Kestrel Shipping","11:00 A.M."],["Dock 4","Altura Carriers","1:30 P.M."]]},
    qs: [
      { q: "What does the man report?", o: ["A loading dock is closed","Some seafood was damaged","A driver lost some paperwork","A delivery will be late"], a: 3, e: "男子說司機塞車 won't get here until around noon → 貨會晚到。冷凍海鮮有提到，但沒有損壞。" },
      { q: "Look at the graphic. Which carrier's truck has been delayed?", o: ["Pacific Freight","Delmar Transport","Kestrel Shipping","Altura Carriers"], a: 1, e: "對話只說 the truck scheduled for nine thirty，要看表：9:30 A.M. 的是 Delmar Transport。他說中午才到，11:00 的 Kestrel Shipping 是時間相近的陷阱。" },
      { q: "What does the woman agree to do?", o: ["Authorize extra working hours","Reschedule a training session","Call a supermarket chain","Find a different driver"], a: 0, e: "她說 I'll approve the overtime → 核准加班。approve 換成 authorize、overtime 換成 extra working hours。" },
    ],
  },
  {
    lines: [
      ["M","Ms. Okonkwo, this is Daniel Reyes, the building manager here at Harlow Plaza. Daniel, Ms. Okonkwo's firm is interested in the space on the ninth floor."],
      ["M2","Nice to meet you. The unit has been empty since March, so it's available immediately."],
      ["W","Thanks. We like the layout, but our current lease doesn't end until September, and we'd prefer not to pay rent on two offices at the same time."],
      ["M2","I understand. If you sign a five-year lease, the owner is willing to give you the first three months free."],
      ["W","That would solve the problem. Would that free period also cover the parking fees?"],
      ["M2","I'm not sure about that. I'll check with the owner and get back to you by Friday."],
    ],
    qs: [
      { q: "What is the woman's company considering?", o: ["Renovating its current office","Purchasing a building","Opening a parking garage","Moving into a new office"], a: 3, e: "介紹她的公司 interested in the space on the ninth floor，又談租約 → 考慮搬到新辦公室。parking 只是後面的細節。" },
      { q: "What concern does the woman mention?", o: ["Paying for two locations at once","The size of the office","The distance from public transportation","The length of time the unit has been empty"], a: 0, e: "她說 we'd prefer not to pay rent on two offices at the same time → 不想同時負擔兩個地點的租金。空置多久是男子說的，不是她的顧慮。" },
      { q: "What will Mr. Reyes do by Friday?", o: ["Send a revised contract","Find out about parking costs","Show the woman another unit","Lower the monthly rent"], a: 1, e: "Reyes 說會跟屋主確認（免費期是否含停車費）並在星期五前回覆 → 查清楚停車費用。check with 換成 find out about。" },
    ],
  },
  {
    lines: [
      ["W","Hi, Mr. Petrov. How's the kitchen renovation going? We're hoping to reopen on the fifteenth."],
      ["M","We're mostly on schedule. The new cabinets are in, and the electricians finished yesterday. But the city inspector can't come until the twelfth."],
      ["W","The twelfth? That only leaves us three days to train the staff on the new equipment."],
      ["M","I know it's tight. One option is to have your cooks come in on the tenth. The ovens will be connected by then, even though you can't officially open yet."],
      ["W","That's a good idea. I'll let the head chef know today."],
    ],
    qs: [
      { q: "What type of business does the woman most likely own?", o: ["A hardware store","An electrical company","A cooking school","A restaurant"], a: 3, e: "整修廚房、要重新開幕、有 cooks 和 head chef → 她經營餐廳。電工、訓練廚師是細節陷阱。" },
      { q: "Why does the woman say, \"That only leaves us three days to train the staff on the new equipment\"?", o: ["To request additional equipment","To complain about an inspector's work","To express concern about a schedule","To suggest hiring more staff"], a: 2, e: "檢查要到十二號，十五號就要開幕 → 她是在擔心時間不夠。男子接著說 I know it's tight 也證明這是對時程的擔憂。" },
      { q: "What does the man suggest?", o: ["Letting employees practice before the inspection","Postponing the reopening","Hiring another electrician","Contacting a different inspector"], a: 0, e: "他建議 have your cooks come in on the tenth，那時烤箱已接好 → 讓員工在檢查前先來練習。不是延後開幕。" },
    ],
  },
  {
    lines: [
      ["W","Hello, this is Hannah Lindgren from Brookfield Ceramics. We've been buying shipping boxes from you for about a year, and we'd like to increase our monthly order."],
      ["M","Good to hear from you, Ms. Lindgren. How many boxes are you thinking of?"],
      ["W","About five thousand a month instead of two thousand. Our online sales have grown a lot since the spring."],
      ["M","At that quantity, you'd qualify for our volume discount of twelve percent. I'll e-mail you an updated price quote this afternoon."],
      ["W","Great. Could you also send a few samples of your heavy-duty boxes? Some of our plates have been arriving broken."],
    ],
    qs: [
      { q: "Why is the woman calling?", o: ["To report a billing error","To cancel a contract","To place larger orders","To ask about delivery times"], a: 2, e: "她說 we'd like to increase our monthly order → 要訂更多。increase 被換成 larger orders。" },
      { q: "According to the woman, what has happened recently?", o: ["Her company moved to a new location","Her company launched a new product","Shipping costs have gone up","Her company's Internet sales have risen"], a: 3, e: "Our online sales have grown a lot → 網路銷售增加。online 換成 Internet、grown 換成 risen。" },
      { q: "What does the woman ask for?", o: ["A refund for some broken plates","Samples of a stronger box","A meeting in person","Faster delivery"], a: 1, e: "她要 samples of your heavy-duty boxes → 比較堅固的紙箱樣品。盤子破掉是原因，她並沒有要求退款。" },
    ],
  },
  {
    lines: [
      ["M","Chloe, the label printer in the packing area broke down again. The repair technician says it's not worth fixing."],
      ["W","I'm not surprised. It's over ten years old. We should buy a new one before the holiday rush starts."],
      ["M","Agreed. I've been looking at this catalog from Tessaro Systems. Since our orders have doubled, I think we need one that prints at least a hundred labels a minute."],
      ["W","Makes sense. Just keep in mind that the equipment budget for this quarter is twenty-five hundred dollars."],
      ["M","OK. Then I'll order the model that meets both requirements and ask for express shipping."],
    ],
    graphic: {"kind":"table","title":"Tessaro Systems: Label Printers","headers":["Model","Labels per Minute","Price"],"rows":[["LX-100","60","$1,200"],["LX-200","90","$1,650"],["LX-300","120","$2,100"],["LX-400","150","$2,900"]]},
    qs: [
      { q: "What problem does the man mention?", o: ["A machine has stopped working","Some labels were printed incorrectly","A catalog has not arrived","A technician is unavailable"], a: 0, e: "男子說 the label printer ... broke down again → 機器壞了。技師有來看過，所以「technician is unavailable」不對。" },
      { q: "Why does the woman want to buy the equipment soon?", o: ["A discount will end soon","An inspection is scheduled","A new employee is starting","A busy period is coming"], a: 3, e: "她說 before the holiday rush starts → 忙碌的旺季快到了。rush 被換成 busy period。" },
      { q: "Look at the graphic. Which model will the man most likely order?", o: ["LX-100","LX-200","LX-300","LX-400"], a: 2, e: "兩個條件：每分鐘至少一百張、預算兩千五百美元以內 → 只有 120 張、$2,100 的 LX-300 符合。LX-400 速度夠但超出預算。" },
    ],
  },
  {
    lines: [
      ["M","Hi, I own Fontaine Bakery on Cedar Road. Our gas bill for last month is almost double the usual amount, and we haven't been using our ovens any more than normal."],
      ["W","Let me pull up your account. Ah, I see. Our technician couldn't get to your meter last month, so the bill was based on an estimate."],
      ["M","That's strange. The meter is behind our building, next to the delivery entrance. Maybe the gate was locked."],
      ["W","That could be it. I can send someone to take an actual reading tomorrow morning, and we'll adjust your bill if the reading is lower than the estimate."],
      ["M","That works. I'll make sure the gate is open by seven."],
    ],
    qs: [
      { q: "What is the man calling about?", o: ["A broken oven","A late delivery","Opening a new account","An unexpectedly high charge"], a: 3, e: "他說瓦斯費 almost double the usual amount → 費用異常地高。ovens 和 delivery entrance 都有提到，但不是來電原因。" },
      { q: "According to the woman, what caused the problem?", o: ["A payment was not received","Gas prices increased","A meter was not actually checked","A technician went to the wrong address"], a: 2, e: "技術人員 couldn't get to your meter，帳單是 based on an estimate → 沒有實際抄表。" },
      { q: "What does the man say he will do?", o: ["Leave a gate unlocked","Pay the bill online","Move the meter","Call back tomorrow"], a: 0, e: "I'll make sure the gate is open by seven → 讓大門保持不上鎖。open 換成 unlocked。" },
    ],
  },
  {
    lines: [
      ["W","Thanks for coming, Ines and Martin. As you know, the two robotic arms for the assembly line arrive next Wednesday."],
      ["W2","Right. And the manufacturer is sending a technician to install them. But he's only available that Wednesday and Thursday."],
      ["M","That's going to be difficult. Line one has to run both shifts on Thursday because of the Hollis order."],
      ["W","Could we move part of the Hollis order to line two?"],
      ["M","Not all of it. But if we run line two on Saturday, we'd only be a few hundred units behind."],
      ["W2","I can ask some people on my team whether they'd be willing to work this Saturday. I'll have an answer for you by tomorrow."],
    ],
    qs: [
      { q: "What are the speakers mainly discussing?", o: ["Hiring a technician","Setting up new machinery","Training new employees","Ordering spare parts"], a: 1, e: "主題是機械手臂到貨後要找時間安裝 → 設置新機器。technician 是製造商派的，不是要雇用。" },
      { q: "What problem does the man point out?", o: ["A production line will be in use","A technician has canceled a visit","Some equipment arrived damaged","A client has changed an order"], a: 0, e: "他說 Line one has to run both shifts on Thursday → 安裝那天生產線正在使用。Hollis order 有提到但沒有被更改。" },
      { q: "What does Ines offer to do?", o: ["Contact the manufacturer","Find out who can work on the weekend","Revise a client's order","Operate line two herself"], a: 1, e: "Ines 說會問組員 willing to work this Saturday → 了解誰能週末上班。" },
    ],
  },
  {
    lines: [
      ["M","So this is the warehouse on Dalton Street. It's twenty thousand square feet, and the loading area can handle two trucks at once."],
      ["W","It's certainly big enough. And it's close to the highway, which our drivers would appreciate."],
      ["M","The owner is also offering reduced rent for the first year."],
      ["W","That's attractive. But our storage racks are almost five meters tall."],
      ["M","Ah, I see. The ceiling here is only about four and a half meters. There's another property in the same business park with higher ceilings, though it's a bit smaller."],
      ["W","Let's take a look at that one, too. Could we go there now?"],
    ],
    qs: [
      { q: "Who most likely is the man?", o: ["A truck driver","A building inspector","A real estate agent","A warehouse employee"], a: 2, e: "他帶女子看倉庫、介紹租金優惠、推薦另一個物件 → 房地產仲介。" },
      { q: "What does the woman imply when she says, \"our storage racks are almost five meters tall\"?", o: ["The racks will need to be replaced","The building may not fit her equipment","The loading area is too small","The rent is higher than expected"], a: 1, e: "她剛說「很吸引人」又用 But 轉折提貨架高度 → 暗示這棟建築可能放不下她的設備。男子接著回應天花板只有四公尺半，也證實這點。" },
      { q: "What will the speakers most likely do next?", o: ["Sign a lease","Measure some racks","Visit a different property","Contact the owner"], a: 2, e: "女子說 Let's take a look at that one, too. Could we go there now? → 去看另一個物件。" },
    ],
  },
  {
    lines: [
      ["W","Felipe, a customer in Monterrey needs a replacement motor for one of the pumps we sold them. The pump has stopped working, so they've asked us to send one right away."],
      ["M","Do we have one in stock?"],
      ["W","Yes, it's packed and ready to ship today. But their maintenance crew won't be on site until next Monday, so it just needs to get there by the end of this week."],
      ["M","Today's Monday, so we have some time. Let's not pay for anything faster than we need."],
      ["W","Agreed. I'll book the cheapest option that gets it there in time and e-mail them the tracking number."],
    ],
    graphic: {"kind":"table","title":"Sendwell Express: International Shipping Options","headers":["Service","Delivery Time","Cost"],"rows":[["Priority Plus","1 business day","$185"],["Priority","2 business days","$140"],["Standard","4 business days","$75"],["Economy","7 business days","$40"]]},
    qs: [
      { q: "What does the customer need?", o: ["A maintenance technician","A refund","A brand-new pump","A part for a machine"], a: 3, e: "客戶 needs a replacement motor for one of the pumps → 機器的零件。幫浦本身不用換新，「A brand-new pump」是同字陷阱。" },
      { q: "Why does the item not need to arrive immediately?", o: ["The customer already has a spare motor","The customer's workers will not be available until later","The order has not been paid for yet","The customer's office is closed this week"], a: 1, e: "女子說 their maintenance crew won't be on site until next Monday → 客戶的維修人員之後才會到。" },
      { q: "Look at the graphic. Which service will the woman most likely choose?", o: ["Priority Plus","Priority","Standard","Economy"], a: 2, e: "星期一寄出、要在這週結束前送到，又要最便宜 → 四個工作天（星期五到）的 Standard。Economy 要七天，來不及；Priority 雖能送到但比較貴。" },
    ],
  },
  {
    lines: [
      ["W","Kevin, did you see the notice from the city? They're repaving Garfield Avenue starting on Monday."],
      ["M","Yes. It says the street will be closed to trucks for two weeks. That's where our delivery vans normally leave the depot."],
      ["W","Exactly. I think the drivers will have to use the back exit onto Park Lane instead."],
      ["M","That road is pretty narrow, though. I'll ask the operations team to make a new route map and share it with the drivers before the weekend."],
    ],
    qs: [
      { q: "What will begin on Monday?", o: ["A new delivery service","Driver training","A city festival","Road construction"], a: 3, e: "the city 要 repaving Garfield Avenue starting on Monday → 道路施工。repaving 被換成 road construction。" },
      { q: "What does the woman suggest?", o: ["Using a different exit","Hiring more drivers","Postponing some deliveries","Contacting the city"], a: 0, e: "她說司機 will have to use the back exit onto Park Lane instead → 改用另一個出口。" },
      { q: "What will the man ask the operations team to do?", o: ["Repair some vans","Hire temporary drivers","Prepare new directions","Widen a road"], a: 2, e: "make a new route map and share it with the drivers → 準備新的行車路線。route map 被換成 directions。路很窄是他的擔心，不是要拓寬。" },
    ],
  },
  {
    lines: [
      ["M","Hi, this is Arjun Mehta from Solano Architects. We're opening a branch office at forty-two Wexford Street, and your company was supposed to install our Internet service today. Nobody has come yet."],
      ["W","I'm sorry about that, Mr. Mehta. Let me check. It looks like the installation was rescheduled because the building's cable connection needs to be upgraded first."],
      ["M","Nobody told us that. We have six architects starting work there on Monday."],
      ["W","I apologize. The upgrade is scheduled for Friday, and I can book your installation for Saturday morning. In the meantime, I can send you a portable wireless device at no charge so your staff can get online."],
      ["M","All right. Please send it to the new office."],
    ],
    qs: [
      { q: "Why is the man calling?", o: ["A service was not installed as planned","A bill contains an error","A device has stopped working","An office has closed early"], a: 0, e: "他說你們今天應該來安裝網路，Nobody has come yet → 服務沒有照計畫安裝。" },
      { q: "Why was the appointment changed?", o: ["A technician was sick","Some building equipment must be improved first","The address was incorrect","The man asked to cancel it"], a: 1, e: "the building's cable connection needs to be upgraded first → 大樓設備要先升級。upgraded 被換成 improved。" },
      { q: "What does the woman offer to provide?", o: ["A temporary way to access the Internet","A discount on monthly fees","A faster connection","An earlier appointment"], a: 0, e: "她要免費寄 a portable wireless device so your staff can get online → 暫時的上網方式。at no charge 是免費，不是月費折扣。" },
    ],
  },
  {
    lines: [
      ["W","OK, we need to choose a new fabric supplier for our sofa line. Bruno, you visited both companies last week. What did you think?"],
      ["M","Well, Ashworth Textiles has lower prices, and their samples looked great. But they need eight weeks to fill an order."],
      ["M2","Eight weeks? We promise customers delivery within six weeks of ordering a sofa."],
      ["M","That's the issue. Velora Mills costs about ten percent more, but they can deliver in three weeks."],
      ["W","Paying a little more is better than breaking our promise to customers. Tomasz, could you ask Velora whether they'd give us a discount for a two-year contract?"],
      ["M2","Sure. I'll set up a call with their sales director."],
    ],
    qs: [
      { q: "What kind of company do the speakers most likely work for?", o: ["A clothing store","A furniture manufacturer","A shipping company","A textile mill"], a: 1, e: "要為 our sofa line 選布料供應商，並承諾顧客交貨 → 家具製造商。textile mill 是供應商，不是他們自己。" },
      { q: "What is the problem with Ashworth Textiles?", o: ["Its prices are too high","Its samples were poor","It does not offer long-term contracts","It takes too long to fill orders"], a: 3, e: "they need eight weeks to fill an order，超過對顧客承諾的六週 → 交貨太慢。Ashworth 其實比較便宜、樣品也好。" },
      { q: "What does the woman ask Tomasz to do?", o: ["Visit a factory","Tell customers about a delay","Try to get a lower price","Review some fabric samples"], a: 2, e: "她請 Tomasz 問 Velora 簽兩年合約能否 give us a discount → 爭取較低的價格。" },
    ],
  },
  {
    lines: [
      ["W","Luca, here's the electricity report for last quarter. Our energy costs went up again, so management wants us to find ways to bring them down."],
      ["M","Well, assembly will always use the most power. Those machines run around the clock."],
      ["W","True. But I walked through the area that uses the second most yesterday, and the lighting there is really old. Replacing it with energy-saving lights could make a big difference."],
      ["M","Good idea. And the power company has a program that pays for part of the cost of efficient lighting."],
      ["W","Really? Could you find out how to apply? I'd like to send in the application before the end of the month."],
    ],
    graphic: {"kind":"bars","title":"Electricity Use by Area, Last Quarter","unit":"%","items":[["Assembly",38],["Painting",27],["Packaging",20],["Offices",15]]},
    qs: [
      { q: "According to the woman, what does management want?", o: ["Lower energy expenses","A larger assembly area","Longer working hours","A new quarterly report format"], a: 0, e: "management wants us to find ways to bring them down（降低能源成本）→ 減少能源開支。" },
      { q: "Look at the graphic. Which area does the woman want to update?", o: ["Assembly","Packaging","Painting","Offices"], a: 2, e: "她說 the area that uses the second most → 看圖第二高的是 Painting（27%）。Assembly 是用電最多、男子提到的區域，是陷阱。" },
      { q: "What does the woman ask the man to do?", o: ["Turn off some machines","Contact a lighting store","Prepare next quarter's report","Get information about an application process"], a: 3, e: "Could you find out how to apply? → 了解申請流程。find out 換成 get information。" },
    ],
  },
  {
    lines: [
      ["M","Ruth, the delivery van for the north route broke down again this morning. That's the third time this month. I really think we need to replace it."],
      ["W","I agree it's becoming unreliable. How much would a new one cost?"],
      ["M","I got a quote from Hanover Motors. About forty-two thousand dollars. But they also have a used model for twenty-eight thousand."],
      ["W","Well, the budget committee meets on Tuesday."],
      ["M","OK. I'll put together a short report comparing the two options so you can show it to them."],
      ["W","Thanks. And in the meantime, rent a van so the north route deliveries aren't delayed."],
    ],
    qs: [
      { q: "What problem does the man report?", o: ["A vehicle keeps having mechanical problems","A delivery route has been changed","A driver has quit","A shipment was lost"], a: 0, e: "broke down again ... the third time this month → 車子一再故障。" },
      { q: "What does the woman imply when she says, \"the budget committee meets on Tuesday\"?", o: ["She cannot attend a meeting","A purchase needs to be approved first","A decision has already been made","The van will be repaired on Tuesday"], a: 1, e: "男子報了價，她回答預算委員會星期二開會 → 暗示買車要先經委員會核准。男子接著說要準備報告 show it to them，可證實。" },
      { q: "What does the woman tell the man to do?", o: ["Repair the van himself","Cancel some deliveries","Visit Hanover Motors","Arrange a temporary vehicle"], a: 3, e: "rent a van so the north route deliveries aren't delayed → 安排一台暫時用的車。" },
    ],
  },
  {
    lines: [
      ["W","Hi, Omar. Just a reminder that we're doing the annual inventory count this Saturday. We need everyone in the warehouse by eight A.M."],
      ["M","Eight? I thought it started at nine, like last year."],
      ["W","We moved it earlier because we're counting the outdoor storage yard this time, too. It should take about six hours."],
      ["M","OK. Will we be using the handheld scanners again?"],
      ["W","Yes. They're charging in the supervisor's office right now. Please pick one up on Friday afternoon and make sure it's working."],
    ],
    qs: [
      { q: "What will happen on Saturday?", o: ["A product launch","A stock count","A safety inspection","A staff party"], a: 1, e: "annual inventory count this Saturday → 盤點存貨。inventory count 被換成 stock count。" },
      { q: "Why was the start time changed?", o: ["The scanners need more time to charge","The warehouse will close early","An additional area will be checked","Fewer workers will be available"], a: 2, e: "因為 we're counting the outdoor storage yard this time, too → 多了一個區域要盤點。掃描器充電是後面的話題。" },
      { q: "What should the man do on Friday?", o: ["Collect a device","Charge his phone","Clean the storage yard","Meet with the supervisor"], a: 0, e: "pick one up on Friday afternoon（拿一台掃描器）→ 領取裝置。supervisor's office 只是地點，不是要跟主管開會。" },
    ],
  },
  {
    lines: [
      ["M","Hi, I'm Stefan from Brightwall Painters. We're scheduled to start painting your office on Friday evening after your staff leave."],
      ["W","Yes, thanks for stopping by. Will you be finished by Monday morning?"],
      ["M","The painting will be done by Sunday, but the smell usually lasts a day or so. You might want your employees to work somewhere else on Monday."],
      ["W","That shouldn't be a problem. Most of them can work from home. Is there anything we need to do before Friday?"],
      ["M","Just make sure the desks are cleared and anything hanging on the walls is taken down. We'll cover the furniture with plastic sheets."],
    ],
    qs: [
      { q: "Who most likely is the man?", o: ["A furniture mover","A painting contractor","An office cleaner","A building owner"], a: 1, e: "他是 Brightwall Painters 的人，要來 painting your office → 油漆承包商。會蓋家具，但不是搬家工人。" },
      { q: "What does the man suggest?", o: ["Starting the work earlier","Buying new furniture","Having staff work elsewhere on Monday","Opening the windows"], a: 2, e: "You might want your employees to work somewhere else on Monday → 讓員工星期一在別處工作。somewhere else 換成 elsewhere。" },
      { q: "What does the man ask the woman to do?", o: ["Pay a deposit","Choose a paint color","Buy plastic sheets","Remove items from the walls"], a: 3, e: "anything hanging on the walls is taken down → 把牆上物品拿下來。塑膠布是油漆公司自己會準備的。" },
    ],
  },
  {
    lines: [
      ["W","Erik, Natalia, I just heard from our freight forwarder. The container of circuit boards from Penang is being held at customs in Rotterdam."],
      ["M","Held? Why? It was supposed to be released yesterday."],
      ["W","Apparently the certificate of origin is missing from the paperwork."],
      ["W2","That's strange. I'm sure the supplier sent it to us. I'll go through my e-mails, and if I find it, I'll forward it to them within the hour."],
      ["M","Please do. If those boards don't reach the factory by Thursday, we'll have to shut down the assembly line."],
      ["W","And I'll call our customs broker to see if they can speed things up once the document arrives."],
    ],
    qs: [
      { q: "What problem are the speakers discussing?", o: ["A shipment is being held at a port","A supplier has gone out of business","Some products are defective","A factory has been closed"], a: 0, e: "貨櫃 is being held at customs in Rotterdam → 貨物在港口被扣。shut down 是男子擔心的後果，還沒發生。" },
      { q: "What does Natalia say she will do?", o: ["Call a supplier","Search for a document","Travel to Rotterdam","Pay a customs fee"], a: 1, e: "Natalia 說 I'll go through my e-mails（找原產地證明）→ 尋找文件。她確定供應商寄過，所以不需打給供應商。" },
      { q: "According to the man, what could happen if the parts do not arrive by Thursday?", o: ["A client would cancel an order","A fine would be charged","Production would be stopped","A warehouse would close"], a: 2, e: "we'll have to shut down the assembly line → 生產會中斷。shut down the assembly line 換成 production would be stopped。" },
    ],
  },
  {
    lines: [
      ["M","Hi, I have a delivery for Mr. Castellano. It's a replacement motor for a conveyor belt. Where should I take it?"],
      ["W","Let me see. Mr. Castellano's on the maintenance team, but his whole team moved to our new site in Dunmore last week. This sign hasn't been updated yet."],
      ["M","Oh. So should I drive it over to Dunmore?"],
      ["W","No, just drop it off where all incoming deliveries are handled. They'll send it over on one of our own trucks tomorrow."],
      ["M","Got it. Do I need a visitor pass?"],
      ["W","Yes. Please sign in here and wear this badge while you're on site."],
    ],
    graphic: {"kind":"list","title":"Orion Industrial Park: Building Directory","items":["Building A: Administration","Building B: Shipping and Receiving","Building C: Equipment Maintenance","Building D: Raw Materials Storage"]},
    qs: [
      { q: "What is the man delivering?", o: ["A machine part","Some office furniture","Raw materials","A new sign"], a: 0, e: "a replacement motor for a conveyor belt → 機器零件。sign 和 raw materials 都出現在對話或圖中，但不是他送的東西。" },
      { q: "Look at the graphic. Which building will the man go to?", o: ["Building A","Building B","Building C","Building D"], a: 1, e: "維修組已搬走，女子要他送到 where all incoming deliveries are handled → 收發貨的 Building B: Shipping and Receiving。Building C 是維修部，是指示牌還沒更新的陷阱。" },
      { q: "What does the woman ask the man to do?", o: ["Show his driver's license","Call Mr. Castellano","Drive to Dunmore","Register as a visitor"], a: 3, e: "Please sign in here and wear this badge → 登記訪客身分。sign in 換成 register。" },
    ],
  },
  {
    lines: [
      ["W","Hi, I'm calling from Marlow Signs. We'd like to order the vinyl cutting machine we saw at your booth at the trade show last month."],
      ["M","The Cutmaster Nine Hundred? Great choice. It's eight thousand four hundred dollars, and we can deliver it next week. For six hundred more, you can extend the warranty to three years."],
      ["W","Our last machine ran for twelve years without a single problem."],
      ["M","Understood. Then I'll just include the standard one-year warranty. Will you need someone to install it?"],
      ["W","Yes, please. And could your technician show our staff how to use the design software?"],
      ["M","Of course. A one-hour training session comes with every installation."],
    ],
    qs: [
      { q: "Where did the woman first see the product?", o: ["On a company Web site","At a competitor's shop","At an industry exhibition","In a magazine advertisement"], a: 2, e: "at your booth at the trade show → 在業界展覽上看到。trade show 換成 industry exhibition。" },
      { q: "What does the woman imply when she says, \"Our last machine ran for twelve years without a single problem\"?", o: ["She would like a discount","She is planning to buy a used machine","She is unhappy with the new model","She does not think extra coverage is necessary"], a: 3, e: "男子剛推銷加價延長保固，她說舊機器十二年都沒壞 → 暗示不需要延長保固。男子回應 Then I'll just include the standard one-year warranty 可證實。" },
      { q: "What will the technician do during the installation?", o: ["Repair an old machine","Design some signs","Provide instruction on a computer program","Explain the warranty terms"], a: 2, e: "技師會 show our staff how to use the design software，且附 training session → 教員工使用電腦軟體。" },
    ],
  },
  {
    lines: [
      ["M","Fatima, I just got an e-mail from Norvik Foods. Their quality auditor wants to visit our plant next Tuesday instead of next month."],
      ["W","Next Tuesday? That's much sooner than we expected. Our cleaning records for the mixing room are still on paper."],
      ["M","Right. She'll probably want to see them in digital form. Can your team scan them by Monday?"],
      ["W","It'll be a lot of work, but we can do it if I bring in two people from the night shift."],
      ["M","Please do that. I'll book the conference room for the audit meeting and order lunch for everyone."],
    ],
    qs: [
      { q: "Who will visit the plant next Tuesday?", o: ["A government inspector","A new supplier","A job applicant","A representative of a client"], a: 3, e: "Norvik Foods 的 quality auditor 要來 → 客戶的代表。不是政府檢查員。" },
      { q: "What does the man ask the woman's team to do?", o: ["Convert paper records to electronic files","Clean the mixing room","Work extra night shifts","Prepare a presentation"], a: 0, e: "清潔紀錄是紙本，要 scan them by Monday → 轉成電子檔。mixing room 是紀錄的地點，不是要打掃。" },
      { q: "What will the man do?", o: ["Call Norvik Foods","Reserve a meeting space","Hire temporary workers","Postpone the visit"], a: 1, e: "I'll book the conference room → 預約開會空間。book 換成 reserve。" },
    ],
  },
  {
    lines: [
      ["W","Carlos, I've just come back from the site near the airport. The land is perfect for our new distribution center. It's flat, and it's right next to the highway."],
      ["M","That's great news. Did the seller accept our offer?"],
      ["W","Almost. He wants ten percent more, but he'll include the small parking lot next to the land."],
      ["M","Hmm, we'd need extra parking for our drivers anyway. Before we agree, though, we should have an environmental study done on the property."],
      ["W","I agree. I'll contact the engineering firm we used for the Lisbon project and ask how quickly they can do one."],
    ],
    qs: [
      { q: "What are the speakers mainly discussing?", o: ["Renting space at an airport","Building a highway","Purchasing land for a new facility","Hiring additional drivers"], a: 2, e: "談賣方、出價、要蓋 new distribution center → 買地蓋新設施。airport、highway 只是位置描述。" },
      { q: "What does the seller want?", o: ["A faster payment","A larger parking lot","An environmental study","A higher price"], a: 3, e: "He wants ten percent more → 更高的價格。停車場是賣方要附送的，環境評估是男子提議的。" },
      { q: "What will the woman do next?", o: ["Visit the site again","Contact an engineering company","Sign a purchase agreement","Travel to Lisbon"], a: 1, e: "I'll contact the engineering firm → 聯絡工程公司。Lisbon 是過去的案子，不是要去。" },
    ],
  },
  {
    lines: [
      ["W","Good morning, everyone. Before we start, I've just checked the weather forecast. Winds are expected to reach fifty kilometers an hour this afternoon."],
      ["M","That's too strong for the crane. We'll have to stop lifting the steel beams by noon at the latest."],
      ["M2","Then my crew can start on the beams right away and switch to work inside the building after lunch. There's still plenty of drywall to put up on the second floor."],
      ["W","Good plan. Marco, can you also make sure all the loose materials on the roof are tied down before the wind picks up?"],
      ["M2","Sure. I'll send two people up there right now."],
    ],
    qs: [
      { q: "What are the speakers mainly concerned about?", o: ["Weather conditions","A shortage of steel","A delayed delivery","An equipment breakdown"], a: 0, e: "一開始就提到天氣預報下午強風，整段都在因應 → 天氣狀況。crane 有提到，但沒有故障。" },
      { q: "What does Marco say his crew will do in the afternoon?", o: ["Repair the crane","Order more drywall","Work indoors","Leave the site early"], a: 2, e: "Marco 說 switch to work inside the building after lunch → 下午做室內工作。drywall 是要安裝的，不是要訂購。" },
      { q: "What does the woman ask Marco to do?", o: ["Check the forecast again","Operate the crane","Install drywall on the roof","Secure some materials"], a: 3, e: "make sure all the loose materials on the roof are tied down → 把材料固定好。tied down 換成 secure。" },
    ],
  },
  {
    lines: [
      ["M","Hi, this is Leon Fischer at Dovetail Consulting. Your truck just delivered our furniture order, but something's missing."],
      ["W","I'm sorry to hear that. Could you tell me what's missing?"],
      ["M","The desks, chairs, and filing cabinets are all here. But we only received one of the whiteboards for our meeting rooms."],
      ["W","Let me check. Ah, the rest are on back order. The manufacturer will ship them to our warehouse next week."],
      ["M","Next week? We're holding a workshop for new staff on Monday, and we really need them."],
      ["W","In that case, I can lend you some portable whiteboards from our showroom until your order arrives. Our driver can bring them over tomorrow."],
    ],
    graphic: {"kind":"table","title":"Kessler Office Supply: Order 5832","headers":["Item","Quantity"],"rows":[["Standing desks","12"],["Desk chairs","20"],["Filing cabinets","8"],["Whiteboards","4"]]},
    qs: [
      { q: "Where does the woman most likely work?", o: ["At a consulting firm","At a moving company","At an office supply company","At a furniture factory"], a: 2, e: "男子打給送貨的廠商抱怨少貨，她查訂單、說貨在 back order、可從 showroom 借 → 辦公用品公司。consulting 是男子的公司。" },
      { q: "Look at the graphic. How many whiteboards have not been delivered yet?", o: ["1","2","3","4"], a: 2, e: "訂單上白板是 4 塊，男子說 only received one → 還差 3 塊。直接選聽到的 one 或表上的 4 都是陷阱。" },
      { q: "What does the woman offer to do?", o: ["Provide some items temporarily","Refund the entire order","Reschedule a workshop","Pick up the extra desks"], a: 0, e: "lend you some portable whiteboards ... until your order arrives → 暫時提供替代品。lend 換成 provide temporarily。" },
    ],
  },
  {
    lines: [
      ["M","Diana, did you see the letter from Corwin Paper? They're raising their prices by eighteen percent starting in January."],
      ["W","Eighteen percent? We've been ordering from them for fifteen years."],
      ["M","I know. They say the cost of raw materials has gone up. But I've heard that a couple of other suppliers are only raising their prices by about five percent."],
      ["W","Then let's get quotes from two or three of them. If Corwin won't offer us a better rate, we might have to switch."],
      ["M","I'll start calling around this afternoon."],
    ],
    qs: [
      { q: "What is the man mainly discussing?", o: ["A late shipment","An upcoming price increase","A new product line","A paper shortage"], a: 1, e: "Corwin Paper 要 raising their prices by eighteen percent starting in January → 即將漲價。" },
      { q: "What does the woman imply when she says, \"We've been ordering from them for fifteen years\"?", o: ["She wants to celebrate a business anniversary","She thinks the letter was sent by mistake","She is satisfied with the supplier's service","She expected better treatment as a loyal customer"], a: 3, e: "聽到漲百分之十八，她強調合作十五年 → 暗示身為老客戶不該被這樣對待。她後面說可能要換廠商，可知並不滿意。" },
      { q: "What will the man do this afternoon?", o: ["Contact other suppliers","Reply to a letter","Visit Corwin Paper","Place a large order"], a: 0, e: "I'll start calling around → 打電話問其他供應商的報價。calling around 換成 contact other suppliers。" },
    ],
  },
]);
