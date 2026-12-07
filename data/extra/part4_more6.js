// Part 4 追加練習（第 6 批）：25 段獨白（p4:104–p4:128）
window.PART4.push(...[
  {
    kind: "news", speaker: "M",
    text: "In local business news, Dalton Hardware, a family-owned store that has served the town of Millbrook for over forty years, is moving to a much larger space. The store will relocate to the former post office building on Grant Street, which has been empty since the post office closed two years ago. Owner Teresa Dalton says the extra room will allow the store to add a garden center and offer weekend workshops on basic home repairs. The building's historic front entrance and clock will be kept as part of the renovation. Dalton Hardware will close its current location on March twenty-eighth and reopen in the new building on April fifth. To celebrate, the first one hundred customers on opening day will receive a free set of gardening gloves. Coming up after the break, we'll take a look at this weekend's weather.",
    qs: [
      { q: "What is the news report mainly about?", o: ["A post office reopening","A garden center opening downtown","A local store moving to a new location","A historic building being torn down"], a: 2, e: "第一句就說 Dalton Hardware is moving to a much larger space，主旨是在地五金行搬遷。郵局是新店址的舊用途、園藝中心是新增的服務，都只是後面的細節。" },
      { q: "According to the speaker, what will the store begin offering?", o: ["Classes on home repair","Free delivery service","Extended evening hours","Discounts for seniors"], a: 0, e: "店主說會開 weekend workshops on basic home repairs，換句話說就是居家修繕的課程。其他服務都沒有提到。" },
      { q: "What will some customers receive on opening day?", o: ["A discount coupon","A small clock","A gift card","Gloves for gardening"], a: 3, e: "開幕當天前一百名顧客可拿到 a free set of gardening gloves。時鐘是大樓要保留的東西，不是贈品。" }
    ]
  },
  {
    kind: "broadcast", speaker: "W",
    text: "Good morning, this is Lena Ortiz with your seven forty-five traffic update. If you're heading downtown this morning, expect delays on most major roads. A water main repair on Bridge Street has closed one lane near the old train station, and traffic is moving slowly in both directions. Highway 9 is even worse, because a minor accident near Exit 12 is still being cleared. My advice is to take the route that's only five minutes slower than usual. Also, a reminder for anyone driving to the Lakeside Arena tonight: the north parking lot will be closed for repaving, so please use the south lot instead. Arena staff say the south lot will open one hour earlier than normal, at five P.M. I'll be back with another update at eight fifteen.",
    graphic: {"kind":"table","title":"Current Travel Times to Downtown","headers":["Route","Usual Time","Today"],"rows":[["Highway 9","20 minutes","55 minutes"],["Coastal Road","25 minutes","30 minutes"],["Ridge Parkway","30 minutes","45 minutes"],["Bridge Street","15 minutes","40 minutes"]]},
    qs: [
      { q: "Who most likely is the speaker?", o: ["A city engineer","A radio traffic reporter","An arena employee","A bus driver"], a: 1, e: "開頭 with your seven forty-five traffic update，說話者是播報路況的電台記者。體育館員工只是後面被引用的消息來源。" },
      { q: "Look at the graphic. Which route does the speaker recommend?", o: ["Highway 9","Bridge Street","Ridge Parkway","Coastal Road"], a: 3, e: "她建議走 only five minutes slower than usual 的路線。看表格，平常 25 分鐘、今天 30 分鐘的是 Coastal Road。Ridge Parkway 慢了 15 分鐘，不符合。" },
      { q: "What does the speaker say about the arena's south parking lot?", o: ["It will open earlier than usual.","It is being repaved.","It requires a parking permit.","It is located near the train station."], a: 0, e: "南停車場 will open one hour earlier than normal，就是比平常早開。正在重鋪路面的是北停車場，別搞混。" }
    ]
  },
  {
    kind: "broadcast", speaker: "M",
    text: "This is Marcus Bell with your weather forecast for the Ashton Valley area. It's been a dry week so far, but that's about to change. Rain will move in tomorrow and stay with us through the weekend, except for one day. Because of the forecast, organizers of the Ashton Summer Concert, which was planned for Saturday evening in Willow Park, have decided to move it to the only day this week with little chance of rain. The performers and start time will stay the same. If you bought tickets for Saturday, they'll be accepted on the new date, and no exchange is needed. Organizers also ask concertgoers to take the free shuttle bus from the community center, since parking near the park will be limited because of construction. Stay tuned for sports, coming up next.",
    graphic: {"kind":"table","title":"Ashton Valley Forecast","headers":["Day","Forecast","Chance of Rain"],"rows":[["Thursday","Rain","80%"],["Friday","Showers","70%"],["Saturday","Thunderstorms","90%"],["Sunday","Sunny","10%"]]},
    qs: [
      { q: "What is the speaker mainly reporting on?", o: ["Park construction","Ticket sales","Bus service","Weather conditions"], a: 3, e: "第一句 with your weather forecast，主要在報天氣。施工、票券、接駁車都是後段音樂會消息裡的細節字，是陷阱。" },
      { q: "Look at the graphic. On which day will the concert be held?", o: ["Thursday","Sunday","Friday","Saturday"], a: 1, e: "音樂會改到 the only day this week with little chance of rain。看表格降雨機率只有 10% 的是週日。週六是原本的日期，而且有雷雨。" },
      { q: "Why are listeners encouraged to take a shuttle bus?", o: ["The tickets include a bus fare.","The park is far from downtown.","Parking will be limited.","The roads may be flooded."], a: 2, e: "原因是 parking near the park will be limited because of construction，停車位有限。雖然在下雨，但沒說道路淹水。" }
    ]
  },
  {
    kind: "broadcast", speaker: "W",
    text: "Welcome to another episode of Main Street Makers, the podcast where I talk with people who've turned small ideas into successful local businesses. I'm your host, Nadia Brooks. My guest today is Owen Pratt, who started Spoke and Chain, a bicycle repair service that comes to your home or office. Owen began the business three years ago with one van and a set of tools. Today, he has eight vans serving four cities. When I first heard about his idea, I thought, who would pay extra to have a bike fixed in their driveway? Well, apparently, a lot of people. Owen will explain how he found his first customers and what he'd do differently if he started again. And as always, if you have a question for our guest, send it through our website, and we'll answer a few at the end of the show.",
    qs: [
      { q: "Who most likely is the speaker?", o: ["A podcast host","A bicycle mechanic","A delivery driver","A city official"], a: 0, e: "開頭說 the podcast where I talk with people…，接著 I'm your host，所以她是 podcast 主持人。修腳踏車的是來賓 Owen。" },
      { q: "Why does the speaker say, \"Well, apparently, a lot of people\"?", o: ["To complain about high repair costs","To describe a crowded event","To admit that her first opinion was wrong","To ask listeners to share the podcast"], a: 2, e: "她原本懷疑誰會付錢到府修車，接著說顯然很多人會，等於承認自己一開始的想法錯了，而且生意確實成長到八台車。" },
      { q: "What are listeners invited to do?", o: ["Book a repair online","Submit questions through a website","Visit a bicycle shop","Vote for a local business"], a: 1, e: "最後說 if you have a question for our guest, send it through our website，就是透過網站提問。網站不是用來預約維修的。" }
    ]
  },
  {
    kind: "news", speaker: "M",
    text: "Here's some news from the technology world. Telvia, the mobile phone company based in Oakridge, announced this morning that it will launch a new low-priced smartphone next month. The phone, called the Telvia Go, will cost under two hundred dollars, about half the price of the company's other models. Telvia says the phone is designed for students and older users who want a simple device with a long-lasting battery. In fact, the company claims the battery can last up to three days on a single charge. The Telvia Go will be available in three colors and can be ordered on the company's website starting May first. It will arrive in stores two weeks later. Telvia also plans to open a customer support center in Oakridge, which will create about sixty new jobs.",
    qs: [
      { q: "What is being announced?", o: ["A new customer support center","A company merger","A new product","A price increase"], a: 2, e: "第二句 will launch a new low-priced smartphone，宣布的是新產品。客服中心是最後才補充的消息，是陷阱。" },
      { q: "What feature of the phone does the speaker emphasize?", o: ["Its camera","Its large screen","Its light weight","Its battery life"], a: 3, e: "提到 long-lasting battery，還特別說充一次電可撐三天，強調的是電池續航力。" },
      { q: "What will happen starting May first?", o: ["Customers can order the phone online.","The phone will be sold in stores.","A new support center will open.","Telvia will hire new staff."], a: 0, e: "五月一日起 can be ordered on the company's website，也就是可以網路訂購。門市販售是兩週後，不是五月一日。" }
    ]
  },
  {
    kind: "news", speaker: "W",
    text: "In community news, the Fairhaven Public Library is bringing its books to the neighborhoods. Starting next Monday, a new mobile library van will visit five locations around the city each week, including two senior centers and three elementary schools. Library director Paul Hensley says the van was paid for by a grant from the Ridgeway Foundation. The van will carry about two thousand books, as well as laptops that visitors can use while it's parked. Anyone with a Fairhaven library card can borrow up to five items from the van, and returns can be made at any library branch. The library is also looking for volunteers to help drive and staff the van. If you're interested, you can sign up at the main branch's front desk or call the library directly.",
    qs: [
      { q: "What is the news report mainly about?", o: ["A new elementary school","A new library service","A senior center opening","A book donation drive"], a: 1, e: "開頭說圖書館 is bringing its books to the neighborhoods，接著介紹行動圖書館車，是新的圖書館服務。小學和老人中心只是停靠地點。" },
      { q: "How was the van paid for?", o: ["With a grant","With ticket sales","With city taxes","With membership fees"], a: 0, e: "館長說 the van was paid for by a grant from the Ridgeway Foundation，是用基金會的補助款。" },
      { q: "What does the library need?", o: ["Book donations","Additional laptops","Parking space","People to help operate the van"], a: 3, e: "圖書館 is looking for volunteers to help drive and staff the van，需要人手來營運這輛車。書和筆電是車上已經有的東西。" }
    ]
  },
  {
    kind: "broadcast", speaker: "M",
    text: "Good afternoon, I'm Victor Hale, and this is the Midday Business Hour. Our top story today: two of the region's grocery chains, Greenway Foods and Harper's Market, have agreed to merge. The combined company will operate under the Greenway name and run about ninety stores across three states. Executives say customers won't notice many changes at first, but over the next year, all Harper's stores will be renovated and given the Greenway sign. The companies also expect to save around forty million dollars a year by sharing warehouses and delivery trucks. That's not a small number. Some of those savings, they promise, will go toward lowering prices on everyday items like bread and milk. However, a few industry analysts are concerned that less competition could actually lead to higher prices. We'll hear from one of them right after this message from our sponsor.",
    qs: [
      { q: "What is the broadcast mainly about?", o: ["A warehouse closing","A new delivery service","Rising food prices","A business merger"], a: 3, e: "頭條就是兩家連鎖超市 have agreed to merge，主題是企業合併。倉庫、卡車、價格都是後面才出現的字，是陷阱。" },
      { q: "Why does the speaker say, \"That's not a small number\"?", o: ["To correct a mistake","To question an estimate","To emphasize that the savings are significant","To complain about high costs"], a: 2, e: "前一句說每年可省約四千萬美元，接著說這可不是小數目，是在強調這筆節省很可觀，並不是質疑或抱怨。" },
      { q: "What will listeners most likely hear next?", o: ["An interview with an executive","An advertisement","A weather report","A customer survey"], a: 1, e: "最後說 right after this message from our sponsor，所以接下來先播贊助商廣告，之後才是分析師的訪談。要訪問的也是分析師，不是公司高層。" }
    ]
  },
  {
    kind: "announcement", speaker: "W",
    text: "Attention, listeners of WBRV Community Radio. We have some important news about how you'll be able to hear us. Beginning on October first, our station will move to a new frequency, ninety-eight point seven FM. The change will allow our signal to reach listeners as far away as Clearwater and Danford, which have had poor reception for years. Our programs and hosts will stay the same, so you can still wake up with Morning Coffee and drive home with Afternoon Jazz. For anyone who listens online, nothing changes at all. To help you remember the new number, we'll be handing out free car stickers at the Harvest Fair this weekend. Just stop by our booth near the main stage.",
    qs: [
      { q: "What is the purpose of the announcement?", o: ["To inform listeners of a frequency change","To introduce a new program host","To promote a local fair","To ask for donations"], a: 0, e: "開頭說有關於 how you'll be able to hear us 的消息，接著說 will move to a new frequency，目的是通知改頻率。市集只是發貼紙的地點。" },
      { q: "According to the speaker, what will the change allow the station to do?", o: ["Add more music programs","Reach a wider area","Reduce operating costs","Broadcast online"], a: 1, e: "新頻率讓訊號 reach listeners as far away as Clearwater and Danford，也就是涵蓋更大的範圍。網路收聽本來就有，沒有改變。" },
      { q: "What will be given away at the fair?", o: ["Concert tickets","Coffee mugs","Stickers for vehicles","Radio sets"], a: 2, e: "會發 free car stickers，換句話說就是給汽車用的貼紙。Coffee 只是節目名稱 Morning Coffee 裡的字。" }
    ]
  },
  {
    kind: "broadcast", speaker: "M",
    text: "You're listening to KLMN Radio, and I'm Derek Shaw. Before we go to the evening news, I have a quick change to tonight's schedule. Mayor Chen was scheduled to join us right after the news, but she's been delayed at a city council meeting that's running late. So, we're going to swap two programs. Her interview will now air in the time slot originally planned for City Sports Talk, and the sports show will move up an hour. The mayor will be talking about the new bike lanes downtown and taking calls from listeners. If you'd like to ask her a question, the phone lines will open fifteen minutes before the interview starts. And don't forget, our Classic Jazz Hour will close out the night as usual.",
    graphic: {"kind":"table","title":"Tonight on KLMN Radio","headers":["Time","Program"],"rows":[["6:00 P.M.","Evening News"],["7:00 P.M.","Interview with Mayor Chen"],["8:00 P.M.","City Sports Talk"],["9:00 P.M.","Classic Jazz Hour"]]},
    qs: [
      { q: "Who most likely is the speaker?", o: ["A city council member","A radio announcer","A sports reporter","A jazz musician"], a: 1, e: "開頭 You're listening to KLMN Radio, and I'm Derek Shaw，他是電台播報員。市議會、體育、爵士都是後面提到的節目內容。" },
      { q: "Why was the interview rescheduled?", o: ["The mayor is ill.","The studio equipment failed.","A sports game ran late.","A meeting is taking longer than expected."], a: 3, e: "市長 delayed at a city council meeting that's running late，換句話說就是會議比預期久。延長的不是球賽。" },
      { q: "Look at the graphic. What time will the interview with the mayor begin?", o: ["6:00 P.M.","7:00 P.M.","8:00 P.M.","9:00 P.M."], a: 2, e: "訪談改到原本 City Sports Talk 的時段，看節目表是晚上八點。七點是原定時間，現在改播體育節目。" }
    ]
  },
  {
    kind: "news", speaker: "W",
    text: "In health news, Brennan Memorial Hospital opened its new children's clinic this morning. The two-story building, located next to the hospital's main entrance, will offer checkups, vaccinations, and care for minor injuries. Hospital president Dr. Lucia Ferreira says the clinic was built because families were often waiting more than two hours to see a doctor in the emergency room. The clinic will be open seven days a week, from eight A.M. to eight P.M., and appointments can be made online or by phone. Walk-in patients will also be accepted. To celebrate the opening, the clinic is hosting a free family health fair this Saturday, with games, healthy snacks, and short talks by staff nurses. For more information, visit the hospital's website.",
    qs: [
      { q: "What is the news report mainly about?", o: ["A health fair","A hospital job fair","A new medical facility","An emergency room renovation"], a: 2, e: "第一句說醫院 opened its new children's clinic，主旨是新的醫療設施。健康博覽會是後面的慶祝活動，急診室只是說明原因時提到。" },
      { q: "According to the speaker, why was the clinic built?", o: ["To shorten waiting times","To train new nurses","To replace an old building","To serve more elderly patients"], a: 0, e: "院長說家長在急診室 often waiting more than two hours，蓋診所就是為了縮短等候時間。" },
      { q: "What will happen on Saturday?", o: ["The clinic will close early.","An event will be held for families.","Vaccinations will be given for free.","The hospital president will give a speech."], a: 1, e: "週六有 a free family health fair，就是給家庭參加的活動。免費的是博覽會，不是疫苗；講座是護理師，不是院長。" }
    ]
  },
  {
    kind: "news", speaker: "M",
    text: "Tourism officials in Port Calloway released their summer figures today, and it was a record-breaking season. More than three hundred thousand visitors came to the city between June and August, up eighteen percent from last year. Officials credit the new direct flights from Denton and a popular television travel show that featured the city's harbor. Hotels were nearly full every weekend, and several restaurants extended their opening hours to keep up with demand. Now, if you live downtown, you probably already knew that. The city plans to use part of the extra tax income to improve public restrooms and add more signs for tourists in the harbor area. Officials are also asking residents for ideas on how to attract visitors during the quieter winter months. Suggestions can be sent through the city's website until the end of October.",
    qs: [
      { q: "What is the report mainly about?", o: ["A new airline route","A television program","Restaurant openings","Visitor numbers for the summer"], a: 3, e: "第一句說觀光官員 released their summer figures，而且是破紀錄的旺季，主旨是夏季遊客人數。航班和電視節目是成長原因，屬於細節。" },
      { q: "Why does the speaker say, \"Now, if you live downtown, you probably already knew that\"?", o: ["To invite residents to a meeting","To suggest that the busy conditions were easy to notice","To complain about noise in the harbor area","To recommend that residents avoid downtown"], a: 1, e: "前一句說飯店客滿、餐廳延長營業，住市中心的人親眼就看得到這種熱鬧，所以這句是暗示人潮擁擠很明顯，並不是抱怨或叫人避開。" },
      { q: "What are residents asked to do?", o: ["Share ideas for the winter season","Volunteer as tour guides","Pay a new tourist tax","Vote on a harbor project"], a: 0, e: "官員 asking residents for ideas on how to attract visitors during the quieter winter months，就是請居民提供冬季的點子。稅收是市府的收入，不是要居民繳新稅。" }
    ]
  },
  {
    kind: "talk", speaker: "W",
    text: "Hi, and welcome back to Workday Wisdom, the podcast with practical tips for busy professionals. In today's episode, we're talking about something that takes up hours of everyone's week: e-mail. Studies show that office workers check their inboxes more than thirty times a day. My first tip is simple. Instead of reading messages as they arrive, set two or three fixed times each day to go through your inbox. Second, if a reply will take less than two minutes, write it immediately rather than saving it for later. And third, turn off the pop-up notifications on your computer. You'll be surprised how much easier it is to focus. Later in the episode, I'll share a few templates you can use for common replies. But first, a quick word about our new online course on time management.",
    qs: [
      { q: "What is the episode mainly about?", o: ["Managing e-mail more efficiently","Writing business reports","Choosing new office software","Taking an online course"], a: 0, e: "第二句說 today's episode 要談 e-mail，接著給三個處理信件的訣竅，主旨是更有效率地管理電子郵件。線上課程是最後的廣告。" },
      { q: "What does the speaker recommend doing with short replies?", o: ["Saving them in a folder","Asking a coworker to send them","Writing them right away","Using a template for them"], a: 2, e: "不到兩分鐘的回信要 write it immediately，換句話說就是馬上寫。範本是稍後才要分享的內容，是陷阱。" },
      { q: "What will the speaker most likely talk about next?", o: ["Common reply templates","Results of a study","Computer settings","An online course"], a: 3, e: "最後說 But first, a quick word about our new online course，接下來先介紹線上課程。範本是 later in the episode 才會講。" }
    ]
  },
  {
    kind: "news", speaker: "M",
    text: "In city news, the Westfield Transportation Department has released the results of its first survey on how residents get to work. Nearly four thousand people responded to the survey this spring. Not surprisingly, driving remains the most common choice. But city planners were encouraged by the number of people who said they ride a bicycle, which was higher than expected. Based on the results, the city will invest in the second most popular way to commute, adding new routes and more frequent service starting next year. The department also wants to make walking safer, so it will install brighter street lights on several main roads. A full report will be presented at the city council meeting next Tuesday, and residents are welcome to attend and comment.",
    graphic: {"kind":"bars","title":"How Westfield Residents Commute to Work","unit":"%","items":[["Car",46],["Bus",24],["Bicycle",18],["Walking",12]]},
    qs: [
      { q: "What is the main topic of the news report?", o: ["A new bicycle-sharing program","Road construction downtown","The results of a transportation survey","Changes to street parking"], a: 2, e: "第一句說交通局 released the results of its first survey on how residents get to work，主題是通勤調查結果。腳踏車只是調查中提到的一項。" },
      { q: "Look at the graphic. Which type of transportation will the city invest in?", o: ["Car","Bus","Bicycle","Walking"], a: 1, e: "市府要投資 the second most popular way to commute，看圖第二高的是公車（24%），而且 new routes and more frequent service 也符合公車。腳踏車只是比預期多，排第三。" },
      { q: "What will happen next Tuesday?", o: ["New street lights will be installed.","Bus service will begin.","A survey will be sent out.","Officials will share findings at a public meeting."], a: 3, e: "下週二 a full report will be presented at the city council meeting，換句話說就是在會議上公布調查結果。路燈和新路線沒有說下週二開始。" }
    ]
  },
  {
    kind: "broadcast", speaker: "W",
    text: "This is Kara Lindgren with a weather alert for the Pine Ridge area. Heavy snow is expected to begin late tonight and continue through tomorrow afternoon, with up to thirty centimeters in some places. Because of the storm, all public schools in the district will be closed tomorrow. City buses will run on a reduced schedule, and riders should expect delays of up to thirty minutes. If you don't need to drive, officials are asking you to stay home so that snowplows can clear the roads. The Pine Ridge Community Center will stay open as a warming shelter for anyone who loses power or heat. Temperatures are expected to rise on Thursday, so the snow should begin melting by the weekend. I'll have more updates throughout the evening.",
    qs: [
      { q: "What is the purpose of the broadcast?", o: ["To announce a school event","To report on road repairs","To explain a new bus route","To warn listeners about a storm"], a: 3, e: "第一句 with a weather alert，接著說大雪要來，目的是警告聽眾暴風雪。學校、公車、道路都是後面提到的影響。" },
      { q: "What are drivers asked to do?", o: ["Stay off the roads if possible","Use snow tires","Park in public garages","Take city buses instead"], a: 0, e: "官員說 if you don't need to drive… stay home，換句話說就是盡量不要上路。並沒有叫大家改搭公車。" },
      { q: "What will the community center provide?", o: ["Free meals","Snow shovels","A warm place to stay","Information about schools"], a: 2, e: "社區中心會作為 warming shelter，就是可以取暖的地方。" }
    ]
  },
  {
    kind: "news", speaker: "M",
    text: "In business news, Kessler Pharmaceuticals has announced that it will move its headquarters from the suburbs to downtown Halford next summer. The company has signed a fifteen-year lease for six floors of the newly built Harbor Tower on Lake Street. About eight hundred employees will work in the new offices, and Kessler expects to hire three hundred more over the next two years, mostly in research and sales. I'd say that's welcome news for the coffee shops on Lake Street. Several of them had closed after a large insurance company left the area last year. Kessler's chief executive said the move will make it easier to attract young workers who prefer to live in the city and use public transportation. The company's old campus will be sold.",
    qs: [
      { q: "What is the news report mainly about?", o: ["An insurance company closing","A company relocating its main office","A new coffee shop opening","A hospital being built"], a: 1, e: "第一句說 Kessler 要 move its headquarters，也就是公司搬遷總部。保險公司和咖啡店都是後面提到的背景。" },
      { q: "Why does the speaker say, \"I'd say that's welcome news for the coffee shops on Lake Street\"?", o: ["He plans to open a coffee shop.","Coffee prices have been rising.","Local businesses will likely gain customers.","The company will provide free coffee to staff."], a: 2, e: "前面說會有八百名員工進駐、還會再招人，接著說保險公司離開後咖啡店倒了好幾家，暗示新員工會帶來客人，在地商家會受惠。" },
      { q: "According to the speaker, why is the company making the move?", o: ["To attract younger employees","To lower its rent","To be closer to its research lab","To expand its parking space"], a: 0, e: "執行長說搬遷 will make it easier to attract young workers，就是要吸引年輕員工。研發只是要招募的職位，不是搬家原因。" }
    ]
  },
  {
    kind: "broadcast", speaker: "W",
    text: "Good morning, this is Rosa Kim with your community events update on KFRN. Tickets for the Elmwood Film Festival go on sale this Friday. The festival runs from November third to the ninth and will feature more than forty films from around the world, including twelve by local directors. Screenings will take place at the historic Majestic Theater and at the Elmwood Arts Center. Tickets are twelve dollars each, but students can get a discount with a valid student card. Organizers are also looking for volunteers to check tickets and help guests find their seats. Volunteers will receive a free pass to all screenings. To learn more or to sign up, visit the festival's website.",
    qs: [
      { q: "What is the speaker mainly talking about?", o: ["A film festival","A theater renovation","A student art show","A job fair"], a: 0, e: "第二句就說 Tickets for the Elmwood Film Festival go on sale，主要在介紹電影節。戲院和藝術中心只是放映地點。" },
      { q: "Who can receive a discount?", o: ["Local directors","Theater members","Volunteers","Students"], a: 3, e: "students can get a discount with a valid student card，學生有折扣。志工拿到的是免費通行證，不是折扣。" },
      { q: "What will volunteers receive?", o: ["A festival T-shirt","Free admission to the films","A discount at a restaurant","A meeting with directors"], a: 1, e: "志工 will receive a free pass to all screenings，換句話說就是免費觀看所有電影。" }
    ]
  },
  {
    kind: "broadcast", speaker: "M",
    text: "This is Gregory Nash with a transit update for your evening commute. There are delays on the line that serves the airport because of a signal problem near Westwood Station. Trains are running about twenty minutes behind schedule, and Metro Rail suggests that travelers heading to catch a flight take the express shuttle bus from City Hall instead. In other news, the line between the stadium and Riverside Mall will run extra trains tonight for the championship game. Service will continue until one A.M. so fans can get home after the game. Finally, starting Monday, riders will be able to pay their fares by tapping a credit card at the gate, so there's no need to buy a separate ticket. Stay tuned for the weather after this.",
    graphic: {"kind":"table","title":"Metro Rail Lines","headers":["Line","Route"],"rows":[["Red Line","Airport to City Hall"],["Blue Line","Harbor to University"],["Green Line","Stadium to Riverside Mall"],["Orange Line","Union Station to Eastgate"]]},
    qs: [
      { q: "What is the main purpose of the broadcast?", o: ["To advertise a sports event","To announce a fare increase","To give updates on train service","To explain how to buy a ticket"], a: 2, e: "開頭 a transit update for your evening commute，接著講列車延誤、加班車、付款方式，目的是更新列車服務資訊。冠軍賽和車資都只是其中細節。" },
      { q: "Look at the graphic. Which line is experiencing delays?", o: ["Blue Line","Green Line","Orange Line","Red Line"], a: 3, e: "延誤的是 the line that serves the airport，看表格往機場的是紅線。綠線是今晚加開班次的路線。" },
      { q: "What will change on Monday?", o: ["Trains will run until one A.M.","Passengers can pay with a credit card.","A new station will open.","Shuttle buses will stop running."], a: 1, e: "週一起 pay their fares by tapping a credit card，乘客可以刷信用卡付款。開到凌晨一點是今晚的冠軍賽加班車。" }
    ]
  },
  {
    kind: "news", speaker: "W",
    text: "In local farming news, strawberry season has arrived in Linwood County nearly two weeks earlier than usual. Growers say the unusually warm spring helped the berries ripen ahead of schedule. That's good news for families who enjoy picking their own fruit. Several farms along Route 6 will open their fields to the public this Saturday. Visitors pay by the basket, and farmers recommend arriving early in the morning, when it's cooler and the best berries haven't been picked yet. However, growers are worried about the lack of rain. If dry conditions continue, the season could end sooner than normal, so don't wait too long. The annual Strawberry Festival, usually held in mid-June, has also been moved up to the first week of June.",
    qs: [
      { q: "What is the report mainly about?", o: ["A new farm market","The early start of a harvest season","A shortage of farm workers","A road closure on Route 6"], a: 1, e: "第一句說草莓季 arrived nearly two weeks earlier than usual，主旨是採收季提早開始。Route 6 只是農場的位置。" },
      { q: "What do farmers recommend?", o: ["Coming early in the day","Bringing their own baskets","Buying tickets in advance","Calling before visiting"], a: 0, e: "農民 recommend arriving early in the morning，換句話說就是早上早點來。basket 是計價方式，不是要自己帶籃子。" },
      { q: "What has been changed about the Strawberry Festival?", o: ["Its location","Its ticket price","Its date","Its length"], a: 2, e: "草莓節從六月中 moved up to the first week of June，改的是日期。" }
    ]
  },
  {
    kind: "news", speaker: "M",
    text: "Now for some technology news from right here in Bramford. A local startup called ParkPal has released a smartphone app that lets drivers reserve parking spaces downtown before they leave home. The app shows open spaces in more than twenty private garages and lots, and drivers can pay for their spot in advance. The company's founder, Ines Romero, came up with the idea after spending forty minutes looking for parking before a job interview. Users can also share their own driveways when they're not using them and earn a little extra money. Now, I was a bit doubtful at first. Well, I tried it myself this morning, and I had a space waiting for me in under a minute. The app is free to download, and ParkPal is offering a fifty percent discount on your first booking this month.",
    qs: [
      { q: "What is the news report mainly about?", o: ["A new parking garage","A job interview service","A smartphone discount","A new mobile application"], a: 3, e: "第二句說新創公司 has released a smartphone app，主旨是新的手機應用程式。停車庫、面試、折扣都是後面的細節，是陷阱。" },
      { q: "Why does the speaker say, \"Well, I tried it myself this morning\"?", o: ["To apologize for arriving late","To explain why he missed a meeting","To show that the app works well","To describe a problem with the app"], a: 2, e: "他先說自己一開始有點懷疑，接著說親自試用、不到一分鐘就找到車位，是用親身經驗證明這個 app 好用。" },
      { q: "How can users earn money with the app?", o: ["By renting out their parking spaces","By recommending it to friends","By writing reviews","By working for the company"], a: 0, e: "使用者可以 share their own driveways… and earn a little extra money，就是把自家的停車空間租出去賺錢。" }
    ]
  },
  {
    kind: "announcement", speaker: "W",
    text: "Good afternoon, and thank you all for coming to this press conference. I'm Helen Marsh, director of Pemberton International Airport, and I'm pleased to announce that our new East Terminal will open to passengers on June fifteenth. The terminal has twelve new gates, a larger security area, and a wide selection of shops and restaurants, many of them run by local businesses. Starting on the opening day, all international flights will depart from the East Terminal, while domestic flights will remain in the existing building. We know that construction has caused some inconvenience over the past two years, especially with parking. To thank travelers for their patience, parking in the new East Garage will be free for the first week. I'll now take a few questions from the reporters here.",
    qs: [
      { q: "Who most likely is the speaker?", o: ["An airport official","A travel agent","A pilot","A journalist"], a: 0, e: "她自我介紹 director of Pemberton International Airport，是機場的主管。記者是台下的聽眾，不是說話者。" },
      { q: "What will happen on June fifteenth?", o: ["Construction will begin.","A new terminal will open.","A new airline will start service.","Domestic flights will be moved."], a: 1, e: "六月十五日 our new East Terminal will open，新航廈啟用。要移到新航廈的是國際航班，國內航班不動。" },
      { q: "What is being offered to travelers?", o: ["Discounts at local shops","Faster security checks","Free airport shuttle rides","Free parking for a limited time"], a: 3, e: "新停車場 will be free for the first week，就是限時免費停車。在地商店只是航廈裡的設施，沒有提到折扣。" }
    ]
  },
  {
    kind: "broadcast", speaker: "M",
    text: "This is Tony Reyes on Sports Radio KXRT with what you need to know before tonight's concert at Riverside Stadium. Gates open at six, and organizers expect a sold-out crowd of more than forty thousand. If you're driving, there's one important change. The East Gate is closed tonight for repairs, so the lot next to it will not be available. Organizers suggest parking in the cheapest lot instead, which is just a short walk from the stage entrance. Bags larger than a sheet of paper won't be allowed inside, so please leave backpacks at home. And for those who'd rather not drive at all, extra trains will run from Central Station every ten minutes until midnight.",
    graphic: {"kind":"table","title":"Riverside Stadium Parking","headers":["Lot","Nearest Entrance","Price"],"rows":[["Lot A","North Gate","$20"],["Lot B","East Gate","$15"],["Lot C","South Gate","$15"],["Lot D","West Gate","$10"]]},
    qs: [
      { q: "What is the broadcast mainly about?", o: ["Stadium repairs","A sports game","Information for concertgoers","Train schedule changes"], a: 2, e: "第一句說 what you need to know before tonight's concert，是給演唱會觀眾的資訊。雖然是體育電台，但今晚是演唱會不是球賽；維修和列車只是細節。" },
      { q: "Look at the graphic. Where are listeners encouraged to park?", o: ["Lot D","Lot B","Lot A","Lot C"], a: 0, e: "主辦單位建議停 the cheapest lot，看表格最便宜的是 10 美元的 Lot D。Lot B 在東門旁，今晚不能用。" },
      { q: "What are listeners asked to do?", o: ["Arrive before six","Leave large bags at home","Buy tickets online","Use the stage entrance"], a: 1, e: "please leave backpacks at home，比紙大的包包不能帶進場，就是請大家不要帶大包包。六點是開放入場時間，不是要求。" }
    ]
  },
  {
    kind: "news", speaker: "W",
    text: "In local business news, Hilltop Roasters, a small coffee company based in Garrison, has won first prize at the National Coffee Awards. The company beat more than two hundred competitors with a blend made from beans grown in Colombia and Ethiopia. Until now, Hilltop has sold its coffee only online and at the Garrison farmers market. But owners Sam and Leah Ortega say they'll open their first café next month in a former bookstore on Maple Avenue. The café will have only twenty seats. So, don't expect to find a seat on Saturday morning. The couple also plans to offer coffee tasting classes on weekday evenings for anyone who wants to learn more about how coffee is made.",
    qs: [
      { q: "What is the news report mainly about?", o: ["A new bookstore","A farmers market","A coffee-growing region","An award-winning local business"], a: 3, e: "第一句說在地咖啡公司 has won first prize，主旨是一家得獎的在地企業。書店是咖啡館的舊址，農夫市集是原本的販售地點，都是陷阱。" },
      { q: "Why does the speaker say, \"So, don't expect to find a seat on Saturday morning\"?", o: ["The café will be closed on weekends.","The café is likely to be crowded.","Seats must be reserved in advance.","The café serves only take-out drinks."], a: 1, e: "前一句說只有二十個座位，加上剛得獎很有名，週六早上大概會很擠，所以找不到位子。並沒有說週末不營業或要訂位。" },
      { q: "What does the café plan to offer?", o: ["Free refills","Home delivery","Classes in the evening","Books for sale"], a: 2, e: "他們打算開 coffee tasting classes on weekday evenings，就是晚上的課程。" }
    ]
  },
  {
    kind: "talk", speaker: "M",
    text: "Welcome back to Tech Corner, where every week I test a new gadget so you don't have to. Today I'm reviewing the Lumora Page, the latest e-reader from Brightfield Electronics. First, the good news: the screen is sharp, easy on the eyes, and works well even in direct sunlight. The battery lasted almost five weeks with an hour of reading a day. It's also waterproof, so you can read by the pool without worrying. On the downside, it's heavier than most of its competitors, and the price, at two hundred and forty dollars, is about sixty dollars higher than similar models. So, who should buy it? If you read outdoors a lot, it's worth the extra cost. If you mainly read in bed, a lighter, cheaper model is probably a better choice. Next week, I'll be testing three wireless headphones under one hundred dollars.",
    qs: [
      { q: "What is the purpose of the talk?", o: ["To advertise a store sale","To review a product","To explain how to repair a device","To compare wireless headphones"], a: 1, e: "第二句 Today I'm reviewing the Lumora Page，目的是評測一項產品。無線耳機是下週的內容，是陷阱。" },
      { q: "What disadvantage of the Lumora Page does the speaker mention?", o: ["Its short battery life","Its dim screen","Its weight","Its small memory"], a: 2, e: "On the downside, it's heavier than most of its competitors，缺點是重量。電池和螢幕都是優點。" },
      { q: "According to the speaker, who would benefit most from the Lumora Page?", o: ["People who read in bed","People on a tight budget","People who travel by plane","People who often read outside"], a: 3, e: "他說 If you read outdoors a lot, it's worth the extra cost，常在戶外閱讀的人最適合。在床上看書和預算有限的人，他建議買更輕、更便宜的機型。" }
    ]
  },
  {
    kind: "broadcast", speaker: "W",
    text: "Good evening, I'm Monica Reyes, and here are tonight's top local stories. First, a power outage left about six thousand homes and businesses in downtown Easton without electricity for nearly four hours this afternoon. Eastline Power says a damaged underground cable caused the problem. Power was fully restored by five P.M., but some traffic lights are still not working, so drivers should take extra care at intersections tonight. Several shops closed early, and the Easton Public Library sent visitors home. Eastline Power says customers who lost refrigerated food can apply for a credit on their next bill through the company's website. In other news, the city's new swimming pool will open this weekend, and I'll have details on that after a short break.",
    qs: [
      { q: "What is the first news story about?", o: ["A loss of electricity","A new swimming pool","A library closure","Road construction downtown"], a: 0, e: "First, a power outage…without electricity，第一則新聞是停電。游泳池是最後的另一則新聞，圖書館只是受影響的地方。" },
      { q: "What does the speaker warn drivers about?", o: ["Closed roads","Heavy traffic near the library","Construction delays","Some broken traffic signals"], a: 3, e: "some traffic lights are still not working，所以提醒駕駛在路口小心，也就是部分號誌故障。" },
      { q: "How can some customers receive a credit?", o: ["By calling the library","By visiting a power company office","By applying online","By keeping their receipts"], a: 2, e: "用戶可以 apply for a credit… through the company's website，就是上網申請。不是去電力公司辦公室。" }
    ]
  },
  {
    kind: "news", speaker: "M",
    text: "In community news, the town of Silverton is making changes to its recycling program. Beginning next month, recycling will be collected every week instead of every other week. Residents will also be able to put all recyclable items, including paper, plastic, and glass, into a single blue bin, so there's no more need to sort them. The town will deliver new, larger bins to every household by the end of this month. Old bins can be left at the curb on collection day, and workers will take them away. Town officials say the changes should increase recycling by at least twenty percent. Residents with questions can attend an information session at Town Hall next Wednesday evening.",
    qs: [
      { q: "What is the news report mainly about?", o: ["A new town hall","A street cleaning schedule","A glass factory","Changes to a recycling service"], a: 3, e: "第一句說 Silverton is making changes to its recycling program，主旨是回收服務的變更。Town Hall 只是說明會地點，glass 只是回收物之一。" },
      { q: "What will residents no longer have to do?", o: ["Separate their recyclables","Pay for collection","Buy their own bins","Take items to a center"], a: 0, e: "no more need to sort them，sort 換成 separate，就是不用再分類回收物。" },
      { q: "What will happen next Wednesday?", o: ["New bins will be delivered.","An information session will be held.","Old bins will be collected.","Recycling will begin weekly."], a: 1, e: "下週三晚上有 an information session at Town Hall，就是會舉辦說明會。新桶是月底前送達。" }
    ]
  }
]);
