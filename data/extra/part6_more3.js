// Part 6 短文填空（追加練習，第 3 批）
// 以 push 追加在 data/part6.js 之後；題目以陣列順序當 ID，新增請加在最後面。
window.PART6.push(...[
  // 1. letter：銀行分行搬遷通知
  {
    passage: {
      kind: "letter",
      title: "Letter",
      meta: [["To", "Harborview Savings Bank Customers"], ["From", "Lorraine Petit, Branch Manager"], ["Date", "February 10"]],
      body: "Dear Valued Customer,\n\nWe are writing to let you know that our Elm Street branch {{1}} to a larger space at 410 Carver Avenue on Monday, March 3. The new building is just two blocks from the current location and offers free customer parking.\n\nThe Elm Street branch will close for the last time at 5:00 P.M. on Friday, February 28. All accounts will be transferred {{2}}, so you do not need to take any action. Your account numbers, cards, and checks will remain the same.\n\n{{3}} In addition to six teller windows, the Carver Avenue branch will have three private meeting rooms where you can discuss loans and investments with our advisors.\n\nPlease note that the ATM outside the Elm Street branch will remain in service until March 2. {{4}}, customers can use the two new ATMs at the Carver Avenue entrance.\n\nSincerely,\nLorraine Petit\nBranch Manager, Harborview Savings Bank",
    },
    qs: [
      { o: ["moved","has moved","will move","was moving"], a: 2, type: "grammar", e: "信件日期是 February 10，搬遷日期是 March 3，而且後文說舊分行 February 28 才最後一天營業，所以是未來的事，用 will move。moved、has moved 表示已經搬完，與日期矛盾。" },
      { o: ["temporarily","previously","rarely","automatically"], a: 3, type: "vocab", e: "後半句說「所以您不需要採取任何行動」，表示帳戶會「自動」轉移，選 automatically。temporarily「暫時地」不合理，因為帳號之後都維持不變，是永久轉移。" },
      { o: ["Our Elm Street branch has received several awards for customer service.","The new branch will also offer a wider range of services.","Please return your old checks to us before March 3.","We apologize for the long lines at the branch last month."], a: 1, type: "insert", e: "下一句用 In addition to 列出新分行的櫃台和私人會議室，正好說明「更多服務」，所以這句最能銜接。要求歸還舊支票與前文「支票維持不變」矛盾。" },
      { o: ["Previously","For example","Otherwise","After that"], a: 3, type: "connector", e: "前句說舊分行的 ATM 用到 March 2，之後（新分行 March 3 開幕）就改用新分行的 ATM，用 After that「在那之後」。Previously「先前」不對，新分行的 ATM 在那之前還不存在。" },
    ],
  },
  // 2. email：旅遊行程變更
  {
    passage: {
      kind: "email",
      title: "E-mail",
      meta: [["To", "Ingrid Halvorsen"], ["From", "Bluecrest Tours"], ["Date", "May 28"], ["Subject", "Change to your tour itinerary"]],
      body: "Dear Ms. Halvorsen,\n\nWe are writing about your Coastal Portugal tour, which departs from Lisbon on June 12. {{1}} Because of construction work at Nazaré harbor, the boat trip planned for Day 3 {{2}} by the local authorities.\n\nTo replace it, we have arranged a guided visit to the historic walled town of Óbidos. This visit includes lunch at a family-owned restaurant, and there is no {{3}} cost to you.\n\nAll other parts of the itinerary remain unchanged. {{4}}, to thank you for your understanding, we have upgraded your room at the hotel in Porto to a sea-view room at no charge.\n\nA revised itinerary is attached to this e-mail. If you have any questions, please reply to this message or call us at 555-0163.\n\nBest regards,\nTomás Ferreira\nCustomer Care, Bluecrest Tours",
    },
    qs: [
      { o: ["Thank you for completing our survey about your recent tour.","Your tour guide will meet you at the Porto train station.","We regret to inform you that one activity on your schedule has had to be changed.","Prices for our tours will increase by 10 percent next year."], a: 2, type: "insert", e: "這句先告知「行程中有一個活動必須變更」，下一句接著說明原因（港口施工、遊船取消），前後連貫。感謝填寫「行程結束後的問卷」不對，因為旅程 June 12 才出發。" },
      { o: ["has been canceled","has canceled","is canceling","will cancel"], a: 0, type: "grammar", e: "主詞是 the boat trip，遊船是「被」當地政府取消，後面又有 by the local authorities，要用被動 has been canceled。其他選項都是主動語態，變成遊船去取消別的東西。" },
      { o: ["extensive","previous","considerate","additional"], a: 3, type: "vocab", e: "替代行程含午餐，「不需額外付費」是 no additional cost。previous「先前的」、considerate「體貼的」都不能形容費用。" },
      { o: ["As a result","Otherwise","In addition","Instead"], a: 2, type: "connector", e: "前面已安排替代行程，這裡再「另外」免費升級海景房，是追加補償，用 In addition。As a result 表因果，但「其他行程不變」並不會導致升級房間。" },
    ],
  },
  // 3. brochure：企業度假村
  {
    passage: {
      kind: "brochure",
      title: "Pinecrest Lodge: Your Next Corporate Retreat",
      body: "Located just ninety minutes from downtown, Pinecrest Lodge offers a quiet setting for team-building events, planning sessions, and company retreats. Our {{1}} include four meeting rooms, a 200-seat auditorium, and high-speed wireless Internet throughout the property.\n\nEvery package comes with a dedicated event coordinator {{2}} will handle everything from room setup to audiovisual equipment. Our chefs prepare three meals daily using {{3}} grown vegetables from nearby farms, and special dietary requests can easily be accommodated.\n\n{{4}} Guests can enjoy hiking trails, canoeing on Silver Lake, and a fitness center that is open 24 hours a day. In the evening, many groups gather around our outdoor fire pit.\n\nPackages are available for groups of 15 to 150 people. To request a quote, visit www.pinecrestlodge.com/events or call our sales team at 555-0142.",
    },
    qs: [
      { o: ["proceeds","estimates","facilities","admissions"], a: 2, type: "vocab", e: "後面列出會議室、禮堂、無線網路，這些都是「設施」facilities。proceeds「收益」、admissions「入場」都不是會議室這類東西。" },
      { o: ["which","whom","whose","who"], a: 3, type: "grammar", e: "先行詞是 coordinator（人），空格後面缺主詞（___ will handle），要用主格關係代名詞 who。which 用於事物；whom 是受格，後面不能直接接動詞。" },
      { o: ["local","locally","location","localize"], a: 1, type: "grammar", e: "空格修飾後面的過去分詞 grown（種植的），修飾分詞要用副詞 locally「在地種植的」。local 是形容詞，不能修飾 grown。" },
      { o: ["Meeting rooms must be reserved at least one year in advance.","After a full day of meetings, your team will find plenty of ways to relax.","The lodge was closed for renovations last winter.","Our chefs have won several regional cooking awards."], a: 1, type: "insert", e: "這段接下來列出健行、划獨木舟、健身房、營火等休閒活動，這句「開完會後有很多放鬆方式」正好帶出整段。主廚得獎和下一句的休閒活動沒有關係。" },
    ],
  },
  // 4. article：在地五金行開網店
  {
    passage: {
      kind: "article",
      title: "Dunmore Hardware Goes Online",
      body: "MILLBROOK (April 4) — Dunmore Hardware, a family business that {{1}} on Main Street since 1976, will launch an online store next month. Owner Priya Nair says many longtime customers have moved out of the area in recent years but still want to buy from the store. {{2}}, she decided to offer its products on the Web.\n\nThe Web site will offer about 3,000 items, and customers will also be able to order online and pick up their purchases at the store on the same day.\n\nMs. Nair does not expect the online store to replace in-person shopping, however. {{3}} \"Our staff can explain how to fix a leaking pipe or choose the right paint. A Web site can't do that,\" she said.\n\nTo celebrate the launch, the store will hold a special event on May 10. Visitors will receive {{4}} coffee and a 15 percent discount on all purchases.",
    },
    qs: [
      { o: ["has operated","operates","will operate","is operated"], a: 0, type: "grammar", e: "後面有 since 1976「從 1976 年至今」，要用現在完成式 has operated。operates 是現在簡單式，不能搭配 since；is operated 也是現在式（且是被動）。" },
      { o: ["In contrast","For example","Otherwise","As a result"], a: 3, type: "connector", e: "前句是原因（老顧客搬走但仍想買），後句是結果（決定開網店），用 As a result。In contrast 表對比、For example 表舉例，都不合邏輯。" },
      { o: ["Online sales already account for most of the store's revenue.","She believes that customers will continue to value advice from experienced staff.","The store's parking lot will be expanded next year.","Ms. Nair's father opened the store after working as a carpenter."], a: 1, type: "insert", e: "前句說她不認為網店會取代實體購物，後面引言說店員能教你修水管、挑油漆，中間放「顧客仍重視有經驗店員的建議」最連貫。網路銷售已占大部分營收與「下個月才上線」矛盾。" },
      { o: ["complementary","complimentary","comprehensive","competitive"], a: 1, type: "vocab", e: "活動當天提供「免費的」咖啡，用 complimentary。complementary 是「互補的」，拼字很像但意思不同，是多益常考的易混字。" },
    ],
  },
  // 5. notice：住戶停車場整修
  {
    passage: {
      kind: "notice",
      title: "Notice to Tenants: Parking Garage Resurfacing",
      body: "The underground parking garage at Ashford Court {{1}} from Monday, October 7, through Friday, October 11. During this period, no vehicles may be parked in the garage at any time.\n\nTenants may use the visitor lot on Bray Street {{2}} the work is being done. Temporary parking permits for the lot can be picked up at the management office starting October 1. Please display your permit on the dashboard at all times.\n\nAll vehicles must be removed from the garage by 7:00 A.M. on October 7. {{3}}, they will be towed at the owner's expense.\n\n{{4}} We understand that this may cause some inconvenience, and we thank you for your patience and cooperation.\n\nIf you have any questions, please contact the management office at 555-0118.\n\nAshford Court Management",
    },
    qs: [
      { o: ["will be resurfaced","is resurfacing","resurfaced","has resurfaced"], a: 0, type: "grammar", e: "停車場是「被」重新鋪面，要用被動；而且通行證 October 1 才開始領，表示工程在未來，用 will be resurfaced。is resurfacing 是主動，變成停車場自己去鋪路面。" },
      { o: ["while","during","until","despite"], a: 0, type: "grammar", e: "空格後面是完整子句 the work is being done，要用連接詞 while「在……的期間」。during、despite 是介系詞，後面只能接名詞；until 語意變成「直到施工才可使用」，不合理。" },
      { o: ["Therefore","Similarly","In fact","Otherwise"], a: 3, type: "connector", e: "前句要求 7 點前移車，後句說「否則」會被拖吊，用 Otherwise。Therefore 表因果，變成「因為要移車所以被拖吊」，邏輯不通。" },
      { o: ["The visitor lot will also be closed during the same week.","Tenants are reminded that rent is due on the first of each month.","The work is necessary to repair cracks and improve drainage in the garage.","The garage was last resurfaced only two months ago."], a: 2, type: "insert", e: "下一句說「我們了解這可能造成不便」，前面先說明施工的必要性（修補裂縫、改善排水）最自然。訪客停車場也關閉與前文「可以停訪客停車場」矛盾。" },
    ],
  },
  // 6. announcement：新客戶系統訓練
  {
    passage: {
      kind: "announcement",
      title: "Training Announcement: CRM Pro",
      body: "All sales and support staff are required to attend a training session on CRM Pro, the new customer database that will replace our current system on February 1. Sessions will be held on January 20, 22, and 24 in Conference Room B, and each one lasts about three hours.\n\nPlease register for one session through the HR portal by January 15. Space is limited, so we encourage you to sign up early. {{1}}\n\nDuring the training, participants will learn how to enter customer information, track orders, and create sales reports. Employees {{2}} the session will receive a certificate of completion.\n\nAnyone who misses the training will not be given access to CRM Pro. {{3}}, employees who will be away on all three dates may complete an online version of the course instead. If you have any questions about this {{4}}, please contact Janet Cole in Human Resources.",
    },
    qs: [
      { o: ["Once a session is full, it will no longer appear on the registration page.","Certificates will be mailed to your home address.","The training was held last month in the main office.","Our current system has been in use for more than ten years."], a: 0, type: "insert", e: "前句說名額有限、請盡早報名，接著說「額滿的場次就不會再出現在報名頁面」，正好說明為什麼要早點報名。「上個月已經辦過」與一月才開課的內容矛盾。" },
      { o: ["completed","completing","complete","completion"], a: 1, type: "grammar", e: "句子已有主要動詞 will receive，空格是修飾 Employees 的分詞片語；員工「主動完成」課程，用現在分詞 completing。completed 是被動意思，變成員工被完成。" },
      { o: ["Therefore","Similarly","However","For instance"], a: 2, type: "connector", e: "前句說沒參加訓練就不能使用系統（規定），後句說請假的人可以改上線上課程（例外），前後是轉折，用 However。Therefore 表因果，邏輯不通。" },
      { o: ["requisition","requirement","recruitment","retirement"], a: 1, type: "vocab", e: "整篇在說「必須參加訓練」這項規定，this requirement 指的就是它。requisition「請購單」、recruitment「招募」拼字相近但意思不同。" },
    ],
  },
  // 7. invoice：供應商發票備註（部分出貨）
  {
    passage: {
      kind: "invoice",
      title: "Gratham Packaging Supplies — Invoice #4471",
      meta: [["Customer", "Bellwood Candle Co."], ["Invoice Date", "November 3"], ["Amount Due", "$1,350.00"]],
      body: "Note to customer:\n\nThank you for your recent order of 5,000 shipping boxes. Please note that only 3,000 of the boxes {{1}} on October 30. The remaining 2,000 are currently out of stock and will be sent to you by November 14. {{2}}, this invoice covers only the boxes that have already been delivered. A separate invoice will be issued for the rest of your order.\n\n{{3}} As a valued customer, however, you are entitled to a 2 percent discount if this invoice is paid within ten days.\n\nPayment can be made by bank transfer or by check. Please include the invoice number with your payment so that it can be {{4}} to the correct account.\n\nQuestions about this invoice may be directed to our billing department at 555-0199 or billing@grathampack.com.",
    },
    qs: [
      { o: ["will be shipped","are shipping","were shipped","have been shipping"], a: 2, type: "grammar", e: "發票日期是 November 3，出貨日 October 30 已經過去，且箱子是「被」寄出，用過去被動 were shipped。will be shipped 是未來式，與日期矛盾；後文也說這張發票只收「已送達」的部分。" },
      { o: ["Nevertheless","Therefore","For example","Meanwhile"], a: 1, type: "connector", e: "因為剩下的箱子還沒出貨，「所以」這張發票只收已送達的部分，是因果關係，用 Therefore。Nevertheless 表「儘管如此」，前後並非轉折。" },
      { o: ["Payment for this invoice is due within 30 days.","The remaining boxes were delivered yesterday.","We have recently added gift bags to our product line.","Your order has been canceled at your request."], a: 0, type: "insert", e: "下一句用 however 說「但如果十天內付款可享 2% 折扣」，前面先說一般的付款期限 30 天，兩句才形成對比。「剩下的箱子昨天已送達」與前文 November 14 才寄出矛盾。" },
      { o: ["applied","appealed","implied","supplied"], a: 0, type: "vocab", e: "付款要「入帳到」正確的帳戶，apply a payment to an account 是會計常用說法。appealed「上訴」、implied「暗示」、supplied「供應」拼字相似但意思不對。" },
    ],
  },
  // 8. webpage：研討會場地與交通
  {
    passage: {
      kind: "webpage",
      title: "Pacific Logistics Forum 2027 — Venue & Travel",
      body: "The Pacific Logistics Forum will take place at the Haverford Convention Center in Vancouver from April 8 to 10. The center is {{1}} located next to Waterfront Station, so it is easy to reach by train or bus from anywhere in the city.\n\nAttendees {{2}} rooms at the Bayshore Hotel before March 1 will receive a special conference rate of $159 per night. To receive this rate, simply mention the code PLF27 when you make your reservation. {{3}}\n\nA free shuttle bus will run between the hotel and the convention center every 20 minutes during the forum. Attendees who plan to drive should note that parking at the center is very limited; {{4}} is strongly recommended that you use public transportation.\n\nFor information about visa requirements and airport transfers, please see the Travel FAQ page.",
    },
    qs: [
      { o: ["considerably","consequently","consistently","conveniently"], a: 3, type: "vocab", e: "會場就在車站旁、交通方便，conveniently located「位置便利」是固定搭配。considerably「相當地」、consequently「因此」字首相似，但不能修飾 located。" },
      { o: ["booked","book","will book","booking"], a: 3, type: "grammar", e: "句子主要動詞是 will receive，空格引導修飾 Attendees 的分詞片語；與會者「主動訂房」，用現在分詞 booking。booked 是被動意思；book、will book 會造成一句兩個動詞。" },
      { o: ["The convention center first opened to the public in 1998.","Rooms that are not reserved by that date will be released to the general public.","Speakers for the forum will be announced next week.","Shuttle bus tickets cost $5 per ride."], a: 1, type: "insert", e: "前面提到 March 1 前訂房才有優惠價，這句的 by that date 指的就是 March 1，說明過了期限房間會開放給一般大眾，前後緊扣。接駁車要 $5 與下段「免費接駁車」矛盾。" },
      { o: ["it","this","they","there"], a: 0, type: "grammar", e: "It is recommended that… 是虛主詞句型，it 代替後面的 that 子句。there 只能用於 there is/are + 名詞；this 不能當虛主詞。" },
    ],
  },
  // 9. email：住宿滿意度問卷邀請
  {
    passage: {
      kind: "email",
      title: "E-mail",
      meta: [["To", "Gerald Abernathy"], ["From", "Linden Park Hotel"], ["Date", "May 9"], ["Subject", "Tell us about your stay"]],
      body: "Dear Mr. Abernathy,\n\nThank you for staying at the Linden Park Hotel last week. We hope you enjoyed your visit. To help us improve our services, we would like to invite you to {{1}} in a short online survey about your stay.\n\nThe survey takes about five minutes to complete. {{2}}, it asks you to rate the cleanliness of your room, the friendliness of our staff, and the quality of our breakfast. All responses {{3}} confidential and will be used only to improve our services.\n\n{{4}} The winner will receive a free two-night stay at any Linden Park location.\n\nTo begin the survey, simply click the link below. We appreciate your time and look forward to welcoming you back.\n\nWarm regards,\nNadia Collins\nGuest Experience Manager",
    },
    qs: [
      { o: ["attend","participate","answer","complete"], a: 1, type: "vocab", e: "空格後面有介系詞 in，participate in「參加」是固定搭配。attend、answer、complete 都是及物動詞，後面直接接受詞，不會接 in。" },
      { o: ["Specifically","Otherwise","Nevertheless","As a result"], a: 0, type: "connector", e: "前句說問卷約五分鐘，後句具體說明問卷內容（評分房間、員工、早餐），用 Specifically「具體來說」。As a result 表因果，問卷內容不是「五分鐘」造成的結果。" },
      { o: ["will keep","kept","have kept","will be kept"], a: 3, type: "grammar", e: "主詞是 All responses，回覆是「被」保密，用被動 will be kept；後面 will be used 也是未來被動，前後一致。will keep 是主動，變成回覆去保密別的東西。" },
      { o: ["Our breakfast buffet is now open until 11:00 A.M.","Your reservation for next month has been confirmed.","Everyone who completes the survey by May 31 will be entered into a prize drawing.","Please return your room key to the front desk."], a: 2, type: "insert", e: "下一句說 The winner「得獎者」會獲得兩晚免費住宿，前面必須先提到抽獎，只有這句符合。其他選項都沒有提到任何抽獎或得獎者。" },
    ],
  },
  // 10. announcement：咖啡品牌與鐵路公司合作
  {
    passage: {
      kind: "announcement",
      title: "Ridgeway Coffee and Northline Rail Announce Partnership",
      body: "TORONTO (September 2) — Ridgeway Coffee and Northline Rail announced today that they {{1}} a partnership to bring fresh coffee to train passengers. Starting October 1, Ridgeway coffee and pastries will be sold in the café cars of all Northline trains traveling between Toronto and Montreal.\n\nThe partnership is part of Northline's ongoing effort to improve its onboard services. {{2}}, the company recently installed faster wireless Internet and more comfortable seating on many of its trains.\n\n\"Many of our passengers are already loyal Ridgeway customers,\" said Northline president Carla Dumont. {{3}}\n\nRidgeway, which operates 85 cafés in Ontario and Quebec, expects the agreement to {{4}} its annual sales by about 5 percent. The company also plans to offer a special travel mug that passengers can purchase on board.",
    },
    qs: [
      { o: ["will have formed","have formed","were formed","forming"], a: 1, type: "grammar", e: "今天宣布「已經」建立合作關係，用現在完成式 have formed。were formed 是被動，但主詞 they 是主動建立合作的一方；forming 缺少主要動詞。" },
      { o: ["In contrast","Otherwise","Even so","For example"], a: 3, type: "connector", e: "前句說公司努力改善車上服務，後句舉出具體做法（更快的網路、更舒適的座位），用 For example。In contrast 表對比，但兩句意思方向相同。" },
      { o: ["\"Now they will be able to enjoy their favorite coffee throughout their journey,\" she added.","Train tickets can be purchased online or at any station.","The café cars will be closed for renovations until next year.","Ridgeway has decided to close several of its cafés."], a: 0, type: "insert", e: "前句是總裁說「很多乘客已經是 Ridgeway 的忠實顧客」，接著說「現在他們在整趟旅程都能喝到愛喝的咖啡」最連貫，they 指乘客。餐車整修到明年與 October 1 開賣矛盾。" },
      { o: ["rise","raise","arise","arouse"], a: 1, type: "vocab", e: "空格後有受詞 its annual sales，要用及物動詞 raise「提高」。rise「上升」是不及物動詞，後面不能接受詞；arise「發生」、arouse「喚起」意思不對。" },
    ],
  },
  // 11. article：公司電子報員工專訪
  {
    passage: {
      kind: "article",
      title: "Employee Spotlight: Marisol Ortega",
      body: "This month's newsletter {{1}} Marisol Ortega, who joined our accounting department eight years ago as a junior clerk. Since then, she {{2}} three promotions, and she now leads a team of twelve.\n\nMs. Ortega is best known for designing the online system that employees now use to submit their expense reports. Before the system was introduced, processing a single report took up to two weeks. Today, it takes only three days. {{3}}\n\nOutside of work, Ms. Ortega volunteers as a math tutor at the Crestwood Public Library every Saturday morning. \"Helping students gain {{4}} in themselves is the most rewarding thing I do,\" she says.\n\nPlease join us in congratulating Ms. Ortega on her many achievements. If you would like to suggest a colleague for a future Employee Spotlight, please e-mail the editor at newsletter@corvantis.com.",
    },
    qs: [
      { o: ["performs","attends","features","applies"], a: 2, type: "vocab", e: "電子報「以……為專題介紹」用 feature，This month's newsletter features + 人名 是常見說法。performs「表演」、attends「出席」主詞不會是電子報。" },
      { o: ["received","will receive","has received","receives"], a: 2, type: "grammar", e: "Since then「從那時起到現在」要搭配現在完成式 has received。received 是單純過去式，不能和 since 連用；will receive 與「已經升遷三次」的語意不符。" },
      { o: ["Her work has saved the company thousands of hours each year.","Expense reports must be submitted by the end of each month.","She plans to retire from the company next spring.","The library is open every day except Sunday."], a: 0, type: "insert", e: "前面說報帳流程從兩週縮短到三天，接著總結「她的成果每年為公司省下數千小時」最自然。圖書館開放時間和報帳系統無關，也和下一段的家教內容銜接不上。" },
      { o: ["confident","confidently","confide","confidence"], a: 3, type: "grammar", e: "gain 是及物動詞，後面要接名詞當受詞，gain confidence in oneself「建立自信」。confident 是形容詞、confidently 是副詞，都不能當受詞。" },
    ],
  },
  // 12. letter：雜誌訂閱費調漲通知
  {
    passage: {
      kind: "letter",
      title: "Letter",
      meta: [["To", "Gardener's Monthly Subscribers"], ["From", "Gardener's Monthly, Customer Service"], ["Date", "May 15"]],
      body: "Dear Subscriber,\n\nFor the past five years, the subscription price of Gardener's Monthly {{1}} the same. {{2}}, rising paper and delivery costs have made it necessary for us to raise our rates. Beginning with the July issue, a one-year subscription will cost $36, up from $30.\n\nCurrent subscribers will not be affected until their subscriptions come up for {{3}}. If you would like to lock in the current price, you may extend your subscription by up to three years at the old rate. This offer is available until June 30.\n\n{{4}} Starting in July, it will include more pages of seasonal planting guides as well as a new section on growing plants indoors.\n\nThank you for your continued support. We hope you enjoy many more years of Gardener's Monthly.\n\nSincerely,\nWalter Briggs\nPublisher",
    },
    qs: [
      { o: ["remains","will remain","has remained","remaining"], a: 2, type: "grammar", e: "For the past five years「過去五年來（一直到現在）」要搭配現在完成式 has remained。remains 是現在簡單式，不能和 for the past five years 連用；而且價格即將調漲，will remain 也不對。" },
      { o: ["Therefore","For example","Likewise","However"], a: 3, type: "connector", e: "前句說價格五年來都沒變，後句說成本上升必須漲價，前後是轉折，用 However。Therefore 表因果，「價格沒變」不是漲價的原因。" },
      { o: ["renewal","removal","refusal","reversal"], a: 0, type: "vocab", e: "現有訂戶要等到訂閱「續訂」時才適用新價格，come up for renewal「到了該續約的時候」是固定說法。removal「移除」、refusal「拒絕」拼字相近但意思不對。" },
      { o: ["We are also pleased to announce that the magazine is being redesigned.","Your payment of $30 has been refunded to your account.","Subscriptions can be canceled at any time on our Web site.","Our office will be closed on July 4 for the holiday."], a: 0, type: "insert", e: "下一句的 it 指 the magazine，並說明七月起會增加頁數和新單元，所以前面要先宣布「雜誌正在改版」。「訂閱可隨時取消」裡沒有能讓 it 指涉、又能「增加內容」的東西。" },
    ],
  },
  // 13. ad：翻譯服務廣告
  {
    passage: {
      kind: "ad",
      title: "Lingua Bridge Translation Services",
      body: "Need professional translations fast? Lingua Bridge has been helping businesses communicate with international clients for more than fifteen years. Our team of 60 certified translators works in over 30 languages and {{1}} in legal, medical, and technical documents.\n\n{{2}} For example, a standard ten-page business contract can usually be returned within 48 hours. Rush service is also available for an additional fee.\n\nEvery translation is reviewed by a second translator before delivery to ensure {{3}}. {{4}}, all of the documents we receive are handled under strict confidentiality agreements, so your sensitive information is always safe with us.\n\nNew clients receive 10 percent off their first project. Request a free quote today at www.linguabridge.com, or call us at 555-0176 to speak with a project manager.",
    },
    qs: [
      { o: ["concentrates","focuses","specializes","qualifies"], a: 2, type: "vocab", e: "空格後接介系詞 in，specialize in「專精於」是固定搭配。concentrates 和 focuses 要接 on，不接 in；qualifies 是「具資格」，不合語意。" },
      { o: ["Our office is located on the fourth floor of the Hartley Building.","We are currently hiring experienced translators.","Most of our clients are based in Europe.","We are also known for our quick turnaround times."], a: 3, type: "insert", e: "下一句用 For example 舉出「十頁合約 48 小時內交件」，前面必須先說「我們以交件快速聞名」，例子才有所依據。徵求譯者與交件速度的例子無關。" },
      { o: ["accountability","accuracy","accessibility","accumulation"], a: 1, type: "vocab", e: "由第二位譯者審稿，是為了確保翻譯「正確」，ensure accuracy 最合理。accessibility「可及性」、accumulation「累積」字首相似但意思不對。" },
      { o: ["Instead","Otherwise","Furthermore","Even so"], a: 2, type: "connector", e: "前句講審稿確保品質，後句再補充「文件都依保密協議處理」，是追加優點，用 Furthermore。Even so 表「即使如此」，前後並沒有轉折。" },
    ],
  },
]);
