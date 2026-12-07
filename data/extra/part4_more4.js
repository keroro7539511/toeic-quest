// Part 4 追加練習（第 4 批）：25 段獨白（p4:54–p4:78）
window.PART4.push(...[
  {
    kind: "announcement", speaker: "W",
    text: "Good morning, everyone. This is Olivia Grant from the facilities department with an update on the renovation of the third-floor kitchen. Starting Monday, the kitchen will be closed for about three weeks while contractors install new counters, a larger refrigerator, and two additional coffee machines. During that time, you're welcome to use the kitchen on the fifth floor, but please keep in mind that it's smaller, so try to avoid the busy period around noon. We're also asking everyone to take any food or containers out of the third-floor refrigerator by Friday afternoon. Anything left inside after five P.M. on Friday will be thrown away by the cleaning crew. Finally, the contractors will be working from eight to four each day, so there may be some noise near the meeting rooms on that floor. If you have a call scheduled in those rooms, you might want to book a space on another floor instead.",
    qs: [
      { q: "What is the main purpose of the announcement?", o: ["To introduce new coffee machines","To schedule a cleaning service","To explain a kitchen renovation","To announce a change in lunch hours"], a: 2, e: "第二句就說 an update on the renovation of the third-floor kitchen，目的是說明茶水間整修。咖啡機只是整修內容的一部分，清潔人員也只是後面的細節。" },
      { q: "What are listeners asked to do by Friday afternoon?", o: ["Sign up for a lunch time","Clean their desks","Remove their food from a refrigerator","Return some containers to the kitchen"], a: 2, e: "take any food or containers out of the third-floor refrigerator 就是把冰箱裡的食物拿出來。「把容器還回茶水間」方向剛好相反。" },
      { q: "What does the speaker suggest some listeners do?", o: ["Reserve a room on a different floor","Work from home during the renovation","Bring their own coffee","Arrive before eight o'clock"], a: 0, e: "有通話安排的人 might want to book a space on another floor，book 換成 reserve。八點是施工開始時間，不是建議大家提早到。" }
    ]
  },
  {
    kind: "meeting", speaker: "M",
    text: "Before we finish today's meeting, I want to talk about a change to our remote work policy. As you know, most of you currently choose which two days a week you come into the office. Starting next month, each team will have one fixed day when everyone is expected to be here in person. For our marketing team, that day will be Wednesday, since that's when we hold our weekly planning session. You can still choose your second office day freely. I realize some of you have standing appointments on Wednesdays. Well, that's exactly why I'm telling you four weeks in advance. If the new schedule causes a serious problem for you, please send me an e-mail by the end of next week, and we'll talk about it privately. Human resources will also post a detailed explanation on the company intranet this afternoon.",
    qs: [
      { q: "What is the speaker mainly discussing?", o: ["A new marketing campaign","A change to a work policy","The results of a planning session","The hiring of new team members"], a: 1, e: "第一句就點出 a change to our remote work policy，主題是工作政策的變動。行銷團隊、規劃會議都只是後面提到的細節。" },
      { q: "Why does the speaker say, \"that's exactly why I'm telling you four weeks in advance\"?", o: ["To indicate that listeners have time to make adjustments","To apologize for a late announcement","To explain why a meeting was postponed","To ask listeners to cancel their appointments"], a: 0, e: "前一句提到有人星期三有固定的約，說話者提前四週通知，就是讓大家有時間調整安排。他沒有道歉，也沒有要求取消約會。" },
      { q: "According to the speaker, what will happen this afternoon?", o: ["Information will be made available online.","A planning session will be held.","Employees will meet with human resources.","Schedules will be sent by e-mail."], a: 0, e: "人資部會 post a detailed explanation on the company intranet，就是把資訊放上網路。寄電子郵件是聽眾有問題時要做的事。" }
    ]
  },
  {
    kind: "instructions", speaker: "W",
    text: "Hi, everyone. Since our office move is now just ten days away, I'd like to go over how packing will work. On Thursday, you'll each receive four plastic crates and a set of colored labels. Please write your name and new desk number on every label before you start packing. The movers will collect the crates on Friday evening and deliver them to Hollis Tower over the weekend. Most of you will be on the fourteenth floor with the rest of the sales department. However, there's been one change to the plan I sent out last week. Our customer support group will now be located on the same floor as the legal department, because there wasn't enough space for them upstairs. Finally, don't pack your laptop. Take it home with you on Friday so you can work on Monday morning if the network isn't ready yet.",
    graphic: {"kind":"table","title":"Hollis Tower: New Floor Assignments","headers":["Floor","Department"],"rows":[["12","Accounting"],["14","Sales"],["15","Legal"],["17","Human Resources"]]},
    qs: [
      { q: "Who most likely are the listeners?", o: ["Employees preparing to relocate","Professional movers","Real estate agents","Legal advisors"], a: 0, e: "開頭說 our office move is now just ten days away，聽眾是準備搬遷的員工。movers 是之後來收箱子的人，不是聽眾。" },
      { q: "Look at the graphic. Which floor will the customer support group be on?", o: ["Floor 12","Floor 14","Floor 15","Floor 17"], a: 2, e: "客服小組會和 the legal department 同一層，看表格法務部 Legal 在 15 樓。14 樓是大部分聽眾所在的業務部，是陷阱。" },
      { q: "What are listeners told to do with their laptops?", o: ["Pack them in plastic crates","Label them with a desk number","Return them to the IT department","Take them home before the move"], a: 3, e: "don't pack your laptop. Take it home with you on Friday，要在搬家前把筆電帶回家。塑膠箱和座位號碼標籤是給其他物品用的。" }
    ]
  },
  {
    kind: "talk", speaker: "M",
    text: "Welcome to the second part of our customer service training. This morning we looked at how to greet callers, and now we'll focus on handling complaints. The most important thing to remember is not to interrupt. Let the customer explain the whole problem, even if you think you already know the answer. Then repeat the main point back to them, so they know you were listening. After that, offer a solution or tell them exactly when you'll call back. In a moment, I'll divide you into pairs. One person will play an unhappy customer whose internet service has stopped working, and the other will be the representative. Afterward, you'll switch roles. I'll be walking around the room to listen and give feedback.",
    qs: [
      { q: "Who most likely are the listeners?", o: ["Internet technicians","Trainees learning customer service skills","Customers with complaints","Sales managers"], a: 1, e: "開頭 Welcome to the second part of our customer service training，聽眾是參加客服訓練的學員。網路故障和不滿的顧客只是角色扮演的情境。" },
      { q: "According to the speaker, what is the most important thing to remember?", o: ["Allowing customers to finish speaking","Greeting callers by name","Calling customers back the same day","Offering a discount"], a: 0, e: "The most important thing ... is not to interrupt，也就是讓顧客把話說完。問候來電者是早上的內容，回電只是之後的步驟。" },
      { q: "What will the listeners most likely do next?", o: ["Watch a training video","Repair an internet connection","Fill out a feedback form","Practice a conversation with a partner"], a: 3, e: "I'll divide you into pairs，接著兩人一組做角色扮演練習。feedback 是講者會給的回饋，不是要大家填表。" }
    ]
  },
  {
    kind: "voicemail", speaker: "W",
    text: "Hi, Mr. Delgado. This is Monica from the IT help desk, returning your call about your laptop. I checked the device you dropped off yesterday, and unfortunately, the screen can't be repaired. The good news is that you're due for a new laptop next month anyway, so we can simply give you the new model now. Before we do that, though, I need to transfer your files. Could you come by our office on the second floor tomorrow at ten o'clock? It should take about forty minutes, and you'll need to sign in with your password at the start. If that time doesn't work, just call me back at extension four two seven, and we'll find another slot. Thanks, and sorry for the trouble.",
    qs: [
      { q: "Why is the speaker calling?", o: ["To request a new password","To discuss a problem with a computer","To schedule a training session","To report a lost device"], a: 1, e: "她是 returning your call about your laptop，打來談筆電的問題。密碼是之後登入時要用的，不是打電話的目的。" },
      { q: "What does the speaker say about Mr. Delgado's laptop screen?", o: ["It was left on the second floor.","It cannot be fixed.","It will be replaced next year.","It is still under warranty."], a: 1, e: "the screen can't be repaired，repaired 換成 fixed。二樓是辦公室的位置，新筆電是現在就給，不是明年。" },
      { q: "What is Mr. Delgado asked to do?", o: ["Send his files by e-mail","Buy a new screen","Change his password","Visit an office tomorrow morning"], a: 3, e: "Could you come by our office on the second floor tomorrow at ten o'clock? 請他明天早上來辦公室。檔案是由 IT 轉移，不是他用電子郵件寄。" }
    ]
  },
  {
    kind: "meeting", speaker: "W",
    text: "Let's turn to the issue that's been on everyone's mind: the delays on our office chair line. Over the past two months, our main fabric supplier has missed three deliveries, and we've had to push back orders for several corporate clients. After a lot of discussion, management has decided to start working with a second supplier, Tessaro Textiles, beginning in May. Now, Tessaro's prices are about eight percent higher. But we lost two contracts last quarter. Mi-rae from purchasing will visit their factory next week to check the quality of their materials. In the meantime, I'd like the sales team to contact any clients waiting on orders and give them updated delivery dates. Be honest with them about the reason. Clients generally appreciate knowing what's going on.",
    qs: [
      { q: "What is the main topic of the meeting?", o: ["Rising employee salaries","Production delays","A new chair design","A factory inspection"], a: 1, e: "開頭直接說 the delays on our office chair line，主題是生產延誤。工廠參訪是後面為了檢查材料而提到的細節。" },
      { q: "Why does the speaker say, \"But we lost two contracts last quarter\"?", o: ["To explain why sales staff will be reduced","To criticize the purchasing department","To announce a drop in profits","To justify paying more for materials"], a: 3, e: "前一句說新供應商貴了百分之八，接著用 But 說延誤已經讓公司丟了合約，意思是多花一點錢是值得的。她沒有要裁減業務人員或批評採購部。" },
      { q: "What are members of the sales team asked to do?", o: ["Visit a supplier's factory","Negotiate lower prices","Write a quality report","Inform customers of revised delivery dates"], a: 3, e: "業務團隊要 contact any clients ... give them updated delivery dates，就是通知客戶新的交貨日期。去工廠的是採購部的 Mi-rae。" }
    ]
  },
  {
    kind: "announcement", speaker: "M",
    text: "Attention, all staff. This is Raymond from the IT department. As announced last month, we'll be replacing our old project tracking system with a new program called Taskline. All employees need to complete a ninety-minute training session before the switch on the first of next month. Sessions are being held throughout next week, and you can register on the IT page of the intranet. Please note that the Monday session is already full. Also, Room A is being painted later in the week, so the afternoon session that was planned for Room A will take place in Room B instead. If you're a team leader, I'd recommend attending an earlier session, since you'll be setting up your team's projects in the new system. Bring your laptop, as you'll be practicing with real data.",
    graphic: {"kind":"table","title":"Taskline Training Sessions","headers":["Day","Time","Room"],"rows":[["Monday","9:00 A.M.","Room A"],["Tuesday","2:00 P.M.","Room B"],["Wednesday","9:00 A.M.","Room B"],["Thursday","2:00 P.M.","Room A"]]},
    qs: [
      { q: "What is the main purpose of the announcement?", o: ["To report a computer problem","To announce a painting project","To inform staff about software training","To introduce a new team leader"], a: 2, e: "資訊部宣布要換成新程式 Taskline，並說明所有人都要上訓練課程。油漆只是場地變更的原因，不是主旨。" },
      { q: "Look at the graphic. Which session will be held in a different room than shown?", o: ["Monday","Thursday","Tuesday","Wednesday"], a: 1, e: "改地點的是 the afternoon session that was planned for Room A，看表格 A 會議室的下午場是星期四。星期一雖然也在 A 會議室，但是早上的場次，而且是已經額滿。" },
      { q: "What does the speaker recommend that team leaders do?", o: ["Attend a session early in the week","Register by phone","Bring their team members","Prepare a project report"], a: 0, e: "I'd recommend attending an earlier session，建議組長參加較早的場次。帶筆電是給所有人的提醒，不是只對組長。" }
    ]
  },
  {
    kind: "talk", speaker: "M",
    text: "Good morning, and thanks for gathering here before the shift starts. This is a quick safety briefing about some changes on the warehouse floor. Over the weekend, we painted new yellow lines to mark the areas where forklifts operate. From now on, if you're walking, please stay inside the green walkways at all times. You may cross a yellow zone only at the marked crossing points, and only after making eye contact with the driver. We've also installed mirrors at the four corners of the loading area so drivers can see around the shelves. Remember, safety vests must be worn at all times, even if you're only stopping by for a minute. Any questions? If not, let's get to work.",
    qs: [
      { q: "What is the purpose of the talk?", o: ["To introduce a new forklift driver","To announce weekend overtime","To assign tasks for the shift","To explain new safety measures"], a: 3, e: "第二句 This is a quick safety briefing about some changes，目的是說明新的安全措施。週末是漆黃線的時間，不是加班。" },
      { q: "What has been installed in the loading area?", o: ["Mirrors","Shelves","Warning signs","Lights"], a: 0, e: "We've also installed mirrors at the four corners of the loading area，裝的是鏡子。shelves 是原本就有的貨架。" },
      { q: "According to the speaker, what must workers wear at all times?", o: ["Hard hats","Gloves","Safety vests","Name badges"], a: 2, e: "safety vests must be worn at all times，必須一直穿安全背心。安全帽和手套都沒有提到。" }
    ]
  },
  {
    kind: "instructions", speaker: "W",
    text: "Okay, since this is your first week at the front desk, I'll explain how we check in visitors. When a guest arrives, ask for their name and the person they're here to see. Then type that information into the tablet, and it'll print a visitor badge automatically. While it's printing, please call the employee they're meeting so that someone can come down to the lobby. Visitors aren't allowed to go upstairs alone, even if they say they know the way. One more thing: delivery drivers don't need a badge. Just have them leave packages on the shelf behind you, and send a message to the mailroom. At the end of the day, collect any badges that guests forgot to return and put them in the box under the counter.",
    qs: [
      { q: "Who most likely are the listeners?", o: ["Delivery drivers","Receptionists","Visiting clients","Mailroom staff"], a: 1, e: "第一句 your first week at the front desk，聽眾是剛開始在櫃台工作的接待人員。送貨司機和收發室都是後面提到的其他人。" },
      { q: "What should the listeners do while a badge is printing?", o: ["Check the visitor's identification","Take the guest upstairs","Send a message to the mailroom","Contact the employee being visited"], a: 3, e: "While it's printing, please call the employee they're meeting，call 換成 contact。訪客不能自己上樓，但也沒說要櫃台帶上去；傳訊息給收發室是包裹的處理方式。" },
      { q: "What are the listeners asked to do at the end of the day?", o: ["Print a list of visitors","Lock the front door","Deliver packages upstairs","Gather badges that were not returned"], a: 3, e: "collect any badges that guests forgot to return，就是收回沒歸還的訪客證。collect 換成 gather。" }
    ]
  },
  {
    kind: "meeting", speaker: "M",
    text: "Thanks, everyone. The next item on the agenda is our travel budget for the second half of the year. Finance has asked every department to reduce spending by fifteen percent, and travel is the easiest place for us to save. So, starting in July, visits to clients within the region will be replaced by video calls whenever possible. International trips will still be approved, but they'll need my signature first. Some of you may be worried that clients will feel ignored. Honestly, when I asked our three biggest accounts, they all said they preferred shorter online meetings. I'll send out a short guide on running effective video calls by Friday. And if anyone needs a better camera or headset, put in a request, and I'll approve it.",
    qs: [
      { q: "What is the speaker mainly discussing?", o: ["Reducing travel costs","Hiring new staff","Opening an overseas office","Buying new equipment"], a: 0, e: "議程是 our travel budget，而且要 reduce spending，主題是降低差旅開支。攝影機和耳機是最後才提到的配套。" },
      { q: "Why does the speaker say, \"when I asked our three biggest accounts, they all said they preferred shorter online meetings\"?", o: ["To explain why some accounts were lost","To suggest that meetings be shortened in the office","To report the results of a formal survey","To ease a concern about the new policy"], a: 3, e: "前一句說有人擔心客戶會覺得被冷落，他用大客戶的意見來消除這個疑慮。他只是自己問了三個客戶，不是正式的調查結果。" },
      { q: "What does the speaker offer to do?", o: ["Visit clients personally","Lead a training workshop","Approve requests for equipment","Increase the travel budget"], a: 2, e: "需要更好的攝影機或耳機就 put in a request, and I'll approve it，他會核准設備申請。他寄的是指南，不是開工作坊。" }
    ]
  },
  {
    kind: "talk", speaker: "W",
    text: "Good afternoon. I'm Paula Reyes from human resources, and I'm here to share the results of our annual employee survey. First, thank you. Almost ninety percent of you responded, which is the highest rate we've ever had. As you can see on this chart, we asked you to choose the one thing you'd most like us to improve. Flexible hours came out on top, and we're already discussing that with management. But today I want to talk about the second most popular request. Starting in September, we'll rent forty extra spaces in the garage across the street. Those spaces will be assigned by lottery, and you can sign up starting Monday. We'll share updates on the other items at next month's meeting.",
    graphic: {"kind":"bars","title":"Employee Survey: Top Requests","unit":"%","items":[["Flexible hours",38],["Parking",27],["Training",21],["Cafeteria food",14]]},
    qs: [
      { q: "What is the speaker mainly presenting?", o: ["A new hiring policy","The results of a staff survey","A plan to renovate a cafeteria","Changes to a work schedule"], a: 1, e: "她一開始就說 share the results of our annual employee survey。彈性工時和餐廳只是圖表上的項目，不是她要宣布的內容。" },
      { q: "Look at the graphic. Which request will the company respond to in September?", o: ["Flexible hours","Training","Cafeteria food","Parking"], a: 3, e: "她要談 the second most popular request，九月起租停車位；看圖第二高的是 Parking（27%）。彈性工時是第一名，還在討論中。" },
      { q: "How will employees be chosen for the new benefit?", o: ["Based on years of service","On a first-come, first-served basis","Through a random drawing","By manager approval"], a: 2, e: "車位會 assigned by lottery，lottery 就是隨機抽籤。星期一開始登記，但不是先到先得。" }
    ]
  },
  {
    kind: "announcement", speaker: "W",
    text: "Attention, all employees. This is a reminder that our building's annual fire drill will take place tomorrow morning at ten thirty. When the alarm sounds, please stop what you're doing and leave the building using the nearest stairway. Do not use the elevators. Each floor has a fire warden wearing an orange vest, and they'll guide you outside. Once you're out, gather in the parking lot behind the building, and stay there until your warden has checked everyone's name. The drill should last about twenty minutes. If you have a meeting with visitors at that time, please let them know in advance, as they'll need to take part as well. Thank you for your cooperation.",
    qs: [
      { q: "What is the announcement mainly about?", o: ["An upcoming emergency exercise","A broken elevator","A parking lot closure","A new visitor policy"], a: 0, e: "annual fire drill will take place tomorrow，主題是明天的消防演習，drill 換成 emergency exercise。電梯、停車場都是演習中提到的細節。" },
      { q: "Where should employees gather?", o: ["In the main lobby","Near the elevators","Across the street","Behind the building"], a: 3, e: "gather in the parking lot behind the building，集合地點在大樓後方。電梯是不能使用的。" },
      { q: "What are listeners with visitors asked to do?", o: ["Cancel their meetings","Bring guests to the front desk","Inform their guests beforehand","Hold meetings outdoors"], a: 2, e: "please let them know in advance，事先告知訪客，in advance 換成 beforehand。沒有要求取消會議。" }
    ]
  },
  {
    kind: "voicemail", speaker: "M",
    text: "Hi, Akiko, it's Bernard. I'm calling from the airport because my flight to Singapore has been delayed, and I won't be back in time for Thursday's training for the new sales staff. I know it's short notice, but would you be able to lead the session in my place? You've seen me give it twice, and all the slides are saved in the shared training folder. The only part that's changed is the section on our commission rates, which were updated last month. Diane in accounting can explain the new figures if you have questions. Please call me back before six tonight, since I'll be boarding after that. Thanks so much. I really appreciate it.",
    qs: [
      { q: "Why is the speaker calling?", o: ["To ask a colleague to lead a training session for him","To change a flight reservation","To request a sales report","To announce new commission rates"], a: 0, e: "would you be able to lead the session in my place? 請同事代他上訓練課。班機延誤只是原因，佣金比率是課程內容的細節。" },
      { q: "What does the speaker say has been updated?", o: ["A flight schedule","The location of some files","A list of new employees","Information about commissions"], a: 3, e: "the section on our commission rates, which were updated last month，更新的是佣金資訊。檔案只是說存放在共用資料夾，位置沒有變。" },
      { q: "What does the speaker ask the listener to do?", o: ["Meet him at the airport","Call him before he gets on a plane","E-mail the slides to Diane","Update the shared folder"], a: 1, e: "call me back before six tonight, since I'll be boarding after that，請她在他登機前回電。Diane 是可以請教的人，不是要寄投影片給她。" }
    ]
  },
  {
    kind: "talk", speaker: "W",
    text: "Good morning, and welcome to this session on our updated customer data policy. Over the next hour, we'll look at how the new rules affect the way you store and share customer information. The biggest change is that customer records can no longer be saved on personal devices or sent through regular e-mail. Instead, everything must stay in our secure client database. I know that sounds like extra work. But the database now lets you share a file with a colleague in two clicks. I'll show you how in a few minutes. At the end of the session, there's a short quiz, and you'll need to pass it to keep your access to the database. Don't worry, though. Everything on the quiz will be covered today.",
    qs: [
      { q: "What is the topic of the session?", o: ["Protecting customer information","Using personal devices at work","Writing professional e-mails","Improving customer satisfaction"], a: 0, e: "開頭 a session on our updated customer data policy，主題是客戶資料的保護規定。個人裝置和電子郵件是被禁止的存放方式，不是課程主題。" },
      { q: "Why does the speaker say, \"But the database now lets you share a file with a colleague in two clicks\"?", o: ["To explain why the database was replaced","To complain about a technical limitation","To suggest that a new rule will not be hard to follow","To ask listeners to share their files"], a: 2, e: "前一句承認 that sounds like extra work，接著說分享只要點兩下，意思是新規定其實不麻煩。她沒有要大家現在分享檔案。" },
      { q: "What will listeners have to do at the end of the session?", o: ["Change their passwords","Delete some files","Take a test","Sign an agreement"], a: 2, e: "there's a short quiz, and you'll need to pass it，結束時要考小測驗，quiz 換成 test。" }
    ]
  },
  {
    kind: "meeting", speaker: "M",
    text: "Good morning, everyone, and thanks for coming. Before we begin, I need to make a small change to the agenda you received yesterday. Our office manager, Leon, has to leave early for a meeting at the bank, so we'll start with the item he's responsible for, which is about how much we can spend on supplies next quarter. After Leon finishes, we'll go back to the original order. Also, please save any questions about the holiday schedule until the very end of the meeting. Martina is still confirming the dates with the head office, and she expects an answer before eleven. By then, I hope we'll be able to give you a final schedule. Okay, Leon, go ahead whenever you're ready.",
    graphic: {"kind":"list","title":"Staff Meeting Agenda","items":["1. Holiday schedule","2. New printer policy","3. Client feedback","4. Office supply budget"]},
    qs: [
      { q: "What is the speaker mainly doing?", o: ["Introducing a new office manager","Announcing a holiday schedule","Reviewing a bank statement","Explaining a change to a meeting plan"], a: 3, e: "開頭說 I need to make a small change to the agenda，他在說明會議議程的更動。Leon 不是新來的，銀行只是他要去開會的地方。" },
      { q: "Look at the graphic. Which item will be discussed first?", o: ["Holiday schedule","New printer policy","Office supply budget","Client feedback"], a: 2, e: "先討論 Leon 負責的項目，也就是 how much we can spend on supplies，對照議程是第 4 項辦公用品預算。原本排第一的假期安排被往後移。" },
      { q: "Why are listeners asked to wait with questions about the holiday schedule?", o: ["Martina has left for the day.","Some details have not been confirmed yet.","The head office is closed.","Leon will answer them by e-mail."], a: 1, e: "Martina is still confirming the dates with the head office，日期還沒確定。提早離開的是 Leon，不是 Martina。" }
    ]
  },
  {
    kind: "announcement", speaker: "W",
    text: "Hello, everyone. This is Grace Lin from technical services. This Saturday, we'll be replacing the office desk phones with a new internet-based phone system. On Monday morning, you'll find a headset on your desk, and calls will be answered through an application on your computer. Your extension numbers will stay the same, so there's no need to update your business cards or e-mail signatures. However, the system will be offline from Saturday at noon until Sunday evening. If you're expecting important calls this weekend, please give your contacts your mobile number in advance. A short video explaining the new application will be sent to you on Friday. Please watch it before Monday.",
    qs: [
      { q: "What is the announcement mainly about?", o: ["A new telephone system","A change to office hours","New business cards","A computer repair service"], a: 0, e: "replacing the office desk phones with a new internet-based phone system，主題是新的電話系統。名片是說「不需要更新」，是陷阱。" },
      { q: "What does the speaker say will remain the same?", o: ["The location of the desks","Employees' extension numbers","The weekend office hours","Employees' e-mail addresses"], a: 1, e: "Your extension numbers will stay the same，stay the same 換成 remain the same。電子郵件只提到簽名檔不用改，沒有說地址。" },
      { q: "What are listeners asked to do before Monday?", o: ["Test their headsets","Update their e-mail signatures","Install an application","Watch an instructional video"], a: 3, e: "星期五會寄說明新應用程式的短片，Please watch it before Monday。耳機星期一早上才會放在桌上，無法事先測試。" }
    ]
  },
  {
    kind: "talk", speaker: "M",
    text: "Good morning, team. Before the store opens, I want to tell you about our new uniforms. Starting next Monday, everyone working on the sales floor will wear a dark blue polo shirt with the company logo instead of the white shirts we have now. Each of you will get three shirts free of charge. They're in boxes in the back room, sorted by size, so please pick yours up before you leave today. If none of the sizes fit, write your name and size on the list next to the boxes, and we'll order one for you. You can still wear your own black pants or skirts. Also, please remember to wear your name tag every day. Customers have told us it makes it easier to ask for help.",
    qs: [
      { q: "Who most likely are the listeners?", o: ["Clothing designers","Shoppers","Store employees","Factory workers"], a: 2, e: "Before the store opens 加上 everyone working on the sales floor，聽眾是商店員工。雖然談的是衣服，但他們不是服裝設計師。" },
      { q: "What are listeners asked to do today?", o: ["Order new name tags","Measure customers","Collect some clothing","Clean the back room"], a: 2, e: "please pick yours up before you leave today，今天要去拿制服，pick up 換成 collect。後場只是放衣服的地方。" },
      { q: "According to the speaker, what have customers said about name tags?", o: ["They are too small to read.","They should include a photo.","They are not necessary.","They make staff easier to approach."], a: 3, e: "顧客說名牌 makes it easier to ask for help，比較容易向員工求助，也就是員工比較好親近。" }
    ]
  },
  {
    kind: "meeting", speaker: "W",
    text: "Okay, let's talk about what happens when the renovation of the fourth floor is finished next month. As many of you have heard, we won't be returning to assigned desks. Instead, the floor will have shared workstations that you reserve through an app, either the day before or that morning. Each person will also get a personal locker for storing documents and belongings. I know some of you have had the same desk for over ten years. Believe me, I've had mine for twelve. We'll also have four new quiet rooms for phone calls, which was the most common request in our last survey. Next Tuesday, the architect will be here to walk us through the floor plan, so please bring any questions then.",
    qs: [
      { q: "What is the main topic of the meeting?", o: ["The results of an employee survey","The hiring of an architect","A new way of using office space","A new policy on phone calls"], a: 2, e: "整修後 we won't be returning to assigned desks，改成預約共用工作站，主題是辦公空間的新使用方式。調查和建築師都只是附帶提到。" },
      { q: "What does the speaker mean when she says, \"Believe me, I've had mine for twelve\"?", o: ["She has worked there longer than anyone else.","She will keep her assigned desk.","She understands how the listeners feel.","She plans to retire soon."], a: 2, e: "前一句說有人用同一張桌子十年以上，她說自己用了十二年，表示她也要放棄座位、能體會大家的心情。並不是說她會保留自己的座位。" },
      { q: "What will happen next Tuesday?", o: ["Lockers will be distributed.","A layout will be explained.","The renovation will begin.","Employees will reserve desks."], a: 1, e: "the architect will be here to walk us through the floor plan，建築師會說明平面配置，floor plan 換成 layout。整修是下個月完成，不是星期二開始。" }
    ]
  },
  {
    kind: "announcement", speaker: "M",
    text: "Good afternoon. This is Henry Walsh from building operations. Starting Monday, our main employee parking lot will be closed for two weeks while it's repaved. During that time, staff will need to park in one of the other lots in the business park. I've attached a map and a chart to the e-mail I sent this morning. Please don't park in the lots marked for visitors or trucks, even if they look empty. Of the remaining lots, I'd suggest using the one with the shorter walk, since the other one fills up early with workers from the building next door. A shuttle van will also run between the lots and our entrance every fifteen minutes in the morning. Thanks for your patience while the work is being done.",
    graphic: {"kind":"table","title":"Parking During Repairs","headers":["Lot","For","Walk to Office"],"rows":[["Lot B","Visitors","2 minutes"],["Lot C","Employees","5 minutes"],["Lot D","Employees","9 minutes"],["Lot E","Trucks","4 minutes"]]},
    qs: [
      { q: "What is the purpose of the announcement?", o: ["To introduce an airport shuttle service","To welcome visitors to a business park","To give parking information during repair work","To announce a new delivery schedule"], a: 2, e: "主要員工停車場要 closed for two weeks while it's repaved，公告目的是說明施工期間的停車安排。接駁車只是配套措施。" },
      { q: "Look at the graphic. Which lot does the speaker recommend?", o: ["Lot B","Lot C","Lot D","Lot E"], a: 1, e: "排除訪客和卡車用的停車場後，剩下 C 和 D，他建議 the one with the shorter walk，看表格是步行五分鐘的 Lot C。Lot B 最近，但是訪客專用。" },
      { q: "What will be available in the mornings?", o: ["Free coffee","Reserved spaces for managers","Transportation to the building","Printed maps"], a: 2, e: "A shuttle van will also run ... every fifteen minutes in the morning，早上有接駁車到大樓。地圖是附在電子郵件裡，不是早上發放。" }
    ]
  },
  {
    kind: "instructions", speaker: "W",
    text: "Hi, everyone. I just want to take a minute to explain how the new printers work. From today, when you print something, it won't come out right away. Instead, your document will wait in the system until you tap your employee ID card on the printer's reader. This way, confidential papers won't be left sitting in the tray where anyone can see them. If you don't collect a document within twenty-four hours, it'll be deleted automatically. Also, the printers are set to print on both sides of the paper unless you change the setting. That should help us cut our paper use by about a third. If your card doesn't work with the reader, contact the help desk.",
    qs: [
      { q: "What is the speaker mainly explaining?", o: ["How to apply for an ID card","How to use new printers","How to recycle paper","How to contact the help desk"], a: 1, e: "第二句 explain how the new printers work，說明新印表機的用法。員工證和服務台都是使用過程中的細節。" },
      { q: "What happens if a document is not collected within a day?", o: ["It is sent by e-mail.","It is printed automatically.","It is placed in a tray.","It is removed from the system."], a: 3, e: "twenty-four hours 內沒領取 it'll be deleted automatically，deleted 換成 removed。automatically 這個字出現在原文，但說的是刪除不是列印。" },
      { q: "What is one benefit of the new printer setting?", o: ["Less paper will be used.","Printing will be faster.","Colors will be clearer.","Fewer printers will be needed."], a: 0, e: "雙面列印 should help us cut our paper use by about a third，好處是減少用紙。" }
    ]
  },
  {
    kind: "talk", speaker: "M",
    text: "Good afternoon, everyone. I'm excited to announce a new benefit for all full-time employees. Beginning in January, each of you will receive one paid day off per year to volunteer at a charity of your choice. You can use it to help at a food bank, clean up a park, or support any registered nonprofit organization. To request the day, simply fill out the form on the human resources page at least two weeks in advance and get approval from your supervisor. We also want to hear about your experiences. After your volunteer day, you're invited to write a short story about it for our company newsletter. Each month, we'll feature one of them. Our goal is to give back to the communities where we live and work.",
    qs: [
      { q: "What is the purpose of the talk?", o: ["To recruit volunteers for a park cleanup","To introduce a new employee benefit","To announce a charity fundraising event","To explain changes to a newsletter"], a: 1, e: "第二句 announce a new benefit for all full-time employees，目的是介紹新福利。清掃公園只是志工日可以做的例子之一。" },
      { q: "What must employees do to use the day off?", o: ["Work an extra weekend","Join a registered organization","Write a report for their supervisor","Submit a request ahead of time"], a: 3, e: "要 fill out the form ... at least two weeks in advance，就是提前提出申請。主管是要核准，不是要交報告給他。" },
      { q: "What are employees invited to do after their volunteer day?", o: ["Attend a company dinner","Nominate a charity for an award","Vote for the best story","Share their experience in a company publication"], a: 3, e: "you're invited to write a short story about it for our company newsletter，newsletter 換成 publication。每月刊登一篇，但沒有投票。" }
    ]
  },
  {
    kind: "meeting", speaker: "W",
    text: "Thanks for joining today's update on the website redesign. As you know, we originally planned to launch the new site on March first. Unfortunately, the photos for the product pages took longer than expected, so the design team is now about two weeks behind. To catch up, we've hired a freelance web designer, Tomasz, who'll start on Monday. He's worked with our online store platform before. I've asked Ji-ho to share the brand guidelines with him on his first day. Our new target date is March fifteenth. I'll send an updated timeline to everyone this afternoon, and please let me know right away if it affects any of your marketing plans.",
    qs: [
      { q: "What is the meeting mainly about?", o: ["The progress of a website project","The launch of a new product","A photography contest","The hiring of permanent staff"], a: 0, e: "第一句 today's update on the website redesign，談的是網站改版的進度。產品照片和新設計師都是進度落後的原因與對策。Tomasz 是自由接案，不是正職。" },
      { q: "What does the speaker imply when she says, \"He's worked with our online store platform before\"?", o: ["A new team member will be productive quickly.","The platform needs to be replaced.","Tomasz used to be a full-time employee.","The online store has had technical problems."], a: 0, e: "他用過這個平台，表示不需要太多時間適應，可以很快幫忙趕上進度。用過平台不代表他以前是公司員工。" },
      { q: "What will the speaker do this afternoon?", o: ["Meet with Tomasz","Distribute a revised schedule","Share some brand guidelines","Take product photos"], a: 1, e: "I'll send an updated timeline to everyone this afternoon，timeline 換成 schedule。品牌規範是 Ji-ho 要交給 Tomasz 的。" }
    ]
  },
  {
    kind: "talk", speaker: "W",
    text: "Good morning. As the new head of IT support, I'd like to share some numbers from last month. Our team received just over six hundred help desk requests, which is about fifty more than the month before. As you can see, password resets were the largest group, but that problem will soon disappear. Starting next week, you'll be able to reset your own password by answering security questions. So today I'd like to focus on the second biggest group of requests. Most of these can be solved in less than five minutes, so we're recording a series of short videos that explain the steps. They'll be posted on the intranet by the end of the month. If you have ideas for other topics we should cover, please send them to me directly.",
    graphic: {"kind":"bars","title":"Help Desk Requests by Type, Last Month","unit":"%","items":[["Password resets",34],["Printer problems",25],["Software installation",22],["Network issues",19]]},
    qs: [
      { q: "Who most likely is the speaker?", o: ["A building security guard","A video producer","A manager in a technology department","A software sales representative"], a: 2, e: "她說 As the new head of IT support，是資訊支援部門的主管。security 和 videos 都是後面出現的字，是陷阱。" },
      { q: "Look at the graphic. What will the new videos most likely be about?", o: ["Password resets","Printer problems","Software installation","Network issues"], a: 1, e: "影片針對 the second biggest group of requests，看圖第二大的是 Printer problems（25%）。密碼重設是最大宗，會改成自行重設，不用影片。" },
      { q: "What are listeners invited to do?", o: ["Answer some security questions","Attend a training session","Report problems in person","Suggest topics for future videos"], a: 3, e: "If you have ideas for other topics we should cover, please send them to me，邀請大家提供主題建議。回答安全問題是重設密碼的方法，不是她邀請大家做的事。" }
    ]
  },
  {
    kind: "voicemail", speaker: "W",
    text: "Hello, Mr. Fischer. This is Naomi Kerr from human resources at Altamont Engineering. I'm calling about your first day with us next week. Because the training room is being renovated, the new employee orientation has been moved from Monday to Tuesday, so please come in on Tuesday at nine instead. You'll spend the morning with me completing paperwork and getting your building pass, and you'll meet your team after lunch. Please bring a photo ID and your bank account details so we can set up your salary payments. Also, parking is free for your first week, but after that you'll need to buy a monthly permit. I'll explain the options when you arrive. We're looking forward to working with you.",
    qs: [
      { q: "Who most likely is the listener?", o: ["A newly hired employee","A building contractor","A bank representative","A parking attendant"], a: 0, e: "人資打來談 your first day with us next week，聽的人是即將到職的新員工。整修、銀行、停車都是後面出現的細節。" },
      { q: "Why has the orientation been rescheduled?", o: ["A manager will be away.","A room is being renovated.","Some paperwork is not ready.","A holiday falls on Monday."], a: 1, e: "Because the training room is being renovated，所以改期。文件手續是星期二早上要辦的事，不是改期原因。" },
      { q: "What does the speaker say about parking?", o: ["It is free for a limited time.","It must be reserved in advance.","It is located behind the building.","It is only available to managers."], a: 0, e: "parking is free for your first week，之後要買月租停車證，所以只有一段時間免費。" }
    ]
  },
  {
    kind: "announcement", speaker: "M",
    text: "Good morning, everyone. This is Daniel from the office services team with news about our new recycling program. Starting next week, the small trash cans under each desk will be removed. Instead, you'll find recycling stations at the end of every row, with separate bins for paper, plastic, cans, and general waste. Each bin has a picture on the lid showing what belongs inside. We know this means walking a few extra steps, but last year our office threw away almost two tons of material that could have been recycled. The stations will be emptied twice a day by the cleaning staff. And to make it fun, the department that recycles the most by the end of the quarter will win a catered lunch.",
    qs: [
      { q: "What is the main purpose of the announcement?", o: ["To introduce a recycling program","To announce a cleaning schedule","To describe new office furniture","To promote a catering company"], a: 0, e: "第一段就說 news about our new recycling program，目的是介紹回收計畫。清潔人員和外燴午餐都是後面的細節。" },
      { q: "What will be removed next week?", o: ["Individual waste containers","Recycling stations","Some office desks","Paper supplies"], a: 0, e: "the small trash cans under each desk will be removed，每張桌子下的垃圾桶要移走，trash cans 換成 waste containers。回收站是新增的，不是移走的。" },
      { q: "What will the winning department receive?", o: ["Extra vacation time","New desks","A free meal","A cash bonus"], a: 2, e: "回收最多的部門 will win a catered lunch，也就是一頓免費的餐點。" }
    ]
  }
]);
