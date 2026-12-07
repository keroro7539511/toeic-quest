// Part 4 追加練習（第 7 批）：25 段獨白（p4:129–p4:153）
window.PART4.push(...[
  {
    kind: "tour", speaker: "M",
    text: "Good morning, and welcome to Riverbend Paper Company. I'm Tom, and I'm glad your engineering class could visit us as part of your course on manufacturing. Today you'll see how we turn used cardboard and newspapers into new packaging material. We'll follow the order shown on your handout, but there's one change. The first area on the list is being cleaned this morning, so we'll skip it for now and come back to it at the end if there's time. Please stay on the yellow walkway at all times, because forklifts move through the building constantly. Also, the machines are very loud, so I'll hand out earplugs in a moment. At the end of the tour, each of you will receive a sample notebook made entirely from our recycled paper.",
    graphic: {"kind":"list","title":"Riverbend Paper Company: Tour Stops","items":["Stop 1: Sorting Hall","Stop 2: Pulping Area","Stop 3: Drying Room","Stop 4: Cutting Line"]},
    qs: [
      { q: "Who most likely are the listeners?", o: ["Engineering students","Forklift drivers","New factory employees","Packaging customers"], a: 0, e: "開頭就說 your engineering class 和 your course on manufacturing，聽眾是工程系的學生。堆高機、包裝材料都是後面才提到的字，只是陷阱。" },
      { q: "Look at the graphic. Where will the tour begin?", o: ["Sorting Hall","Pulping Area","Drying Room","Cutting Line"], a: 1, e: "清單上的第一個區域正在清潔，所以先跳過，從第二站開始。看圖第二站是 Pulping Area。Sorting Hall 是被跳過、最後才可能回去的地方。" },
      { q: "What will the listeners receive at the end of the tour?", o: ["A product made from recycled material","A pair of earplugs","A copy of a handout","A safety vest"], a: 0, e: "最後會拿到 a sample notebook made entirely from our recycled paper，換句話說就是再生材料做的產品。耳塞是 in a moment 馬上發的，不是結束時。" }
    ]
  },
  {
    kind: "introduction", speaker: "W",
    text: "Good evening, and thank you all for attending the Coastal Architects Association's annual dinner. It's my honor to present this year's Lifetime Achievement Award to Ms. Ruth Okonjo. Over a career of nearly forty years, Ms. Okonjo has designed more than sixty public buildings, including the Harlow City Library, which many of you have visited. What makes her work special is her focus on natural light. Her buildings use far less electricity than others of the same size. Ms. Okonjo has also mentored dozens of young architects, and several of them are in this room tonight. In fact, they helped me put together the short video we're about to watch, which shows some of her best-known projects. After the video, Ms. Okonjo will come up to accept the award and say a few words.",
    qs: [
      { q: "Who is Ms. Okonjo?", o: ["A city librarian","A video producer","An architect being honored","An electrical engineer"], a: 2, e: "Lifetime Achievement Award 頒給她，而且她 designed more than sixty public buildings，是受表揚的建築師。圖書館、影片、用電都是後面出現的字，是陷阱。" },
      { q: "What does the speaker say is special about Ms. Okonjo's buildings?", o: ["They were built very quickly","They are located near the coast","They were inexpensive to build","They use energy efficiently"], a: 3, e: "重視自然光，所以 use far less electricity，換句話說就是節能。Coastal 是協會名稱，不是建築的位置。" },
      { q: "What will the listeners most likely do next?", o: ["Watch a video","Vote for an award winner","Hear from a young architect","Visit a library"], a: 0, e: "說 the short video we're about to watch，接著會看影片，影片後得獎者才上台。年輕建築師只是幫忙做影片，不會上台致詞。" }
    ]
  },
  {
    kind: "talk", speaker: "M",
    text: "Good morning, and welcome to the opening of the Northern Outdoor Gear Expo. I'm Felix Baumann, the president of the organizing committee. This year we have over three hundred exhibitors from twenty countries, showing everything from tents to hiking boots. That's our largest number ever, so we've opened a second exhibition hall across the street. A free shuttle runs between the two halls every ten minutes. I'd also like to remind you that the expo app now includes a map that shows where each exhibitor is located. You can also use it to book meetings with sellers. Finally, our sponsor, Trailmark Coffee, is serving free drinks in the main lobby all morning. Enjoy the expo, and I hope you find some great new products.",
    qs: [
      { q: "Where most likely is the speaker?", o: ["At a coffee shop","At a hiking club meeting","At an industry exhibition","At a sporting goods store"], a: 2, e: "開頭 welcome to the opening of the ... Gear Expo，又有 exhibitors，地點是產業展覽會。咖啡、登山靴都是後面提到的細節，用來誘答。" },
      { q: "Why has a second hall been opened?", o: ["The main hall is being repaired","A shuttle service was canceled","Some events were moved outdoors","A record number of companies are participating"], a: 3, e: "That's our largest number ever（參展商數量創新高），所以加開第二館。largest number ever 換成 a record number。接駁車是加開後的配套，並沒有取消。" },
      { q: "According to the speaker, what can listeners do with the app?", o: ["Order free drinks","Schedule appointments with exhibitors","Buy tickets for the shuttle","Register for next year's event"], a: 1, e: "book meetings with sellers 換句話說就是和參展商約時間。飲料是免費在大廳提供，不用 app 點；接駁車也是免費的。" }
    ]
  },
  {
    kind: "tour", speaker: "W",
    text: "Welcome to the Halvorsen Museum of Modern Art. I'm Dana, and I'll be guiding you through our new exhibition of Scandinavian furniture design. Before we start, please remember that photography is allowed, but flash is not, because bright light can damage the older wood pieces. We'll begin in the gallery next to the gift shop, where you can see chairs from the nineteen fifties. Then we'll move on to the gallery with the lamps and lighting designs. The tour ends in the Lecture Room, where the designer Erik Lund will give a short talk at eleven o'clock. If you'd like to leave your coats or bags, there are free lockers by the main entrance.",
    graphic: {"kind":"table","title":"Second Floor Galleries","headers":["Gallery","Location"],"rows":[["Gallery A","Next to the elevator"],["Gallery B","Next to the gift shop"],["Gallery C","Next to the café"],["Gallery D","Next to the Lecture Room"]]},
    qs: [
      { q: "Who most likely is the speaker?", o: ["A museum tour guide","A furniture designer","A professional photographer","A gift shop clerk"], a: 0, e: "她說 I'll be guiding you through our new exhibition，是美術館的導覽員。家具設計師是最後要演講的 Erik Lund，不是說話者。" },
      { q: "Look at the graphic. Where will the tour begin?", o: ["Gallery A","Gallery B","Gallery C","Gallery D"], a: 1, e: "導覽從 the gallery next to the gift shop 開始，看圖禮品店旁邊的是 Gallery B。Gallery D 在演講廳旁，那是導覽結束的地方。" },
      { q: "Why is flash photography not permitted?", o: ["It disturbs other visitors","It interferes with security cameras","It may damage some exhibits","It is against the designer's wishes"], a: 2, e: "bright light can damage the older wood pieces，強光會損壞展品。其他選項聽起來合理，但說話者沒有提到。" }
    ]
  },
  {
    kind: "meeting", speaker: "W",
    text: "Good morning, and thank you for signing up to volunteer at Saint Clara Hospital. I'm Megan Liu, the volunteer coordinator, and this orientation will cover what you need to know before your first shift. Most of you will be working at the information desks, helping patients and visitors find their way around the building. Some of you will also deliver flowers and mail to patient rooms. Before you can begin, you'll need a volunteer badge. Our security office will take your photos this afternoon, and your badges should be ready by Friday. Please also complete the short online course on patient privacy. It takes about thirty minutes, and you must finish it before your first shift. Now, let's take a quick walk around the main floor so you can see where everything is.",
    qs: [
      { q: "Who most likely are the listeners?", o: ["Security guards","Newly hired nurses","New hospital volunteers","Family members of patients"], a: 2, e: "第一句 thank you for signing up to volunteer at ... Hospital，聽眾是醫院的新志工。保全、病患家屬都是後面提到的字，是陷阱；志工不是受雇的護理師。" },
      { q: "What must the listeners do before their first shift?", o: ["Deliver some mail","Complete an online course","Pass a medical examination","Choose a work schedule"], a: 1, e: "線上隱私課程 you must finish it before your first shift。送信是工作內容之一，不是值班前的條件。" },
      { q: "What will the listeners do next?", o: ["Tour part of the building","Have their photos taken","Watch a training video","Fill out some forms"], a: 0, e: "最後說 let's take a quick walk around the main floor，接下來是參觀主樓層。拍照是 this afternoon，不是馬上。" }
    ]
  },
  {
    kind: "talk", speaker: "M",
    text: "Thank you all for coming this afternoon to celebrate Linda Ferreira's retirement. Linda joined Maple Grove Bank as a part-time teller thirty-two years ago, and she has managed this branch for the last fifteen years. Under her leadership, our branch has been rated first in customer satisfaction in the region six years in a row. But what most of us will remember is how Linda helped every new employee feel welcome. I know she personally trained at least half the people in this room, including me. Linda tells me she plans to spend her retirement traveling and finally learning to play the piano. To help with the first part, we've all chipped in for a gift: two round-trip tickets to Portugal, where her family comes from. Linda, please come up and open your card.",
    qs: [
      { q: "What is the purpose of the speech?", o: ["To welcome a new branch manager","To announce a customer satisfaction award","To introduce a training program","To honor a retiring employee"], a: 3, e: "第一句就說 celebrate Linda Ferreira's retirement，目的是表揚即將退休的同事。顧客滿意度、訓練都是後面提到的細節。" },
      { q: "What does the speaker say about himself?", o: ["He started as a part-time teller","He plans to travel to Portugal","He was trained by Ms. Ferreira","He has managed the branch for fifteen years"], a: 2, e: "she personally trained ... including me，說話者也是 Linda 訓練出來的。兼職櫃員、管理分行十五年、去葡萄牙都是在講 Linda。" },
      { q: "What gift is Ms. Ferreira receiving?", o: ["Piano lessons","Airline tickets","A travel guidebook","A framed photograph"], a: 1, e: "two round-trip tickets to Portugal，就是機票。學鋼琴是她自己的計畫，不是禮物。" }
    ]
  },
  {
    kind: "tour", speaker: "W",
    text: "Good afternoon, and welcome aboard the Port Haven Harbor Bus Tour. I'm Sophie, your guide for the next ninety minutes. We're starting here at the old fish market, which has been turned into a food hall with more than forty restaurants. In about twenty minutes, we'll stop at Lighthouse Point for photos. Now, I see many of you have brought umbrellas. The forecast did say rain, but the clouds are already clearing. After that, we'll drive along the waterfront to the Maritime Museum, where you'll have thirty minutes to look around on your own. Admission is included in your ticket, so just show your wristband at the door. And if you have any questions during the ride, feel free to raise your hand.",
    qs: [
      { q: "Where most likely is the speaker?", o: ["On a tour bus","In a food hall","At a museum entrance","On a ferry"], a: 0, e: "welcome aboard the ... Harbor Bus Tour，又說 during the ride，人在觀光巴士上。美食廣場、博物館是行程中提到的地點；Harbor 容易讓人誤選渡輪。" },
      { q: "Why does the speaker say, \"the clouds are already clearing\"?", o: ["To suggest canceling a stop","To explain a schedule change","To recommend buying umbrellas","To reassure listeners about an outdoor stop"], a: 3, e: "前面提到大家帶了傘、預報說會下雨，接著說雲已經散了，意思是等一下在燈塔岬拍照應該不會淋雨，是要讓聽眾安心。並沒有取消或改行程。" },
      { q: "What does the speaker tell the listeners to do at the museum?", o: ["Buy an admission ticket","Present photo identification","Show their wristbands","Stay with the guide"], a: 2, e: "just show your wristband at the door。門票已含在車票內，不用另外買；而且是 look around on your own，不必跟著導遊。" }
    ]
  },
  {
    kind: "introduction", speaker: "M",
    text: "Good evening, everyone, and welcome to the Thursday cooking class here at Olive and Thyme Kitchen Studio. Tonight is a little different from our usual classes. Instead of me leading the session, we have a special guest, Chef Arturo Bellini. Chef Bellini owns two restaurants in Milan and has written a popular cookbook on fresh pasta. He's in town this week for the International Food Festival, and he kindly agreed to spend the evening with us. He'll show you how to make ravioli by hand, and then you'll try it yourselves at your stations. Aprons and ingredients are already set out for you. Oh, and copies of Chef Bellini's cookbook are available at the front desk. He's happy to sign them after class.",
    qs: [
      { q: "Who is Arturo Bellini?", o: ["The usual class instructor","A visiting chef from abroad","A food festival organizer","A bookstore owner"], a: 1, e: "Instead of me leading the session, we have a special guest, Chef Arturo Bellini，他是來自米蘭的客座主廚。平常上課的是說話者本人；他只是來參加美食節，不是主辦人。" },
      { q: "Why is Chef Bellini in town?", o: ["To take part in a food event","To open a new restaurant","To promote a cooking studio","To visit his family"], a: 0, e: "He's in town this week for the International Food Festival，是來參加美食活動。他的餐廳在米蘭，沒有說要開新店。" },
      { q: "What can the listeners do after the class?", o: ["Take ingredients home","Buy kitchen aprons","Eat at a restaurant in Milan","Get a book autographed"], a: 3, e: "He's happy to sign them after class，下課後可以請他在食譜上簽名。圍裙是上課用的，不是要賣。" }
    ]
  },
  {
    kind: "talk", speaker: "W",
    text: "Good morning, and welcome to this workshop on handling difficult customer conversations. I'm Irene Novak, and I've trained customer service teams at airlines and hotels for over twelve years. Before we begin, I need to tell you about one change to the agenda you received. Our role-play exercise was supposed to happen right after lunch, but the room we booked for it isn't available until later. So we'll switch it with the session that was scheduled for the end of the day. Everything else stays the same. For the role-plays, you'll work in pairs, so take a moment now to introduce yourself to the person sitting next to you. You'll be partners for the rest of the day.",
    graphic: {"kind":"list","title":"Workshop Agenda","items":["9:00 A.M. Opening Remarks","10:30 A.M. Listening Techniques","1:00 P.M. Role-Play Exercise","3:00 P.M. Writing Follow-Up E-mails"]},
    qs: [
      { q: "Who most likely are the listeners?", o: ["Airline pilots","Hotel guests","Customer service employees","Professional trainers"], a: 2, e: "這是 workshop on handling difficult customer conversations，聽眾是要學習應對顧客的客服人員。航空公司、飯店是講者過去訓練的地方；講者才是專業培訓師。" },
      { q: "Look at the graphic. What time will the role-play exercise begin?", o: ["9:00 A.M.","10:30 A.M.","1:00 P.M.","3:00 P.M."], a: 3, e: "角色扮演要和 the session that was scheduled for the end of the day 對調，議程上最後一堂是 3:00 P.M.，所以角色扮演改到 3:00 P.M.。1:00 P.M. 是原本的時間。" },
      { q: "What does the speaker ask the listeners to do now?", o: ["Read over the agenda","Meet the person next to them","Move to another room","Go to lunch"], a: 1, e: "take a moment now to introduce yourself to the person sitting next to you，就是去認識旁邊的人。換教室是下午的事，不是現在。" }
    ]
  },
  {
    kind: "tour", speaker: "M",
    text: "Good morning, and welcome to Ashford Manor. My name is Robert, and I'm a volunteer with the Ashford Historical Society, which has cared for this house since nineteen seventy. The manor was built in eighteen twelve by a wealthy wool merchant, and it's one of the oldest homes in the county. Today we'll see the main hall, the dining room, and the library, which still holds more than two thousand of the family's original books. Unfortunately, the upstairs bedrooms are closed while we repair the roof. The work should be finished by next spring, so if you'd like to see them, consider buying an annual pass at the gift shop. It also gives you free entry to our summer garden concerts. Now, if everyone could put on these shoe covers, we'll head inside to protect the floors.",
    qs: [
      { q: "Who most likely is the speaker?", o: ["A volunteer guide","A wool merchant","A gift shop manager","A roofing contractor"], a: 0, e: "I'm a volunteer with the Ashford Historical Society，又在帶大家參觀，是志工導覽員。羊毛商人是建屋的人；修屋頂、禮品店是後面提到的細節。" },
      { q: "Why are some rooms closed?", o: ["They are being cleaned","A private event is taking place","They contain fragile books","Repair work is being done"], a: 3, e: "the upstairs bedrooms are closed while we repair the roof，因為在整修。書在圖書室，而且圖書室今天有開放。" },
      { q: "What does the speaker ask the listeners to do?", o: ["Buy an annual pass","Leave their bags outside","Put something over their shoes","Walk in a single line"], a: 2, e: "put on these shoe covers，就是在鞋子外面套上東西。年票只是建議（consider buying），不是要求。" }
    ]
  },
  {
    kind: "talk", speaker: "W",
    text: "Welcome to your first day at the Grand Meridian Hotel. I'm Paula Kim from human resources, and I'll be spending the morning with you. As new members of our front desk team, you'll be the first people our guests meet, so we want you to feel fully prepared. This morning, you'll fill out some employment forms and get your uniforms. After lunch, which is in the staff cafeteria on the lower level, you'll each be paired with an experienced receptionist. You'll shadow that person for your first two weeks, watching how they check guests in and handle requests. Don't worry about memorizing everything today. We've given you a handbook that you can take home. Now, does anyone still need to hand in a copy of their identification? If so, please see me at the break.",
    qs: [
      { q: "Who most likely are the listeners?", o: ["Hotel guests","Newly hired front desk staff","Human resources managers","Cafeteria workers"], a: 1, e: "your first day ... As new members of our front desk team，聽眾是新進的櫃台人員。說話者才是人資；房客、員工餐廳都是後面提到的字。" },
      { q: "What will the listeners do during their first two weeks?", o: ["Observe experienced coworkers","Work in the staff cafeteria","Take a written test","Train other employees"], a: 0, e: "shadow that person ... watching how they check guests in，就是觀察資深同事做事。shadow 在職場上是「跟著見習」的意思。" },
      { q: "Why might some listeners speak to the speaker at the break?", o: ["To pick up a uniform","To receive a handbook","To change their lunch time","To submit a copy of an ID"], a: 3, e: "還沒交 a copy of their identification 的人請在休息時間找她，也就是交證件影本。制服和手冊上午就會拿到。" }
    ]
  },
  {
    kind: "talk", speaker: "M",
    text: "Good evening, everyone. Fifty years ago, my grandfather opened a small hardware store on Elm Street with just two employees. Tonight, Harmon Home Supply has twenty-eight stores across three states, and more than nine hundred of you are in this ballroom. I couldn't be prouder. Of course, it hasn't always been easy. When the big chain stores came to town in the nineteen nineties, many people told us we wouldn't last a year. Well, here we are. We survived because our staff knew our customers by name, and that hasn't changed. To thank you, every employee will receive an extra day of paid vacation this year. And now, please enjoy your dinner. The band will start playing right after dessert.",
    qs: [
      { q: "Who most likely is the speaker?", o: ["A hardware supplier","The leader of a band","A relative of the company's founder","A newly hired store manager"], a: 2, e: "my grandfather opened a small hardware store，公司是他祖父創立的，所以他是創辦人的家人。五金、樂團都是談話中出現的字，是陷阱。" },
      { q: "Why does the speaker say, \"Well, here we are\"?", o: ["To announce that some guests have arrived","To stress that the company succeeded despite doubts","To point out the location of the first store","To introduce the band"], a: 1, e: "前一句說很多人認為他們撐不過一年，接著說 here we are，意思是「結果我們還是活下來、走到今天了」，強調公司克服外界懷疑。不是在說某人抵達或地點。" },
      { q: "What will employees receive this year?", o: ["Additional time off","A bonus payment","A store discount","A free dinner voucher"], a: 0, e: "an extra day of paid vacation 換句話說就是多一天休假。paid 容易讓人誤選獎金，但其實是「有薪」假。" }
    ]
  },
  {
    kind: "tour", speaker: "W",
    text: "Hi, everyone, and welcome to Copperleaf Coffee Roasters. I'm Jenna, and I'm the head roaster here. Before we start, I just want to check that everyone here is with the café owners' group from the Riverside Business Association. Great. Since many of you are thinking about serving our beans in your shops, I'll focus on how we choose and roast them. First, we'll stop by our storage room, where green, unroasted beans from six countries are kept. Then you'll watch our main roaster in action. It handles about fifty kilograms per batch. At the end, we'll do a tasting in our training lab, and I'll explain our wholesale pricing. Please note that hairnets are required inside the roasting area. You'll find them in the box by the door.",
    qs: [
      { q: "Who most likely are the listeners?", o: ["Coffee farmers","Newly hired roasters","Laboratory technicians","Café owners"], a: 3, e: "她確認大家是 the café owners' group，而且考慮在自己店裡用這裡的豆子，聽眾是咖啡店老闆。烘豆師是說話者本人；lab 是試喝的地點。" },
      { q: "What will happen at the end of the tour?", o: ["Listeners will roast their own beans","A new machine will be demonstrated","Prices for bulk orders will be explained","Bags of coffee will be handed out"], a: 2, e: "最後會試喝並 explain our wholesale pricing，wholesale（批發）就是 bulk orders 大量訂購的價格。看烘豆機運作是中段的行程。" },
      { q: "What must the listeners do in the roasting area?", o: ["Stay behind a line","Wear a head covering","Turn off their phones","Wear gloves"], a: 1, e: "hairnets are required inside the roasting area，髮網就是一種頭部覆蓋物。手套也是常見防護用品，但沒有提到。" }
    ]
  },
  {
    kind: "introduction", speaker: "W",
    text: "Good afternoon, and welcome back from lunch. Our next session is a panel discussion on using artificial intelligence in small businesses. Leading the discussion today is Mr. Samuel Achebe. Mr. Achebe is a technology reporter for Business Weekly Online, and for the past five years he has written a popular column that answers readers' questions about new software. He has interviewed hundreds of business owners, so he knows the kinds of questions you're likely to have. Speaking of questions, we'd like to collect yours in advance this time. If you scan the code on the screen behind me, you can submit them from your phone. Mr. Achebe will choose several to ask the panel. Now, please welcome Mr. Achebe.",
    qs: [
      { q: "Who is Mr. Achebe?", o: ["A journalist","A software developer","A small business owner","A conference organizer"], a: 0, e: "a technology reporter for Business Weekly Online，記者就是 journalist。軟體、企業主都是他寫作或採訪的對象，是陷阱。" },
      { q: "According to the speaker, why is Mr. Achebe suited to lead the session?", o: ["He designed some popular software","He owns several small businesses","He has attended the conference before","He has spoken with many business owners"], a: 3, e: "He has interviewed hundreds of business owners, so he knows the kinds of questions you're likely to have，因為他訪談過很多企業主。" },
      { q: "What are the listeners asked to do?", o: ["Turn off their mobile devices","Return to their seats after lunch","Submit questions using their phones","Sign up for a newsletter"], a: 2, e: "scan the code ... submit them from your phone，用手機送出問題。午餐回來是開場的寒暄，不是要求。" }
    ]
  },
  {
    kind: "tour", speaker: "M",
    text: "Welcome to the Royal Crescent Theater, everyone. I'm Owen, and for the next hour I'll be taking you behind the scenes of one of the oldest working theaters in the country. This building opened in eighteen ninety-five, and it still hosts more than two hundred performances a year. We'll start on the main stage, then go down to the costume workshop, where our team makes nearly every costume by hand. By the way, the stairs to the workshop are quite narrow and steep. There is an elevator next to the box office. Afterwards, we'll visit the dressing rooms. Since tonight's actors arrive at five, we need to be out by four thirty. Oh, and don't forget, tour guests get twenty percent off tickets for any show this season.",
    qs: [
      { q: "Where most likely is the speaker?", o: ["In a clothing factory","In a performance venue","In a history museum","In a ticket agency"], a: 1, e: "welcome to the Royal Crescent Theater，並帶大家看幕後，地點是表演場地。服裝工作室、售票處都是劇院裡的一部分，是誘答字。" },
      { q: "Why does the speaker say, \"There is an elevator next to the box office\"?", o: ["To offer an alternative to the stairs","To explain where tickets are sold","To announce a recent renovation","To ask listeners to wait in the lobby"], a: 0, e: "前一句說樓梯又窄又陡，接著提電梯，是提供不想走樓梯的人另一個選擇。box office 只是說明電梯的位置，重點不在買票。" },
      { q: "What benefit do tour participants receive?", o: ["A free costume rental","Entry to tonight's performance","A chance to meet the actors","A discount on show tickets"], a: 3, e: "tour guests get twenty percent off tickets，就是票價折扣。演員五點才到，導覽要在四點半前結束，所以見不到演員。" }
    ]
  },
  {
    kind: "meeting", speaker: "W",
    text: "Good morning, and congratulations on joining the Freshway Grocery family. Today is the first of three orientation days for new store associates. Each of you will be working at one of our new locations, which open next month. As you can see on the schedule, today we'll cover safety in the morning and our checkout system in the afternoon. However, there's one change. The food-handling course needs a certified instructor, and she can only come on the last day. So that course and the store tour will trade places. I'll send everyone an updated schedule by e-mail tonight. Also, please remember to wear comfortable shoes tomorrow, because you'll be on your feet most of the day.",
    graphic: {"kind":"table","title":"New Associate Orientation","headers":["Day","Morning","Afternoon"],"rows":[["Monday","Safety Training","Checkout System"],["Tuesday","Food Handling","Customer Service"],["Wednesday","Store Tour","Product Ordering"]]},
    qs: [
      { q: "Who most likely are the listeners?", o: ["Food safety instructors","Store managers","New supermarket employees","Shoppers at a new store"], a: 2, e: "joining the Freshway Grocery family、orientation days for new store associates，聽眾是超市的新進員工。有證照的講師是另外請來的人。" },
      { q: "Look at the graphic. What will the listeners do on Tuesday morning?", o: ["Safety Training","Food Handling","Store Tour","Product Ordering"], a: 2, e: "食品處理課要改到最後一天，和參觀門市對調，所以星期二上午變成 Store Tour。這也呼應明天要穿舒適的鞋子。Food Handling 是原本的安排。" },
      { q: "What does the speaker say she will do tonight?", o: ["Call the instructor","Send a revised schedule","Visit a new location","Print some name tags"], a: 1, e: "I'll send everyone an updated schedule by e-mail tonight，updated 換成 revised。" }
    ]
  },
  {
    kind: "announcement", speaker: "M",
    text: "Good morning, and welcome to the tenth annual Cedar Falls Book Festival. On behalf of the organizing committee, I'd like to thank our main sponsor, Lantern Publishing, and the more than eighty authors who are joining us this weekend. A few quick notes before the readings begin. First, the children's tent has moved from the park entrance to the area next to the fountain, because it needed more shade. Second, author signings will take place in the town library, not in the tents. Each author will sign books for one hour after his or her reading. And finally, our used book sale raises money for local school libraries, so please stop by. Every book there costs just two dollars.",
    qs: [
      { q: "What event is taking place?", o: ["A literary festival","A library opening","A publishing conference","A school fundraiser"], a: 0, e: "welcome to the tenth annual ... Book Festival，有作家朗讀和簽書，是文學節慶。圖書館、出版社、學校都是後面出現的字。" },
      { q: "Why was the children's tent moved?", o: ["To be closer to the park entrance","To make room for a sponsor","Because of construction near the fountain","To provide better protection from the sun"], a: 3, e: "because it needed more shade，需要更多遮蔭，就是避開陽光。帳篷是「從」入口移走，不是移近入口。" },
      { q: "What does the speaker say about the used book sale?", o: ["It is held in the town library","It ends at noon","Its proceeds will support schools","It is organized by Lantern Publishing"], a: 2, e: "raises money for local school libraries，收益會捐給學校。在圖書館舉行的是簽書會；Lantern 是贊助商。" }
    ]
  },
  {
    kind: "introduction", speaker: "W",
    text: "Good evening, members of the Elmwood Gardening Club. Before our guest speaker begins, I have a quick reminder. Membership fees for next year are due by the end of this month, and you can pay at the table by the door. Now, I'm delighted to introduce tonight's speaker, Ms. Nadia Brooks. Ms. Brooks has kept bees for over twenty years and runs Golden Hill Honey Farm just outside of town. Many of you have told me your vegetable gardens produced less this summer, and Ms. Brooks believes the reason may be a lack of bees. She'll explain which flowers you can plant to attract them. She has also brought jars of her honey, which are available for purchase after the talk. Please give her a warm welcome.",
    qs: [
      { q: "Who most likely are the listeners?", o: ["Employees of a honey farm","Members of a gardening club","Vegetable sellers","Flower shop owners"], a: 1, e: "第一句 Good evening, members of the Elmwood Gardening Club，聽眾是園藝社社員。蜂蜜農場是講者經營的，不是聽眾。" },
      { q: "What will Ms. Brooks talk about?", o: ["How to bring more bees to gardens","How to make honey at home","How to pay membership fees","How to grow vegetables indoors"], a: 0, e: "She'll explain which flowers you can plant to attract them，them 指蜜蜂，主題是如何吸引蜜蜂到花園。會費是主持人的提醒。" },
      { q: "What can the listeners do after the talk?", o: ["Tour a farm","Receive free flower seeds","Sign up for a beekeeping class","Purchase a product from the speaker"], a: 3, e: "jars of her honey ... available for purchase after the talk，可以買講者的蜂蜜。農場在鎮外，沒有說要去參觀。" }
    ]
  },
  {
    kind: "tour", speaker: "M",
    text: "Good morning, everyone, and welcome to the printing plant of the Daily Meridian newspaper. I'm Victor, the plant supervisor. I understand you all joined the paper as reporters this month, so you've probably written a few articles already, but most of you have never seen how they end up on paper. Our presses run every night from midnight until four A.M., printing about one hundred and twenty thousand copies. Since it's daytime, the presses are stopped now, but our technicians are doing maintenance, so you'll still see them up close. After that, we'll visit the room where giant rolls of paper are stored. Each roll weighs about a ton. Just a reminder: please don't touch any equipment, even if it isn't running.",
    qs: [
      { q: "Who most likely are the listeners?", o: ["College students","Printing technicians","Recently hired journalists","Paper suppliers"], a: 2, e: "you all joined the paper as reporters this month，聽眾是新進記者。the paper 在這裡指報社；技術人員是廠裡正在做保養的人。" },
      { q: "Why are the presses not running now?", o: ["They are broken","They operate only at night","They are being replaced","Paper has not been delivered"], a: 1, e: "印刷機 run every night from midnight，現在是白天所以停著。正在做的是例行保養（maintenance），不是壞掉或更換。" },
      { q: "What does the speaker ask the listeners to do?", o: ["Keep their hands off the machines","Wear ear protection","Write an article about the tour","Stay away from the paper rolls"], a: 0, e: "please don't touch any equipment，換句話說就是不要用手碰機器。紙捲很重只是介紹，並沒有要求遠離。" }
    ]
  },
  {
    kind: "talk", speaker: "W",
    text: "Welcome back, everyone. Before the break, we talked about how to organize a presentation. Now let's focus on delivery, especially how to handle nerves. Many of you wrote on your registration forms that you get nervous speaking in front of large groups. Well, I've given more than five hundred talks, and my hands still shake a little before every one. The trick is not to get rid of the nerves, but to use that energy. One simple technique is to breathe slowly for one minute before you start. Another is to practice your opening lines until you know them by heart, because the first thirty seconds are the hardest. In a moment, I'll ask each of you to give a two-minute talk to your small group. Your group members will then give you feedback using the checklist in your folder.",
    qs: [
      { q: "Who most likely are the listeners?", o: ["Professional speech writers","Event organizers","Job interviewers","People who want to improve their public speaking"], a: 3, e: "內容是如何組織簡報、如何應對上台緊張，聽眾自己也說在人前說話會緊張，是想加強演說能力的學員。" },
      { q: "Why does the speaker say, \"my hands still shake a little before every one\"?", o: ["To apologize for her performance","To explain why she will sit down","To show that feeling nervous is normal","To suggest that she needs a break"], a: 2, e: "學員說自己會緊張，講者回應說她講了五百多場還是會手抖，意思是緊張很正常，連專家也會，接著才教如何運用這股能量。" },
      { q: "What will the listeners do next?", o: ["Fill out a registration form","Give a short speech","Take a break","Write a checklist"], a: 1, e: "I'll ask each of you to give a two-minute talk，接下來要做兩分鐘的短講。報名表是之前填的；檢核表是組員給回饋用的，不用自己寫。" }
    ]
  },
  {
    kind: "tour", speaker: "W",
    text: "Hello, and welcome to the behind-the-scenes tour at Bluewater Aquarium. I'm Kira, one of the marine biologists on staff. Thanks for becoming members of the aquarium this year. This tour is one of the benefits of your membership, and it's something regular visitors don't get to see. We'll start in the food preparation kitchen, where our team prepares about two hundred kilograms of fish every day for our animals. Then we'll walk along the top of the shark tank. The walkway is safe, but please keep phones and other small items in your pockets, because anything that falls in is very hard to get back. Finally, you'll meet Coral, our twenty-year-old sea turtle, during her feeding time.",
    qs: [
      { q: "Who most likely are the listeners?", o: ["Aquarium members","Marine biology students","Kitchen staff","First-time visitors"], a: 0, e: "Thanks for becoming members，這個導覽是 benefits of your membership，聽眾是水族館會員。海洋生物學家是說話者；一般遊客反而看不到這個導覽。" },
      { q: "Why does the speaker ask the listeners to keep their phones in their pockets?", o: ["Photos are not allowed","Phones may disturb the animals","The walkway is crowded","Items could fall into the water"], a: 3, e: "anything that falls in is very hard to get back，東西可能掉進水槽裡。沒有說禁止拍照。" },
      { q: "What will the listeners do at the end of the tour?", o: ["Feed the sharks","Prepare fish for the animals","Watch an animal being fed","Visit the gift shop"], a: 2, e: "最後在 feeding time 見到海龜，也就是看動物被餵食。準備魚是工作人員在廚房做的事，聽眾只是參觀。" }
    ]
  },
  {
    kind: "announcement", speaker: "W",
    text: "Hi, everyone, and thank you for volunteering at this year's Silver Screen Film Festival. I'm Hannah Weiss, the volunteer manager. You've all received an assignment sheet showing which station you'll be working at. If your station is in the lobby, please stay after this meeting. The lobby is being painted this week, so I need to show you a temporary location. Volunteers at the other stations can go directly to their posts. One more thing. The festival is especially busy this year because two of our films won international awards last month. So expect long lines, and please be patient with guests. Your festival T-shirts are in the boxes behind me. Wear them during every shift so guests can easily find you.",
    graphic: {"kind":"table","title":"Volunteer Stations","headers":["Station","Location"],"rows":[["Ticket Booth","Main Entrance"],["Information Desk","Lobby"],["Seating Assistance","Theater 1"],["Snack Counter","Courtyard"]]},
    qs: [
      { q: "Who most likely are the listeners?", o: ["Film directors","Festival volunteers","Moviegoers","Award judges"], a: 1, e: "第一句 thank you for volunteering at this year's ... Film Festival，聽眾是影展志工。導演、得獎、來賓都是後面提到的字，是陷阱。" },
      { q: "Look at the graphic. Which volunteers should stay after the meeting?", o: ["Ticket Booth","Information Desk","Seating Assistance","Snack Counter"], a: 1, e: "崗位在 lobby 的人要留下，看圖位於 Lobby 的是 Information Desk。售票亭在正門，小吃櫃台在中庭。" },
      { q: "Why does the speaker expect the festival to be busy?", o: ["Some of its films have received awards","Ticket prices have been lowered","More theaters have been added","A famous actor will attend"], a: 0, e: "because two of our films won international awards，因為有影片得獎。won awards 換成 received awards。" }
    ]
  },
  {
    kind: "introduction", speaker: "M",
    text: "Good evening, and welcome to the Lakeshore Business Awards. Our next award, for Young Entrepreneur of the Year, goes to Ms. Mei Tanaka, founder of Pedal Fresh. Three years ago, Ms. Tanaka started delivering groceries by bicycle from her apartment, with one bike and a borrowed cart. Today Pedal Fresh has forty riders and serves more than five thousand households across the city, without using a single delivery truck. When I asked her what made the company grow so fast, she told me that she simply answered every customer e-mail herself. Five thousand households. That's a lot of e-mail. Ms. Tanaka has said she'll use part of the prize money to open a second warehouse on the east side. Please join me in congratulating her.",
    qs: [
      { q: "Who is Ms. Tanaka?", o: ["A bicycle manufacturer","A grocery store manager","A judge for the awards","The founder of a delivery business"], a: 3, e: "founder of Pedal Fresh，而 Pedal Fresh 用腳踏車外送雜貨，她是外送公司的創辦人。腳踏車、雜貨都是誘答字。" },
      { q: "Why does the speaker say, \"That's a lot of e-mail\"?", o: ["To complain about slow replies","To suggest that she hire an assistant","To express admiration for the winner's effort","To explain why the ceremony is running late"], a: 2, e: "她親自回覆每封顧客郵件，而顧客有五千戶，講者感嘆「那是很多郵件」，是在稱讚她的用心和努力，不是抱怨或建議。" },
      { q: "How will Ms. Tanaka use some of the prize money?", o: ["To buy delivery trucks","To open another storage facility","To hire more riders","To build a customer service team"], a: 1, e: "open a second warehouse，warehouse 換成 storage facility。她強調完全不用貨車，所以買貨車是反向陷阱。" }
    ]
  },
  {
    kind: "talk", speaker: "W",
    text: "Good morning, and thank you all for joining us for the opening of the Brookside Community Center. As mayor, I've attended many ceremonies, but this one is special, because this building was planned by the residents themselves. Two years ago, more than six hundred of you filled out our survey, and you told us you wanted a place for children to play sports in the winter and a space for seniors to take classes. That's exactly what we've built: an indoor gymnasium, four classrooms, and a small kitchen for cooking lessons. Registration for spring programs opens today on the city's Web site. And for this weekend only, everyone can try any class for free. Now, let's cut the ribbon.",
    qs: [
      { q: "Who most likely is the speaker?", o: ["A city official","A sports coach","A cooking instructor","A construction manager"], a: 0, e: "As mayor，她是市長，也就是市府官員。運動、烹飪課、建築都是後面提到的內容。" },
      { q: "According to the speaker, how was the building's design decided?", o: ["An architect won a design competition","Seniors voted at a public meeting","Local businesses made suggestions","Residents gave their opinions in a survey"], a: 3, e: "more than six hundred of you filled out our survey，居民透過問卷表達需求，所以說 planned by the residents themselves。" },
      { q: "What is being offered this weekend?", o: ["Discounted memberships","Guided tours of the building","Free trial classes","Free sports equipment"], a: 2, e: "for this weekend only, everyone can try any class for free，就是免費體驗課程。" }
    ]
  },
  {
    kind: "tour", speaker: "M",
    text: "Good afternoon, and welcome to the Veltro Motors assembly plant. I'm Daniel, and I'll be leading today's tour for our dealership partners. Since you all sell our cars, we thought you'd like to see how they're made. We'll be riding through the plant in this open tram, so please stay seated and keep your arms inside at all times. Our route is shown on the map in your welcome packet. Normally, we'd go from stop one to stop four. But a group of engineers is working in the first area this afternoon, so we'll do the route in reverse order. At the end, you'll get to test-drive our new electric model on the track behind the plant.",
    graphic: {"kind":"list","title":"Veltro Motors Plant Tour Route","items":["Stop 1: Welding","Stop 2: Painting","Stop 3: Engine Installation","Stop 4: Final Inspection"]},
    qs: [
      { q: "Who most likely are the listeners?", o: ["Factory engineers","Car dealers","Robot technicians","Driving instructors"], a: 1, e: "tour for our dealership partners、you all sell our cars，聽眾是汽車經銷商。工程師是今天在第一區工作的人，不是聽眾。" },
      { q: "Look at the graphic. What will the listeners see first?", o: ["Welding","Painting","Engine Installation","Final Inspection"], a: 3, e: "路線要 in reverse order 倒過來走，所以從第四站開始，看圖第四站是 Final Inspection。Welding 是第一站，有工程師在工作，會最後才到。" },
      { q: "What will the listeners do at the end of the tour?", o: ["Drive a vehicle","Receive a welcome packet","Meet with engineers","Paint a car part"], a: 0, e: "you'll get to test-drive our new electric model，就是開車試駕。歡迎資料袋已經在手上了。" }
    ]
  }
]);
