// Part 4 追加練習（第 5 批）：25 段獨白（p4:79–p4:103）
window.PART4.push(...[
  {
    kind: "voicemail", speaker: "W",
    text: "Hello, this message is for Chef Moreau at Bistro Lavande. This is Tanya from Coastline Seafood Supply, calling about tomorrow's delivery. Unfortunately, our boats couldn't go out this week because of the storm, so we won't have the twenty kilograms of fresh salmon you ordered. I know salmon is on your weekend menu, so I wanted to let you know as early as possible. We do have plenty of fresh trout, which is similar in flavor and cooks the same way. If you'd like, I can send the trout at a fifteen percent discount to make up for the inconvenience. Our driver leaves the warehouse at six A.M., so I'll need your decision by nine o'clock tonight. Please call me back at extension two one four.",
    qs: [
      { q: "What is the purpose of the message?", o: ["To report a problem with an order","To advertise a new menu item","To confirm a delivery driver's schedule","To ask about a weekend reservation"], a: 0, e: "開頭說打來是關於明天的送貨，接著說訂的鮭魚無法供應，目的是通知訂單出了問題。週末菜單、司機出發時間都只是後面提到的細節。" },
      { q: "What does the speaker offer to do?", o: ["Deliver the order a day early","Provide a substitute product at a lower price","Refund the full cost of the salmon","Send a chef to the restaurant"], a: 1, e: "她說可以用八五折（fifteen percent discount）送鱒魚，也就是以較低價格提供替代品。沒有提到退款。" },
      { q: "What does the speaker ask the listener to do by tonight?", o: ["Visit the warehouse","Update the menu","Make a decision","Pay a deposit"], a: 2, e: "I'll need your decision by nine o'clock tonight，要對方今晚前做決定。warehouse 是司機出發的地點，是提到但不是答案的陷阱。" }
    ]
  },
  {
    kind: "instructions", speaker: "W",
    text: "Thank you for calling Clearwater City Utilities, provider of water and garbage collection services for residents of Clearwater. Please listen carefully, as our menu options have recently changed. To report a water leak or other emergency, press one, and a technician will be sent to your address as soon as possible. To ask a question about your monthly bill, press two. If you're calling about the new recycling bins, please note that delivery has been delayed until the end of the month because of high demand. There's no need to call to request one, since every household will receive a bin automatically. To set up automatic payments, visit our Web site and click on My Account. For all other questions, please stay on the line and the next available representative will assist you.",
    qs: [
      { q: "What kind of organization is the recorded message for?", o: ["A plumbing company","A public utility provider","A recycling equipment manufacturer","A bank"], a: 1, e: "開頭就說 Clearwater City Utilities, provider of water and garbage collection services，是提供水和垃圾清運的公用事業單位。漏水、回收桶、帳單都是後面的選單內容，不代表是水電行或銀行。" },
      { q: "According to the message, why has a delivery been delayed?", o: ["Some bins were damaged.","The roads are under repair.","Demand has been high.","Workers are on vacation."], a: 2, e: "delayed ... because of high demand，回收桶配送延後是因為需求量大，選項把原文換句話說成 Demand has been high。" },
      { q: "What does the speaker say listeners can do on the Web site?", o: ["Arrange automatic payments","Report an emergency","Request a recycling bin","Speak to a representative"], a: 0, e: "To set up automatic payments, visit our Web site，網站可以設定自動扣款。通報緊急狀況要按一，回收桶則不需申請。" }
    ]
  },
  {
    kind: "advertisement", speaker: "M",
    text: "Are you tired of working from your kitchen table, or paying too much for a private office? Hubwell Workspaces offers bright, quiet desks and meeting rooms in three convenient downtown locations. Every membership includes high-speed Internet, free coffee, and access to our printing center. And this month, we're celebrating the opening of our newest location on Harbor Street. Anyone who signs up for our most popular plan, the one that includes a dedicated desk, will get the first month at half price. Not sure if shared working is right for you? Come by any weekday for a free one-day trial pass. Just bring a photo ID and ask for a tour at the front desk.",
    graphic: {"kind":"table","title":"Hubwell Workspaces: Membership Plans","headers":["Plan","Includes","Monthly Fee"],"rows":[["Starter","Any open desk, 5 days a month","$90"],["Explorer","Any open desk, every day","$180"],["Resident","Your own reserved desk, every day","$290"],["Executive","Private office for up to 3 people","$650"]]},
    qs: [
      { q: "What is being advertised?", o: ["An office furniture store","A shared workspace","A printing service","A coffee shop"], a: 1, e: "開頭提到在家餐桌工作、私人辦公室太貴，接著介紹 Hubwell Workspaces 提供座位與會議室，是共享辦公空間。咖啡、列印都只是會員附帶的服務。" },
      { q: "Look at the graphic. Which plan is being offered at a discount?", o: ["Starter","Explorer","Resident","Executive"], a: 2, e: "半價優惠的是包含 dedicated desk（專屬座位）的方案，對照表格，Your own reserved desk 是 Resident 方案。Executive 是私人辦公室，不是專屬座位。" },
      { q: "What are listeners invited to do?", o: ["Try the space for free","Sign up on a Web site","Attend an opening party","Call for a price list"], a: 0, e: "Come by any weekday for a free one-day trial pass，邀請聽眾免費試用一天。雖然提到新據點開幕，但沒有說有開幕派對。" }
    ]
  },
  {
    kind: "announcement", speaker: "W",
    text: "Attention, passengers arriving on Northstar Airways flight two seventeen from Denver. We apologize, but your baggage will not be delivered to carousel four as shown on the arrival screens. Because of a mechanical problem with that belt, all bags from your flight will be sent to the same carousel as the flight from Chicago. We expect the first bags to arrive in about fifteen minutes. Passengers who checked oversized items, such as golf clubs or skis, should go to the special baggage counter near the north exit instead. And if your bag doesn't arrive, please speak with an agent at our service desk before you leave the airport. We can arrange to have it delivered to your home or hotel free of charge.",
    graphic: {"kind":"table","title":"Baggage Claim: Arrivals","headers":["Flight","From","Carousel"],"rows":[["NA 217","Denver","4"],["NA 340","Chicago","6"],["SK 88","Toronto","7"],["NA 512","Boston","2"]]},
    qs: [
      { q: "Where is the announcement being made?", o: ["At a train station","At a hotel front desk","At a sporting goods store","At an airport baggage claim area"], a: 3, e: "開頭對從丹佛抵達的班機旅客說行李不會送到四號轉盤，地點是機場行李提領區。hotel、golf clubs 都是後面出現的字，是陷阱。" },
      { q: "Look at the graphic. Where should the listeners pick up their bags?", o: ["Carousel 2","Carousel 4","Carousel 6","Carousel 7"], a: 2, e: "行李會送到 the same carousel as the flight from Chicago，查表芝加哥班機是六號轉盤。四號是螢幕原本顯示但故障的轉盤，是陷阱。" },
      { q: "What can an agent at the service desk do?", o: ["Arrange a delivery of luggage","Provide meal vouchers","Rebook a connecting flight","Store oversized items"], a: 0, e: "最後說可以免費把行李送到家或飯店（have it delivered to your home or hotel），換句話說就是安排行李配送。" }
    ]
  },
  {
    kind: "voicemail", speaker: "M",
    text: "Hi, Monica, it's Raj. I'm calling about the trade show in Frankfurt next week. As you know, I was supposed to staff our booth on Tuesday and Wednesday, but the client meeting in Seoul has been moved, and I'll have to fly there on Monday night. So I'm hoping you can take my place. Don't worry about the product demonstrations. Lucas will be there both days, and he's given that demo a hundred times. Mostly, you'd just need to greet visitors and collect contact information from anyone interested in our new scanners. I've already booked a hotel room near the exhibition hall, and I can change the name on the reservation to yours. Could you let me know by Thursday? I need to tell the organizers who'll be wearing our second badge.",
    qs: [
      { q: "Why is the speaker calling?", o: ["To invite the listener to a client meeting","To recommend a hotel in Seoul","To ask the listener to replace him at an event","To report a problem with a product demonstration"], a: 2, e: "他說首爾的會議改期、自己無法顧攤位，所以 I'm hoping you can take my place，目的是請對方代替他去商展。首爾、飯店、示範都是後面的細節陷阱。" },
      { q: "Why does the speaker say, \"Lucas will be there both days, and he's given that demo a hundred times\"?", o: ["To complain that a colleague is too busy","To reassure the listener that she will not need to show the products","To suggest that the demonstration should be changed","To explain why a hotel room is no longer needed"], a: 1, e: "前一句說 Don't worry about the product demonstrations，接著說 Lucas 很有經驗，意思是示範由 Lucas 負責，對方不用擔心要介紹產品。" },
      { q: "What does the speaker offer to do?", o: ["Pay for the listener's flight","Print a new badge","Send a list of visitors","Change the name on a hotel booking"], a: 3, e: "I can change the name on the reservation to yours，他願意把訂房改成對方的名字。badge 是最後提到要告知主辦單位的事，不是他要做的。" }
    ]
  },
  {
    kind: "advertisement", speaker: "W",
    text: "Is it time for new glasses? At ClearView Optical, we make it easy. Our certified eye doctors offer full eye exams six days a week, and most appointments can be booked on the same day. Then choose from over a thousand frames by top designers, all displayed in our newly expanded showroom. Most glasses are ready in just one hour, so you can wear them home after you finish your shopping. And this month only, when you buy a complete pair of prescription glasses, you'll receive a second pair of sunglasses for free. ClearView Optical is located on the second floor of the Riverside Shopping Center, next to the food court. Visit us today, and see the difference.",
    qs: [
      { q: "What type of business is being advertised?", o: ["An eyewear store","A shopping mall","A fashion design school","A restaurant"], a: 0, e: "開頭問 Is it time for new glasses? 接著介紹 ClearView Optical，是眼鏡行。購物中心、美食街是說明店的位置，不是廣告對象。" },
      { q: "What is mentioned about most glasses?", o: ["They are made by local designers.","They come with a lifetime warranty.","They are on sale this week.","They can be prepared quickly."], a: 3, e: "Most glasses are ready in just one hour，換句話說就是可以很快做好。designers 是說鏡框的設計師，不是本地設計師製作。" },
      { q: "What will customers receive this month with a purchase?", o: ["A free eye exam","An extra pair of sunglasses","A discount coupon for the food court","A free cleaning kit"], a: 1, e: "本月買一副處方眼鏡 receive a second pair of sunglasses for free，會多得到一副太陽眼鏡。視力檢查並沒有說免費。" }
    ]
  },
  {
    kind: "announcement", speaker: "M",
    text: "Good afternoon, shoppers, and welcome to Grandview Mall. We'd like to inform all visitors who drove here today that the parking garage will be partly closed starting at six P.M. this evening. Our maintenance team will be repainting the lines on one of the levels. The work will take place on the level with direct access to the cinema, so moviegoers are encouraged to park on a different floor tonight. Any vehicles left on that level after six will be moved to the outdoor lot at the owner's expense. Also, as a reminder, parking is free for the first three hours with a validated ticket. Simply show your ticket at any store's checkout counter when you make a purchase. Thank you for your understanding, and enjoy your visit.",
    graphic: {"kind":"list","title":"Grandview Mall Parking Garage","items":["Level 1: Supermarket entrance","Level 2: Food court entrance","Level 3: Cinema entrance","Level 4: Roof parking, no store entrance"]},
    qs: [
      { q: "Who is the announcement mainly for?", o: ["Drivers visiting the mall","Store employees","Maintenance workers","Movie theater staff"], a: 0, e: "開頭說要通知 all visitors who drove here today，對象是開車來購物中心的人。維修團隊、電影院是後面提到的字，是陷阱。" },
      { q: "Look at the graphic. Which level will be closed this evening?", o: ["Level 1","Level 2","Level 3","Level 4"], a: 2, e: "施工在 the level with direct access to the cinema，對照圖表，有電影院入口的是第三層。" },
      { q: "How can listeners get free parking?", o: ["By arriving before six P.M.","By showing a ticket when buying something","By parking in the outdoor lot","By watching a movie"], a: 1, e: "消費時在結帳櫃台出示停車券（show your ticket at any store's checkout counter when you make a purchase），就能免費停三小時。六點是封閉時間，不是免費條件。" }
    ]
  },
  {
    kind: "voicemail", speaker: "W",
    text: "Hello, this is a message for Mr. Bernard Klein. My name is Alicia, and I'm calling from the front desk of the Wexford Grand Hotel, where you stayed last weekend. While cleaning your room after you checked out, one of our housekeepers found a black leather laptop bag under the desk. It has a few business cards inside with your name on them, so we believe it belongs to you. We're keeping it in a locked storage room for now. If you'd like, we can ship it to your home address by express mail. The shipping cost would be added to the credit card you used for your stay. Or, if you're in the area, you're welcome to pick it up in person at any time. Just please call us back to let us know which option you prefer.",
    qs: [
      { q: "Who most likely is the speaker?", o: ["A housekeeper","A delivery driver","A store clerk","A hotel receptionist"], a: 3, e: "她說 I'm calling from the front desk of the Wexford Grand Hotel，是飯店櫃台人員。找到包包的是 housekeeper，不是說話者本人，這是常見陷阱。" },
      { q: "How does the speaker know the item belongs to the listener?", o: ["It contains his business cards.","It was found in his car.","He reported it missing.","It has his room number on it."], a: 0, e: "包包裡有印著他名字的名片（business cards inside with your name on them），所以認定是他的。" },
      { q: "What would the listener need to pay for?", o: ["A room cleaning fee","Shipping charges","A late checkout","A new laptop bag"], a: 1, e: "若選擇寄送，The shipping cost would be added to the credit card，要付的是運費。" }
    ]
  },
  {
    kind: "announcement", speaker: "M",
    text: "Attention, passengers at the Kingsbridge Central Bus Terminal. Because of the city marathon this Sunday, several bus routes will be changed for most of the day. From seven A.M. until three P.M., buses on Routes Twelve and Fifteen will not stop along Lakeshore Avenue, where the race will take place. Instead, they'll use Mill Road, about two blocks away. Temporary bus stop signs will be placed along Mill Road by Saturday evening. Please keep in mind that traffic around the city center will be heavy, so we suggest allowing at least thirty extra minutes for your trip. Route maps showing the changes are available at the information booth beside gate three. You can also download them from our mobile app.",
    qs: [
      { q: "What is the announcement mainly about?", o: ["A change in bus fares","The opening of a new terminal","A delay caused by bad weather","A temporary change to bus routes"], a: 3, e: "開頭說因為週日馬拉松 several bus routes will be changed，主旨是公車路線暫時改道。fares（票價）和 terminal 都是相似字陷阱。" },
      { q: "What will happen by Saturday evening?", o: ["New signs will be put up.","Lakeshore Avenue will be closed.","A mobile app will be updated.","An information booth will open."], a: 0, e: "Temporary bus stop signs will be placed along Mill Road by Saturday evening，換句話說就是會設置新的站牌。" },
      { q: "What does the speaker suggest listeners do?", o: ["Take a taxi","Buy tickets in advance","Leave earlier than usual","Join the marathon"], a: 2, e: "建議 allowing at least thirty extra minutes for your trip，多預留時間，也就是比平常早出發。" }
    ]
  },
  {
    kind: "advertisement", speaker: "W",
    text: "Have you ever tried to join an important video call, only to have the picture freeze at the worst possible moment? With Swiftlink Fiber, those days are over. Our new fiber network now reaches every neighborhood in Ashford County, bringing speeds up to ten times faster than standard cable. And unlike other providers, we never raise your price after the first year. What you pay when you sign up is what you'll pay for as long as you stay with us. Installation usually takes less than two hours. Think that sounds like a lot of trouble? Our technicians do all the work, and they'll even set up your devices before they leave. Call today, and the first three months of service are free.",
    qs: [
      { q: "What is being advertised?", o: ["A video conferencing program","A television network","An Internet service","A computer repair shop"], a: 2, e: "開頭用視訊卡住的情境帶出 Swiftlink Fiber 的光纖網路，廣告的是網路服務。video call 和 cable 都是用來引誘選錯的字。" },
      { q: "What does the speaker say is different about the company?", o: ["Its technicians work on weekends.","Its prices stay the same.","It offers free devices.","It has been in business the longest."], a: 1, e: "unlike other providers, we never raise your price，跟其他業者不同的是價格不會調漲，也就是價格維持不變。" },
      { q: "Why does the speaker say, \"Think that sounds like a lot of trouble\"?", o: ["To introduce the point that installation is easy for customers","To warn listeners about a difficult process","To apologize for a service problem","To suggest calling a different company"], a: 0, e: "她先自問聽起來是否很麻煩，接著說技術人員包辦一切、還幫忙設定裝置，用意是帶出安裝對顧客來說很輕鬆，並不是真的警告很麻煩。" }
    ]
  },
  {
    kind: "announcement", speaker: "W",
    text: "You have reached the Halford Museum of Maritime History. Our galleries are open Tuesday through Sunday, from ten A.M. to five P.M., and we stay open until eight P.M. on Thursdays. Please note that the museum will be closed on Monday, May twenty-seventh, for a national holiday. Our new exhibition, Ships of the Northern Trade, opens on June first. Tickets for opening week are expected to sell out quickly, so we strongly recommend buying them in advance on our Web site. Members can reserve tickets free of charge. If you're calling to arrange a school or group visit, please press two to speak with our education office. To hear these hours again, press nine.",
    qs: [
      { q: "What kind of place is the recorded message for?", o: ["A shipping company","A travel agency","A school","A museum"], a: 3, e: "第一句 You have reached the Halford Museum of Maritime History，是博物館。Maritime、Ships 容易讓人誤選航運公司；school 是後面團體參觀才提到的。" },
      { q: "What does the speaker recommend?", o: ["Purchasing tickets ahead of time","Arriving early on Thursdays","Becoming a member","Joining a guided tour"], a: 0, e: "strongly recommend buying them in advance，建議提前購票。會員免費預約只是補充資訊，並沒有建議加入會員。" },
      { q: "Why would a listener press two?", o: ["To hear the opening hours","To book a group visit","To buy a membership","To leave a message for the director"], a: 1, e: "安排學校或團體參觀請按二（press two to speak with our education office）。再聽一次時間是按九。" }
    ]
  },
  {
    kind: "voicemail", speaker: "M",
    text: "Hello, this message is for Ms. Daniela Ruiz in the customer service department at Terra Stone Tiles. This is Oliver Grant from Grant and Sons Renovations. We received your shipment of ceramic floor tiles this morning for the kitchen project we're doing on Elm Street. When my crew opened the boxes, we found that about a third of the tiles were cracked. It looks like the boxes weren't packed with enough protective material. Our client is expecting the floor to be finished by Friday, so this is a serious problem for us. I've taken photos of the damaged tiles, and I'll e-mail them to you right after this call. Could you please send replacements by Wednesday at the latest? Otherwise, we won't be able to keep to our schedule.",
    qs: [
      { q: "Who most likely is the speaker?", o: ["A tile manufacturer","A delivery driver","A renovation contractor","A kitchen designer"], a: 2, e: "他自我介紹來自 Grant and Sons Renovations，並說 my crew 在做廚房工程，是裝修承包商。磁磚製造商是聽話者那一方。" },
      { q: "What does the speaker say caused the problem?", o: ["The packaging was not adequate.","The tiles were the wrong color.","The shipment arrived late.","The order was incomplete."], a: 0, e: "boxes weren't packed with enough protective material，換句話說就是包裝不夠妥善。" },
      { q: "What will the speaker send to the listener?", o: ["A revised invoice","A floor plan","A signed contract","Some pictures"], a: 3, e: "I've taken photos ... I'll e-mail them to you，他會寄照片。photos 被換成 pictures。" }
    ]
  },
  {
    kind: "announcement", speaker: "W",
    text: "Good afternoon, and thank you for shopping at Page and Quill Books. We're pleased to announce that best-selling author Martin Ellery will be visiting our store this Saturday at two P.M. Mr. Ellery will read from his new travel book, A Year on the Silk Road, and answer questions from the audience. Afterward, he'll be happy to sign copies of his books. Since space in our event room is limited to sixty people, seats will be given out on a first come, first served basis. Signed copies of the new book will also be available on our Web site while supplies last. In the meantime, all of our travel guides are twenty percent off through the end of the week. You'll find them in aisle seven, near the coffee bar.",
    qs: [
      { q: "Where is the announcement being made?", o: ["At a bookstore","At a library","At a travel agency","At a university"], a: 0, e: "開頭 thank you for shopping at Page and Quill Books，是在書店。library 也有書但不是購物場所；travel 是書的主題，是陷阱。" },
      { q: "What is mentioned about the event?", o: ["It requires an advance ticket.","It will be held outdoors.","It will be recorded.","It has a limited number of seats."], a: 3, e: "space in our event room is limited to sixty people，座位有限。先到先得，所以不需要預購票。" },
      { q: "What is currently discounted?", o: ["Signed copies","Travel guides","Coffee drinks","Event tickets"], a: 1, e: "all of our travel guides are twenty percent off，打折的是旅遊指南。簽名書只說在網站販售，沒有打折。" }
    ]
  },
  {
    kind: "advertisement", speaker: "M",
    text: "Want to impress your friends at your next dinner party? At Saffron Kitchen Studio, professional chefs teach small groups how to prepare delicious meals from around the world. Each class lasts three hours, and you'll get to eat everything you cook. All ingredients and equipment are provided, so you just need to bring your appetite. This month, we're adding a special class taught by our guest chef, Paolo Benedetti, who ran his own restaurant in Naples for twenty years. Not surprisingly, he'll be teaching how to make pasta from scratch. Classes fill up fast, so register soon on our Web site. And if you sign up with a friend, you'll each get ten dollars off.",
    graphic: {"kind":"table","title":"Saffron Kitchen Studio: Classes This Month","headers":["Day","Class"],"rows":[["Monday","Thai Curries"],["Wednesday","Fresh Italian Pasta"],["Friday","Mexican Street Food"],["Saturday","French Pastries"]]},
    qs: [
      { q: "What is being advertised?", o: ["A restaurant","A kitchen supply store","A cooking school","A catering company"], a: 2, e: "professional chefs teach small groups how to prepare delicious meals，是教人做菜的廚藝教室。restaurant 是客座主廚以前經營的，器具（equipment）是課程提供的，都是陷阱。" },
      { q: "Look at the graphic. On which day does the guest chef teach?", o: ["Monday","Wednesday","Friday","Saturday"], a: 1, e: "客座主廚要教 how to make pasta from scratch，表格中義大利麵課在星期三。" },
      { q: "How can listeners receive a discount?", o: ["By signing up with another person","By registering online","By bringing their own ingredients","By attending more than one class"], a: 0, e: "if you sign up with a friend, you'll each get ten dollars off，和朋友一起報名可以折扣。上網報名只是報名方式，沒有折扣。" }
    ]
  },
  {
    kind: "voicemail", speaker: "W",
    text: "Hi, this is Jenna from Maplewood Animal Clinic calling for Mr. Thomas Hale. Our records show that your dog, Biscuit, is due for his yearly checkup and vaccinations next month. I'm calling a little early because Dr. Patel, who usually sees Biscuit, will be away at a conference for most of next month. She has openings on the twenty-eighth and twenty-ninth of this month, if you'd like to come in before she leaves. Otherwise, our other veterinarian, Dr. Lowe, can see Biscuit any time next month. Also, please remember that we've moved to a new building on Cedar Lane. There's a large parking lot right behind it. Give us a call at your convenience to book a time.",
    qs: [
      { q: "What is the purpose of the call?", o: ["To confirm a conference schedule","To announce that a clinic has hired a doctor","To ask for payment of a bill","To arrange a checkup for a pet"], a: 3, e: "她說狗狗 Biscuit is due for his yearly checkup，打電話是要安排寵物健康檢查。conference 是醫師不在的原因，不是來電目的。" },
      { q: "Why is the speaker calling early?", o: ["The clinic will close.","A doctor will be unavailable.","Prices will increase.","Vaccines are in short supply."], a: 1, e: "Dr. Patel ... will be away at a conference，平常看診的醫師下個月不在，所以提早聯絡。" },
      { q: "What does the speaker remind the listener about?", o: ["A new parking fee","Bringing medical records","A change of location","Holiday hours"], a: 2, e: "please remember that we've moved to a new building，提醒的是診所搬家。停車場只說在大樓後面，沒提到收費。" }
    ]
  },
  {
    kind: "announcement", speaker: "M",
    text: "Good evening, passengers, and welcome aboard the Coastal Express to Port Halden. Our next stop will be Westfield in approximately ten minutes. Passengers who need to change to the airport shuttle train should get off at Westfield and go to platform two. I'd also like to let you know that the dining car will be closing a little earlier than usual tonight, at eight fifteen, because of a problem with the refrigerator. If you'd like a hot meal, please place your order before then. After that, snacks and drinks can still be purchased from the cart, which will come through each car shortly. Lastly, a reminder that cars five and six are quiet cars. Please keep phone conversations to the areas between cars.",
    qs: [
      { q: "Where is the announcement being made?", o: ["At an airport","On a ferry","At a restaurant","On a train"], a: 3, e: "welcome aboard the Coastal Express，下一站、月台、車廂都表示是在火車上。airport 是轉乘機場接駁車才提到的，dining car 會讓人誤選餐廳。" },
      { q: "Why will the dining car close early?", o: ["It has run out of food.","Some equipment is not working.","The staff are changing shifts.","The train is running late."], a: 1, e: "because of a problem with the refrigerator，冰箱故障，換句話說就是有設備無法運作。" },
      { q: "What are passengers asked to do in cars five and six?", o: ["Show their tickets","Order meals from the cart","Keep their seats reserved","Avoid making phone calls"], a: 3, e: "五、六號是 quiet cars，請到車廂之間講電話，也就是在車廂內不要講電話。" }
    ]
  },
  {
    kind: "voicemail", speaker: "M",
    text: "Hello, Ms. Adebayo, this is Carl from Brightframe Photography. I'm calling about the photos from your company's staff portrait session last Thursday. I've finished editing them, and they've come out great. I've uploaded the full set to a private online gallery, and I'll send you the link this afternoon. From there, you can choose which images you'd like for your company Web site. Now, you mentioned you wanted printed copies for your office lobby as well. Our lab is very busy this month. So if you need them before your grand opening on the fifteenth, you might want to place that order soon. Prints usually take about a week. Feel free to call me if you have any questions.",
    qs: [
      { q: "What is the speaker calling about?", o: ["Some edited photographs","A job interview","A building inspection","A Web site design"], a: 0, e: "I'm calling about the photos ... I've finished editing them，來電是關於修好的照片。Web site 是照片用途，不是主題。" },
      { q: "What will the speaker send this afternoon?", o: ["A price list","A link to a gallery","A printed photo","An invoice"], a: 1, e: "I'll send you the link this afternoon，下午會寄線上相簿的連結。沖洗照片還沒下單。" },
      { q: "Why does the speaker say, \"Our lab is very busy this month\"?", o: ["To explain why the editing took a long time","To apologize for missing an appointment","To encourage the listener to order prints early","To suggest using a different lab"], a: 2, e: "說完沖印室很忙，接著說如果開幕前要拿到最好盡快下單，用意是鼓勵對方早點訂沖洗照片。修圖已經完成，並沒有拖延。" }
    ]
  },
  {
    kind: "advertisement", speaker: "W",
    text: "Planning a weekend getaway? Let Roadway Car Rental get you there. With over forty locations, including every major airport in the region, we're never far away. Choose from compact cars, family-sized vans, and even electric vehicles. And right now, when you rent any car from Friday to Monday, you'll pay just thirty-nine dollars a day, with unlimited mileage included. Members of our free Roadway Rewards program get even more. They can skip the line at the counter and pick up their keys from a self-service machine. To book, download the Roadway app or visit our Web site. Some restrictions apply.",
    qs: [
      { q: "What type of business is being advertised?", o: ["An airline","A travel agency","A car rental company","An electric vehicle dealer"], a: 2, e: "Let Roadway Car Rental get you there，廣告的是租車公司。airport、weekend getaway、electric vehicles 都是會誘導選錯的字。" },
      { q: "What is offered at a special rate?", o: ["Airport parking","Weekend rentals","Vehicle repairs","Hotel rooms"], a: 1, e: "rent any car from Friday to Monday ... just thirty-nine dollars a day，週末租車有特價。" },
      { q: "According to the speaker, what benefit do program members receive?", o: ["Free upgrades","Discounted fuel","Free insurance","Faster pickup"], a: 3, e: "會員可以 skip the line ... pick up their keys from a self-service machine，免排隊取車，換句話說就是取車更快。" }
    ]
  },
  {
    kind: "announcement", speaker: "W",
    text: "Good afternoon, passengers on Bluewing Airlines flight six oh two to Lisbon. This flight is completely full today. Because of this, we're asking passengers with large carry-on bags to check them here at the gate at no extra charge. Your bags will be tagged and sent directly to Lisbon. We'll begin boarding in about ten minutes, starting with passengers who need extra time and families with young children. Now, I can see a lot of you are already standing near the door. Your boarding group number is printed in the top corner of your boarding pass. Please wait until your group is called. Thank you, and we appreciate your cooperation.",
    qs: [
      { q: "Where most likely are the listeners?", o: ["At a check-in counter","On an airplane","At a departure gate","At a baggage claim area"], a: 2, e: "她說 check them here at the gate，而且大約十分鐘後開始登機，所以聽眾在登機門。還沒登機，所以不在飛機上。" },
      { q: "What are some listeners asked to do?", o: ["Check their large bags","Move to a different seat","Show their passports","Board the plane first"], a: 0, e: "asking passengers with large carry-on bags to check them here，請有大型手提行李的人托運。" },
      { q: "What does the speaker imply when she says, \"I can see a lot of you are already standing near the door\"?", o: ["The door is about to close.","The plane is ready to depart now.","Some passengers are in the wrong area.","Many passengers have lined up too early."], a: 3, e: "還沒開始登機就有很多人站在門口，接著她說請等叫到組別再登機，暗示大家太早排隊了。" }
    ]
  },
  {
    kind: "announcement", speaker: "M",
    text: "Thank you for calling Nimbus Software technical support. We're currently experiencing a high volume of calls because of yesterday's update to our accounting program. The current wait time is approximately forty minutes. If you're having trouble logging in after the update, you don't need to wait. Simply restart your computer and sign in again, and the problem should be solved. Instructions for this and other common issues can be found on our support page. If you'd rather not wait on hold, press one to request a callback. A support agent will call you back within two hours, and you won't lose your place in line. Otherwise, please stay on the line.",
    qs: [
      { q: "What kind of business is the recorded message for?", o: ["An accounting firm","A computer store","A software company","A telephone company"], a: 2, e: "Thank you for calling Nimbus Software technical support，是軟體公司的技術支援。accounting 是軟體的種類，不是會計師事務所。" },
      { q: "What does the speaker say caused the high number of calls?", o: ["A power failure","A recent program update","A holiday sale","A billing error"], a: 1, e: "because of yesterday's update to our accounting program，來電量大是因為昨天的程式更新。" },
      { q: "What can listeners do by pressing one?", o: ["Ask for a return call","Speak to a manager","Hear the instructions again","Leave a voice message"], a: 0, e: "press one to request a callback，按一可以要求回電，換句話說就是 a return call。" }
    ]
  },
  {
    kind: "voicemail", speaker: "W",
    text: "Hi, Daniel, this is Grace from accounting. I'm going through the expense report you submitted for your trip to the sales conference in Chicago. Everything looks fine, except that I can't find receipts for two of your taxi rides. Our policy says any expense over twenty-five dollars needs a receipt. Both of these were over thirty dollars. I know these things happen when you're traveling. If you can't find them, just fill out a missing receipt form and have your manager sign it. The form is on the company intranet under Finance. I'm planning to send all the reimbursements to payroll on Friday, so I'd need it before then if you want to be paid this month.",
    qs: [
      { q: "Who most likely is the speaker?", o: ["A sales manager","A taxi driver","A conference organizer","An accounting employee"], a: 3, e: "第一句 this is Grace from accounting，接著在審核費用報告，是會計部員工。sales conference、taxi 都是後面出現的字。" },
      { q: "Why does the speaker say, \"Both of these were over thirty dollars\"?", o: ["To point out that receipts are required","To complain that taxis are expensive","To correct a calculation error","To explain why a payment was increased"], a: 0, e: "前一句說超過二十五美元的費用需要收據，再說這兩筆都超過三十美元，意思是這兩筆一定要附收據。" },
      { q: "What will happen on Friday?", o: ["Reimbursement requests will be sent.","A conference will begin.","A policy will be updated.","A manager will review a report."], a: 0, e: "send all the reimbursements to payroll on Friday，週五會把報銷款送出。主管簽名是填表的步驟，沒說在週五。" }
    ]
  },
  {
    kind: "advertisement", speaker: "M",
    text: "Spring is almost here. Is your yard ready? At Greenway Lawn and Garden Services, we'll make your outdoor space look its best, so you can spend your weekends relaxing instead of working. Our experienced team handles everything from weekly lawn mowing to planting flower beds and trimming trees. We're also offering something new this year, water-saving garden design. We'll replace thirsty plants with local varieties that need very little care, which can cut your water bill by up to half. Call us before the end of March to schedule a free consultation. One of our designers will visit your home and give you a written estimate, with no obligation.",
    qs: [
      { q: "What is being advertised?", o: ["A plant nursery","A home cleaning service","A water utility","A landscaping service"], a: 3, e: "Greenway Lawn and Garden Services 負責除草、種花圃、修剪樹木，是庭園造景服務。water bill 會誘導選自來水公司。" },
      { q: "What is new this year?", o: ["Weekend appointments","Discounts for new customers","A design service that reduces water use","Tree removal"], a: 2, e: "something new this year, water-saving garden design，新服務是省水庭園設計。修剪樹木是原有服務。" },
      { q: "What can listeners receive by calling before the end of March?", o: ["A free bag of seeds","A visit from a designer at no cost","A discount on mowing","A lower water bill"], a: 1, e: "三月底前來電可預約 free consultation，設計師會到府提供估價，也就是免費的到府諮詢。水費減半是省水設計的效果，不是來電就能得到。" }
    ]
  },
  {
    kind: "announcement", speaker: "W",
    text: "Attention, Volt Electronics shoppers. Don't miss this week's trade-in event at our customer service counter. Bring in your old smartphone, tablet, or laptop, and our staff will check its condition and give you store credit toward any new purchase. Devices must turn on and be free of major damage. Here's an extra bonus. Through Sunday, the trade-in value of any device in good condition will be increased by fifty dollars when you use the credit toward a new laptop. So if you've been thinking about upgrading your computer, now's the perfect time. Before you come in, please remember to back up your files and remove any personal information. Our staff can help you with that if needed.",
    graphic: {"kind":"table","title":"Volt Electronics: Trade-In Values","headers":["Device","Good Condition","Fair Condition"],"rows":[["Smartphone","$120","$60"],["Tablet","$90","$45"],["Laptop","$200","$100"],["Smartwatch","$50","$25"]]},
    qs: [
      { q: "Where is the announcement most likely being made?", o: ["At a repair shop","At an electronics store","At a bank","At a computer factory"], a: 1, e: "開頭 Attention, Volt Electronics shoppers，對象是電器行的顧客，所以是在電器行。檢查裝置狀況會讓人誤選維修店。" },
      { q: "Look at the graphic. If a customer trades in a tablet in good condition and buys a new laptop, how much credit will the customer receive?", o: ["$45","$90","$140","$250"], a: 2, e: "表格中狀況良好的平板是 $90，用來買新筆電再加 fifty dollars，共 $140。$250 是誤把筆電的 $200 加上 $50。" },
      { q: "What does the speaker remind listeners to do?", o: ["Bring a receipt","Charge their devices","Register online","Save their data"], a: 3, e: "remember to back up your files，提醒備份檔案，也就是保存資料。" }
    ]
  },
  {
    kind: "voicemail", speaker: "M",
    text: "Hi, this is Kevin Marsh from Lumen Analytics, calling for Ms. Ortiz at Prime Print Apparel. Last week I placed an order for T-shirts for our company picnic next month. I'm calling because several new employees have joined us since then, so I'd like to change the order. Could you please add ten shirts to the size we ordered the most of? The rest of the order can stay the same. Also, I noticed the logo on the sample you e-mailed is a little darker than our official green. I'll send you the exact color code so you can adjust it before printing. If these changes affect the delivery date or the price, please let me know as soon as possible.",
    graphic: {"kind":"table","title":"Prime Print Apparel: Order 4471","headers":["Size","Quantity"],"rows":[["Small","15"],["Medium","25"],["Large","40"],["Extra Large","10"]]},
    qs: [
      { q: "What is the purpose of the call?", o: ["To cancel an order","To complain about a late delivery","To ask for a price list","To revise an order"], a: 3, e: "I'd like to change the order，打來是要修改訂單。最後提到交貨日期和價格只是詢問影響，不是抱怨延遲或要價目表。" },
      { q: "Look at the graphic. Which size will the listener increase?", o: ["Small","Medium","Large","Extra Large"], a: 2, e: "要在 the size we ordered the most of 加十件，表格中數量最多的是 Large（40 件）。" },
      { q: "What problem does the speaker mention?", o: ["A logo color was not correct.","A sample shirt was the wrong size.","An invoice was missing.","Some shirts were damaged."], a: 0, e: "樣本上的標誌 a little darker than our official green，顏色不對。" }
    ]
  },
  {
    kind: "announcement", speaker: "W",
    text: "Good evening, ladies and gentlemen, and welcome to the Rialto Playhouse for tonight's performance of The Silver Lantern. Before the show begins, we ask that you turn off your mobile phones and other electronic devices. Please note that photography and video recording are not permitted during the performance. Tonight's show runs approximately two hours, including one twenty-minute intermission. During the intermission, drinks and light snacks will be available in the main lobby. To save time, you can order your drinks now at the bar and pick them up at the break. Also, the role of Eleanor will be played tonight by Sofia Marquez, as Hannah Price is unwell. We wish her a quick recovery. Enjoy the show.",
    qs: [
      { q: "Where is the announcement being made?", o: ["At a cinema","At an art museum","At a live theater","At a restaurant"], a: 2, e: "welcome to the Rialto Playhouse for tonight's performance，又提到演員換角，是現場演出的劇院。禁止錄影容易讓人誤選電影院。" },
      { q: "What does the speaker suggest listeners do before the show?", o: ["Buy a program","Order drinks in advance","Find their seats","Take photographs"], a: 1, e: "you can order your drinks now at the bar and pick them up at the break，建議先點飲料。拍照是被禁止的。" },
      { q: "What change does the speaker announce?", o: ["The show will start later.","The intermission will be shorter.","The bar will be closed.","A different actor will perform a role."], a: 3, e: "Eleanor 一角今晚由 Sofia Marquez 代演，因為原演員身體不適，也就是換了一位演員。" }
    ]
  }
]);
