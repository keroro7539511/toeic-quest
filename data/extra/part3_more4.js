// Part 3 追加練習（第 4 批）：25 組對話（p3:50–p3:74）
window.PART3.push(...[
  {
    lines: [
      ["W","Hi, this is Ingrid Larsen from the legal department. I just got back from two weeks of vacation, and I can't log in to my computer. It says my account is locked."],
      ["M","Let me take a look. Ah, I see. Your password expired while you were away, and the system locked your account after three failed attempts."],
      ["W","That explains it. Can you unlock it? I have a client call at eleven, and I need my files before then."],
      ["M","Sure. I'm sending a temporary code to the mobile number in your profile. Use it to log in, and then you'll be asked to create a new password."],
    ],
    qs: [
      { q: "Who most likely is the man?", o: ["A legal assistant", "A computer support technician", "A security guard", "A client of the woman"], a: 1, e: "男子查看帳號被鎖的原因、幫忙解鎖並寄送驗證碼 → 是電腦技術支援人員。legal 是女子的部門，「A legal assistant」是同字陷阱。" },
      { q: "What caused the woman's problem?", o: ["She forgot her user name", "Her computer was damaged", "Her password was no longer valid", "The network was down"], a: 2, e: "男子說 Your password expired → 密碼過期，被改寫成 no longer valid（不再有效）。其他選項對話中都沒提到。" },
      { q: "What will the woman receive?", o: ["A new computer", "A code on her mobile phone", "A list of client files", "A call from her manager"], a: 1, e: "男子說 I'm sending a temporary code to the mobile number → 她會在手機上收到一組驗證碼。client 和 files 有出現，但不是她要收到的東西。" },
    ],
  },
  {
    lines: [
      ["M","Priya, I'm trying to book a room for the budget review with the regional managers next Wednesday. There'll be twelve of us."],
      ["W","Two of the managers are joining from Toronto, right? Then you'll need a room with video conferencing equipment."],
      ["M","Good point. The Cedar Room has it, but I think it's too small for our group."],
      ["W","Right. And the room on the third floor is being repainted all next week, so that one's out too."],
      ["M","Okay, then I'll reserve the remaining one now and send out the invitation this afternoon."],
    ],
    graphic: { "kind": "table", "title": "Meeting Rooms", "headers": ["Room", "Floor", "Seats", "Video Conferencing"], "rows": [["Cedar Room", "2", "8", "Yes"],["Maple Room", "2", "14", "No"],["Birch Room", "3", "16", "Yes"],["Willow Room", "4", "20", "Yes"]] },
    qs: [
      { q: "What is the man preparing for?", o: ["A training session for new managers", "A business trip to Toronto", "A meeting about finances", "An office renovation"], a: 2, e: "男子說 the budget review with the regional managers → 預算檢討會，被改寫成「關於財務的會議」。Toronto 和 repainted 都有提到，但不是他在準備的事。" },
      { q: "Look at the graphic. Which room will the man most likely reserve?", o: ["Cedar Room", "Maple Room", "Birch Room", "Willow Room"], a: 3, e: "需要視訊設備 → 排除沒有設備的 Maple；Cedar 太小；三樓的 Birch 在重新粉刷 → 剩下 Willow Room。" },
      { q: "What will the man do this afternoon?", o: ["Visit the third floor", "Test some video equipment", "Notify participants about a meeting", "Call the managers in Toronto"], a: 2, e: "男子說 send out the invitation this afternoon → 寄出會議邀請，即通知與會者。打電話給多倫多的經理是「提到但不是答案」的陷阱。" },
    ],
  },
  {
    lines: [
      ["W","Thanks for coming, Tomás and Kwame. Our summer interns start on June third, and I'd like the two of you to help run their orientation."],
      ["M","Happy to help. Last year the interns said the orientation was mostly lectures. Maybe we could make it more interactive this time."],
      ["M2","What if we split them into small teams and have each team solve a real problem from one of our departments?"],
      ["W","I like that. Could you each ask your department heads for a short project the interns could work on?"],
      ["M","Sure. I'll talk to the engineering director today."],
      ["M2","And I'll check with customer service. I'll let you know by Friday."],
    ],
    qs: [
      { q: "What are the speakers planning?", o: ["A department reorganization", "An introductory program for interns", "A customer service workshop", "A recruitment fair"], a: 1, e: "女子請兩人協助實習生的 orientation → 實習生的入門說明活動。customer service 是後面提到的部門，不是主題。" },
      { q: "What problem with last year's event is mentioned?", o: ["It was too short", "It was held in a small room", "It started too late", "It involved mostly listening to presentations"], a: 3, e: "男子說 the orientation was mostly lectures → 大多在聽講，被改寫成「主要是聽簡報」。其他選項都沒提到。" },
      { q: "What does the woman ask the men to do?", o: ["Lead the small teams", "Write an event schedule", "Ask supervisors for suitable assignments", "Interview some applicants"], a: 2, e: "女子說 ask your department heads for a short project → 向主管要適合的任務。department heads → supervisors、project → assignments 都是換句話說。" },
    ],
  },
  {
    lines: [
      ["M","Hi, Mariko. I got a notice that my expense report from the Hamburg trip was sent back. Do you know why?"],
      ["W","Let me see. Your hotel and meal costs are fine, but there's no receipt for the taxi from the airport. That was eighty-five euros."],
      ["M","The driver only took cash, and his receipt printer was broken. I wrote the amount down myself, though."],
      ["W","Well, the policy says anything over fifty euros needs a receipt."],
      ["M","Hmm. Is there anything I can do?"],
      ["W","You can fill out a missing receipt form and have your manager sign it. Then resubmit the report through the portal."],
    ],
    qs: [
      { q: "What is the conversation mainly about?", o: ["A travel expense claim", "A hotel reservation", "A complaint about a taxi company", "A new accounting system"], a: 0, e: "男子的 expense report from the Hamburg trip 被退回 → 主題是出差費用報帳。taxi 和 hotel 都有出現，但只是報帳內容的一部分。" },
      { q: "What does the woman imply when she says, \"the policy says anything over fifty euros needs a receipt\"?", o: ["The man spent too much money", "The man's handwritten record is not enough", "The taxi fare was higher than usual", "The policy will change soon"], a: 1, e: "男子說他自己有記下金額，女子回應規定超過五十歐元要收據 → 暗示他自己寫的紀錄不夠。她並不是說他花太多錢。" },
      { q: "What does the woman suggest the man do?", o: ["Submit a different document with a supervisor's signature", "Contact the taxi driver", "Pay for the taxi himself", "Speak to the finance director"], a: 0, e: "女子說填 missing receipt form 並 have your manager sign it → 交另一份有主管簽名的文件。manager 被改寫成 supervisor。" },
    ],
  },
  {
    lines: [
      ["W","Hello, is this Mr. Haddad? My name is Clara Benson. I'm a recruiter at Northgate Pharmaceuticals. Daniela Ruiz listed you as a reference."],
      ["M","Yes, I was Daniela's supervisor at Corwin Labs for about four years. What would you like to know?"],
      ["W","She's applying for a quality control manager position. Could you tell me about her ability to lead a team?"],
      ["M","She's excellent. When our lab manager left, Daniela took over his team of six for almost a year, and our error rate actually dropped during that time."],
      ["W","That's very helpful. Would you mind if I e-mailed you a short questionnaire as well? It only takes about ten minutes."],
      ["M","Not at all. I'll fill it out this evening."],
    ],
    qs: [
      { q: "Why is the woman calling?", o: ["To learn about a candidate's past work", "To schedule a job interview", "To offer the man a position", "To order some lab equipment"], a: 0, e: "女子是招募人員，打給應徵者列的 reference（推薦人）→ 了解應徵者過去的工作表現。position 有出現，但不是要給男子的。" },
      { q: "What does the man say about Daniela?", o: ["She trained new lab technicians", "She used to work as a recruiter", "She led a group after a manager left", "She developed a successful product"], a: 2, e: "男子說經理離職時 Daniela took over his team of six → 經理離開後由她帶領團隊。recruiter 是女子的身分，屬於混淆陷阱。" },
      { q: "What does the man agree to do?", o: ["Answer some written questions", "Meet the woman in person", "Call Daniela this evening", "Write a letter of recommendation"], a: 0, e: "女子要寄 questionnaire，男子說 I'll fill it out → 回答書面問題。this evening 有出現，但他不是要打給 Daniela。" },
    ],
  },
  {
    lines: [
      ["W","Hyun-woo, I need to schedule your annual performance review this week. Does Thursday work for you?"],
      ["M","Thursday's fine. But I have a dentist appointment that morning, so I won't be in until around noon."],
      ["W","No problem. I'd rather not do it right before the department meeting, though. These reviews usually run a little long."],
      ["M","That makes sense. Should I prepare anything?"],
      ["W","Yes, please fill out the self-evaluation form and send it to me a day before. That way I'll have time to read it."],
    ],
    graphic: { "kind": "table", "title": "Thursday Calendar: Hyun-woo Kang", "headers": ["Time", "Event"], "rows": [["9:00 A.M.", "Team check-in"],["10:00 A.M.", "Open"],["11:30 A.M.", "Vendor call"],["1:00 P.M.", "Open"],["3:00 P.M.", "Open"],["4:30 P.M.", "Department meeting"]] },
    qs: [
      { q: "What is the purpose of the meeting the woman wants to schedule?", o: ["To discuss a vendor contract", "To plan a department meeting", "To assess the man's job performance", "To interview a job candidate"], a: 2, e: "女子說 your annual performance review → 評估男子的工作表現。vendor 與 department meeting 都是行事曆上的項目，不是這次會議的目的。" },
      { q: "Look at the graphic. When will the review most likely take place?", o: ["10:00 A.M.", "11:30 A.M.", "1:00 P.M.", "3:00 P.M."], a: 2, e: "男子早上看牙醫、中午才進公司 → 排除 10:00 A.M.；女子不想排在部門會議（4:30 P.M.）正前方 → 排除 3:00 P.M.，所以是 1:00 P.M.。" },
      { q: "What does the woman ask the man to do?", o: ["Arrive early on Thursday", "Reschedule his dental appointment", "Read a report before the meeting", "Send her a completed document in advance"], a: 3, e: "女子請他填好 self-evaluation form 並 send it to me a day before → 事先寄回填好的文件。要讀資料的是女子自己，不是男子。" },
    ],
  },
  {
    lines: [
      ["M","Hi, I'm calling from the sales team. The battery in my laptop seems to be swelling. The case won't even close properly now."],
      ["W","Please stop using it and unplug it right away. A swollen battery can be dangerous."],
      ["M","Okay. But I'm leaving on Monday to visit a client in Osaka, so I'll need a computer."],
      ["W","We have replacement laptops in stock. I can have one set up for you by Thursday. Just make sure your files are saved to the cloud drive before you hand in the old one."],
    ],
    qs: [
      { q: "What problem does the man report?", o: ["A screen is cracked", "A computer part is physically damaged", "A charger is missing", "A file was deleted"], a: 1, e: "男子說筆電電池 swelling、外殼蓋不起來 → 零件有實體損壞。螢幕、充電器都沒提到。" },
      { q: "Why does the man need a computer soon?", o: ["He is giving a training session", "He is starting a new job", "He has a deadline on Thursday", "He is traveling to meet a client"], a: 3, e: "男子說 I'm leaving on Monday to visit a client in Osaka → 出差見客戶。Thursday 是新電腦設定好的時間，不是截止日。" },
      { q: "What does the woman tell the man to do?", o: ["Buy a new battery", "Bring his laptop to Osaka", "Call the manufacturer", "Store his files online"], a: 3, e: "女子說 make sure your files are saved to the cloud drive → 把檔案存到線上（雲端）。cloud drive 被改寫成 online。" },
    ],
  },
  {
    lines: [
      ["W","Okay, the Riverside University career fair is next Tuesday. Hamid, did the banner and brochures arrive?"],
      ["M","The brochures did, but the printer said the banner won't be ready until Wednesday."],
      ["W2","That's all right. We can use the one from last year's fair. It's still in good condition, and our logo hasn't changed."],
      ["W","Good idea, Leila. Now, we'll probably get a lot of students asking about our software engineering positions. Hamid, could you bring someone from that team to answer technical questions?"],
      ["M","Sure. I'll ask Oscar. He graduated from Riverside, so the students might relate to him."],
    ],
    qs: [
      { q: "What event are the speakers preparing for?", o: ["A recruiting event at a school", "A software product launch", "A graduation ceremony", "A printing trade show"], a: 0, e: "女子說 the Riverside University career fair → 在大學辦的徵才活動。graduated 和 printer 都有出現，是同字陷阱。" },
      { q: "What does Leila suggest?", o: ["Ordering from a different printer", "Redesigning the company logo", "Using an item from a previous event", "Postponing the fair"], a: 2, e: "Leila 說 We can use the one from last year's fair → 用之前活動留下的布條。她提到 logo 沒變，不是要重新設計。" },
      { q: "Why does the man mention that Oscar graduated from Riverside?", o: ["Students may feel connected to him", "Oscar knows the event organizers", "Oscar can give directions on campus", "Oscar wants to see his former professors"], a: 0, e: "男子說 so the students might relate to him → 學生可能對他有親切感。relate to 被改寫成 feel connected to。" },
    ],
  },
  {
    lines: [
      ["M","Ana, we got an alert this morning. The shared drive is ninety-five percent full."],
      ["W","Already? We just upgraded it last year. Which team is using the most space?"],
      ["M","Well, the design team has the most, but they need those large image files for current projects. The team with the second-largest share has years of old videos from past campaigns."],
      ["W","Then let's start there. Could you ask them to move anything older than two years to the archive server?"],
      ["M","Sure. I'll send their team leader a message right after lunch."],
    ],
    graphic: { "kind": "bars", "title": "Shared Drive Usage by Team", "unit": "GB", "items": [["Design",420],["Marketing",310],["Finance",150],["Sales",90]] },
    qs: [
      { q: "What problem are the speakers discussing?", o: ["A server has stopped working", "Some files were deleted by mistake", "An upgrade has been delayed", "Storage space is nearly used up"], a: 3, e: "男子說 The shared drive is ninety-five percent full → 儲存空間快用完了。upgraded 有出現，但說的是去年已經升級過。" },
      { q: "Look at the graphic. Which team will the man contact?", o: ["Design", "Finance", "Sales", "Marketing"], a: 3, e: "要聯絡的是用量「第二大」、存了舊宣傳影片的團隊 → 圖中第二高的是 Marketing。Design 用最多，但他們的檔案還需要用。" },
      { q: "When will the man contact the team?", o: ["Right now", "Tomorrow morning", "At the end of the week", "After his lunch break"], a: 3, e: "男子說 right after lunch → 午休之後。right 這個字出現在原文，「Right now」是同字陷阱。" },
    ],
  },
  {
    lines: [
      ["W","Gustavo, are we still having the staff meeting in the large conference room on Thursday?"],
      ["M","I was planning to. Why?"],
      ["W","Half the team is at the trade show in Lisbon this week."],
      ["M","Oh, right. I forgot about that. Then let's hold it online so everyone can join from wherever they are."],
      ["W","That should work. I'll update the calendar invitation with a video link."],
      ["M","Thanks. And let's keep it to thirty minutes. The people in Lisbon will be busy at the booth."],
    ],
    qs: [
      { q: "What are the speakers mainly discussing?", o: ["The design of a trade show booth", "Travel arrangements for Lisbon", "A regular team meeting", "The renovation of a conference room"], a: 2, e: "兩人在討論星期四的 staff meeting 要怎麼開 → 例行團隊會議。Lisbon、booth 都有出現，但只是背景。" },
      { q: "Why does the woman say, \"Half the team is at the trade show in Lisbon this week\"?", o: ["To indicate that many colleagues will not be in the office", "To request funding for a trip", "To explain why sales have increased", "To suggest that the man go to Lisbon"], a: 0, e: "男子問「為什麼」要改，她回答一半的人在里斯本 → 暗示很多同事不在辦公室，沒辦法在會議室開會。男子接著才改成線上會議。" },
      { q: "What does the man ask for?", o: ["A brief meeting", "A larger room", "A recording of the meeting", "A summary of the trade show"], a: 0, e: "男子說 let's keep it to thirty minutes → 會議要簡短。thirty minutes 被改寫成 brief。" },
    ],
  },
  {
    lines: [
      ["M","Ms. Okonkwo, do you have a minute? I wanted to ask about changing my work hours."],
      ["W","Of course, Ravi. What did you have in mind?"],
      ["M","My daughter starts at a new school next month, and I need to pick her up at three thirty. Could I work from seven to three thirty instead of nine to five thirty?"],
      ["W","I don't see a problem with that, as long as someone covers the phones until five thirty. Talk to Sun-hee. She might be willing to switch shifts with you."],
      ["M","Thanks, I'll ask her today. Should I submit anything in writing?"],
      ["W","Yes, fill out a schedule change request in the HR system, and I'll approve it."],
    ],
    qs: [
      { q: "What does the man want to do?", o: ["Take a vacation", "Work from home", "Transfer to another team", "Start and finish work earlier"], a: 3, e: "男子想從九點到五點半改成七點到三點半 → 提早上下班。其他選項都沒提到。" },
      { q: "Why does the man make the request?", o: ["He is taking an evening class", "He needs to collect his child from school", "He has a long commute", "He is starting a second job"], a: 1, e: "男子說 I need to pick her up at three thirty → 要去學校接女兒。pick up 被改寫成 collect。" },
      { q: "What does the woman tell the man to do?", o: ["Speak with the HR manager", "Answer the phones in the afternoon", "Enter a request in a computer system", "Find a new school for his daughter"], a: 2, e: "女子說 fill out a schedule change request in the HR system → 在系統裡提出申請。HR 有出現，但不是要去找人資經理談。" },
    ],
  },
  {
    lines: [
      ["W","Felix, our TaskFlow subscription renews at the end of the month. Should we stay with the same plan?"],
      ["M","Our department has grown to thirty-two people, so the current plan doesn't cover everyone anymore."],
      ["W","Right. I was looking at the next plan up. It's quite a bit more expensive, though."],
      ["M","It's still under our budget of four hundred dollars a month. And we'd get a lot more storage for our design files."],
      ["W","Okay. I'll need approval from Ms. Duarte before I upgrade. I'll forward her the pricing page."],
    ],
    graphic: { "kind": "table", "title": "TaskFlow Subscription Plans", "headers": ["Plan", "Maximum Users", "Monthly Price", "File Storage"], "rows": [["Starter", "10", "$90", "50 GB"],["Team", "25", "$200", "200 GB"],["Business", "50", "$380", "1 TB"],["Enterprise", "Unlimited", "$650", "Unlimited"]] },
    qs: [
      { q: "What are the speakers discussing?", o: ["Hiring more staff", "Moving to a new office", "Choosing a service plan", "Designing a Web page"], a: 2, e: "兩人在討論 TaskFlow 訂閱要選哪個 plan → 選擇服務方案。部門人數增加只是原因，不是在討論招人。" },
      { q: "Look at the graphic. How much will the department most likely pay per month?", o: ["$380", "$90", "$200", "$650"], a: 0, e: "三十二人已超過目前方案的上限 → 目前是 Team（25 人）；next plan up 是 Business，月費 $380，也在四百美元預算內。$650 超過預算。" },
      { q: "What will the woman do next?", o: ["Share some prices with a supervisor", "Cancel the subscription", "Call the software company", "Delete some old design files"], a: 0, e: "女子說 I'll forward her the pricing page → 把價格資訊轉給需要核准的主管 Ms. Duarte。design files 有出現，但沒說要刪除。" },
    ],
  },
  {
    lines: [
      ["W","Hi, Mr. Svensson. I'm Naomi from internal communications. I'm writing an article for this month's company newsletter about our volunteer program, and I heard you organized the riverbank cleanup."],
      ["M","That's right. About forty employees joined us last Saturday. We collected more than two hundred bags of trash."],
      ["W","That's impressive. Would it be possible to include some photos with the article?"],
      ["M","Sure. One of the volunteers took a lot of pictures. I'll ask her to send you the best ones."],
      ["W","Wonderful. The newsletter goes out on the fifteenth, so I'd need them by the tenth."],
    ],
    qs: [
      { q: "Why is the woman talking to the man?", o: ["To invite him to a volunteer event", "To collect material for a publication", "To thank him for a donation", "To ask him to join her department"], a: 1, e: "女子說她在為 company newsletter 寫文章，來問淨灘的事 → 為刊物蒐集素材。volunteer 有出現，但她不是要邀他參加活動。" },
      { q: "What did the man do recently?", o: ["He took photos for the newsletter", "He wrote an article", "He recruited new employees", "He organized an environmental activity"], a: 3, e: "男子籌辦了 riverbank cleanup → 環保清潔活動。照片是另一位志工拍的，文章是女子寫的，都是張冠李戴的陷阱。" },
      { q: "What does the woman need by the tenth?", o: ["A list of volunteers", "A signed form", "A draft of the article", "Some images"], a: 3, e: "女子要照片，並說 I'd need them by the tenth → 十號前需要照片。photos 被改寫成 images；十五號是刊物發行日。" },
    ],
  },
  {
    lines: [
      ["M","Hello, Ms. Mbeki. This is Adrian from TalentBridge Staffing. I've sent you a shortlist of five candidates for your senior accountant opening."],
      ["W","Thanks, Adrian. I looked at the list this morning. They all have strong backgrounds, but none of them mention any experience with international tax."],
      ["M","I see. That wasn't in the original job description, though."],
      ["W","You're right, and that's my fault. We just opened an office in Singapore, so it's suddenly become a priority."],
      ["M","Understood. I'll revise the search and get back to you with new profiles by next Wednesday."],
    ],
    qs: [
      { q: "Who most likely is the man?", o: ["An accountant", "A recruitment agent", "A tax advisor", "A job applicant"], a: 1, e: "男子來自 TalentBridge Staffing，寄候選人名單給客戶 → 人力仲介。accountant 和 tax 是職缺內容，屬於「提到但不是答案」。" },
      { q: "What does the man imply when he says, \"That wasn't in the original job description, though\"?", o: ["He wants to rewrite the job description", "He was not told about the requirement earlier", "The candidates are not qualified for the job", "The position has already been filled"], a: 1, e: "女子嫌候選人沒有國際稅務經驗，男子說原本的職務說明沒寫 → 暗示他事先不知道有這項要求。女子接著也承認是她的疏失。" },
      { q: "What does the woman say about her company?", o: ["It is moving its headquarters", "It changed its tax policy", "It recently expanded overseas", "It is merging with another firm"], a: 2, e: "女子說 We just opened an office in Singapore → 最近拓展到海外。opened an office 被改寫成 expanded overseas。" },
    ],
  },
  {
    lines: [
      ["W","Excuse me, my ID badge isn't working. The gate keeps beeping and won't let me through."],
      ["M","Let me check it. Hmm, it looks like it expired yesterday. Badges have to be renewed every two years."],
      ["W","Oh, I didn't know that. I have a meeting on the fifth floor in ten minutes."],
      ["M","I can give you a visitor pass for today. Then tomorrow, please go to the security office on the first floor, and they'll print you a new badge. Just bring a photo ID."],
    ],
    qs: [
      { q: "Where most likely are the speakers?", o: ["In a parking garage", "At a building entrance", "On the fifth floor", "In a photo studio"], a: 1, e: "女子的識別證刷不過 gate，男子給她訪客通行證 → 在大樓入口。fifth floor 是她要去開會的地方，photo 是同字陷阱。" },
      { q: "Why isn't the woman's badge working?", o: ["It was damaged", "It is out of date", "It belongs to someone else", "The gate is broken"], a: 1, e: "男子說 it expired yesterday → 過期了，被改寫成 out of date。" },
      { q: "What should the woman bring tomorrow?", o: ["Proof of identity", "A visitor pass", "A completed form", "Her meeting notes"], a: 0, e: "男子說 Just bring a photo ID → 帶身分證明文件。visitor pass 是今天拿到的東西，不是明天要帶的。" },
    ],
  },
  {
    lines: [
      ["M","Hi, Yasmin, Elena. Thanks for stopping by. I wanted to tell you about our new mentorship program. We're pairing experienced staff with employees who joined in the last year."],
      ["W","That sounds great. I've been here eight years, so I'd be happy to be a mentor."],
      ["W2","And I just joined in March, so I'd love to have one. How often would we meet?"],
      ["M","Once every two weeks, for about an hour during work hours. All the managers have already agreed to it."],
      ["W2","Perfect. How do we sign up?"],
      ["M","There's a short form on the company intranet. The deadline is next Friday, and pairs will be announced at the beginning of next month."],
    ],
    qs: [
      { q: "What is the man mainly talking about?", o: ["A management training course", "A change in hiring policy", "A company anniversary event", "A new mentoring initiative"], a: 3, e: "男子說 our new mentorship program → 新的導師計畫，program 被改寫成 initiative。managers 有出現，但不是主管訓練課程。" },
      { q: "What is mentioned about the meetings?", o: ["They are held online", "They happen every week", "They take place during the workday", "They last half a day"], a: 2, e: "男子說 for about an hour during work hours → 在上班時間進行。頻率是每兩週一次，不是每週，屬於只對一半的陷阱。" },
      { q: "According to the man, what will happen at the beginning of next month?", o: ["Application forms will be due", "Managers will be evaluated", "Participants will learn who they are matched with", "The program will end"], a: 2, e: "男子說 pairs will be announced at the beginning of next month → 公布配對結果。報名截止是下週五，不是下個月初。" },
    ],
  },
  {
    lines: [
      ["W","Mohammed, the board wants the quarterly sales report on Monday. How's it coming along?"],
      ["M","Most of it is done. But the Seoul office hasn't sent their numbers yet."],
      ["W","Hmm, they're usually so quick. Did something happen?"],
      ["M","They just switched to a new accounting system, and everything is taking longer than expected. Their manager told me Friday at the earliest."],
      ["W","That's cutting it close. Let's do this. Finish everything else today, and leave a space for Seoul. I'll let the board know the final figures might come a day late."],
    ],
    qs: [
      { q: "What is the man working on?", o: ["A board meeting agenda", "A summary of recent sales", "A new accounting system", "A budget for the Seoul office"], a: 1, e: "女子問 the quarterly sales report 的進度 → 男子在做季度銷售報告。accounting system 是首爾辦公室換的東西，不是他的工作。" },
      { q: "Why does the man say, \"the Seoul office hasn't sent their numbers yet\"?", o: ["To ask the woman to visit Seoul", "To complain about a new manager", "To explain why a task is incomplete", "To point out an error in the data"], a: 2, e: "女子問進度，他說大部分完成，「但」首爾還沒交數字 → 說明報告為什麼還沒完成。" },
      { q: "What will the woman do?", o: ["Call the manager in Seoul", "Install some accounting software", "Tell some executives about a possible delay", "Finish the report herself"], a: 2, e: "女子說 I'll let the board know the final figures might come a day late → 告知董事會可能延遲。board 被改寫成 executives。" },
    ],
  },
  {
    lines: [
      ["M","Did you see the memo about the new purchasing portal? Starting Monday, all orders for office equipment have to go through it."],
      ["W","I did. Actually, I need to order new chairs for the reception area. Do I still send the request to Ms. Ferraro?"],
      ["M","That depends on the total. How much will it be?"],
      ["W","Eight chairs at about three hundred dollars each, so roughly two thousand four hundred dollars."],
      ["M","Then it goes to someone else now. But the portal will send it to the right person automatically. You just enter the details."],
    ],
    graphic: { "kind": "table", "title": "Purchase Approval Levels", "headers": ["Order Amount", "Approved By"], "rows": [["Under $500", "Team leader"],["$500 to $2,000", "Department manager"],["$2,001 to $10,000", "Finance director"],["Over $10,000", "Chief operating officer"]] },
    qs: [
      { q: "What change is the man talking about?", o: ["A new office supplier", "A new online system for purchases", "A redesign of the reception area", "An increase in a budget"], a: 1, e: "男子說 the new purchasing portal，所有訂單都要透過它 → 新的線上採購系統。reception area 是女子要買椅子的地方。" },
      { q: "What does the woman want to buy?", o: ["Seating", "Computers", "Paper supplies", "Decorations"], a: 0, e: "女子說 order new chairs → 椅子，被改寫成 seating（座椅）。這是典型的上位詞換句話說。" },
      { q: "Look at the graphic. Who will most likely approve the woman's order?", o: ["Team leader", "Finance director", "Department manager", "Chief operating officer"], a: 1, e: "八張椅子約兩千四百美元，落在 $2,001 to $10,000 → 由 Finance director 核准。男子說 it goes to someone else now，表示不是她原本找的人。" },
    ],
  },
  {
    lines: [
      ["W","Hi, this is Beatriz in the Madrid office. Since this morning's software update, nobody in my meetings can hear me on video calls."],
      ["M","Several people have reported the same thing. The update changed the default microphone setting. Are you using a headset?"],
      ["W","Yes, a wireless one."],
      ["M","Okay. Go to the audio settings and select your headset from the microphone list. Right now it's probably set to the laptop's built-in microphone."],
      ["W","Let me try. Yes, that worked. Thanks!"],
      ["M","Great. We're sending a company-wide e-mail with instructions this afternoon, so others can fix it themselves."],
    ],
    qs: [
      { q: "What problem does the woman have?", o: ["Other people cannot hear her", "Her video keeps freezing", "Her headset battery is empty", "She cannot install an update"], a: 0, e: "女子說 nobody in my meetings can hear me → 別人聽不到她的聲音。update 有出現，但已經裝好了，問題是更新造成的。" },
      { q: "According to the man, what caused the problem?", o: ["Her headset was broken", "An update changed a setting", "The internet connection was slow", "Her laptop was too old"], a: 1, e: "男子說 The update changed the default microphone setting → 更新改了設定。耳機本身沒壞，選對之後就正常了。" },
      { q: "What will happen this afternoon?", o: ["Employees will receive a guide by e-mail", "A technician will visit the Madrid office", "The software will be updated again", "New headsets will be distributed"], a: 0, e: "男子說 sending a company-wide e-mail with instructions this afternoon → 員工會收到說明郵件。instructions 被改寫成 guide。" },
    ],
  },
  {
    lines: [
      ["M","Hi, Chloe. I'm putting together the lunch-and-learn schedule for March. I was hoping you could lead the session on data visualization, since you made those great charts for the annual report."],
      ["W","I'd be glad to. But I'll be at a training course in Dublin that week."],
      ["M","Oh, then we could switch it with the session on the eleventh. Viktor is giving that one, and he's flexible."],
      ["W","That would work. How long should the session be?"],
      ["M","About forty-five minutes. We'll provide sandwiches, so people can eat while you talk."],
    ],
    graphic: { "kind": "table", "title": "Lunch-and-Learn Sessions: March", "headers": ["Date", "Topic"], "rows": [["March 4", "Time Management"],["March 11", "Public Speaking"],["March 18", "Data Visualization"],["March 25", "Negotiation Skills"]] },
    qs: [
      { q: "Why does the man ask the woman to lead a session?", o: ["She has done excellent work with charts", "She recently returned from Dublin", "She organized last year's sessions", "She works as a professional trainer"], a: 0, e: "男子說 since you made those great charts for the annual report → 她做的圖表很出色。Dublin 是她之後要去的地方，不是剛回來。" },
      { q: "Look at the graphic. On which date will the woman most likely lead a session?", o: ["March 4", "March 18", "March 11", "March 25"], a: 2, e: "資料視覺化原本排在 March 18，但她那週不在，男子提議跟 the session on the eleventh 對調 → March 11。只看圖會誤選 March 18。" },
      { q: "What does the man say will be provided?", o: ["A projector", "A meal", "Printed handouts", "Training certificates"], a: 1, e: "男子說 We'll provide sandwiches → 提供餐點，sandwiches 被改寫成 a meal。" },
    ],
  },
  {
    lines: [
      ["M","Hi, I'm Lukas Brandt. Today's my first day in the marketing department. I was told to check in here."],
      ["W","Welcome, Lukas. I'm Grace from human resources. You're a little early, actually. Orientation doesn't start until nine thirty."],
      ["M","Oh, sorry. I wanted to make sure I didn't get lost."],
      ["W","No problem at all. The coffee in the break room is free, by the way."],
      ["M","Thanks. I'll get some. Should I come back here afterward?"],
      ["W","Yes. And while you're waiting, could you look over these benefits documents? We'll go through them together at orientation."],
    ],
    qs: [
      { q: "Who most likely is the woman?", o: ["A marketing manager", "A café worker", "A new employee", "A human resources staff member"], a: 3, e: "女子說 I'm Grace from human resources → 人資部員工。marketing 是男子的部門，coffee 會讓人誤選咖啡店員。" },
      { q: "What does the woman imply when she says, \"The coffee in the break room is free, by the way\"?", o: ["The break room is being cleaned", "The company has just changed a policy", "The man must pay for his lunch", "The man can relax while he waits"], a: 3, e: "男子早到、還要等到九點半，女子提到休息室咖啡免費 → 暗示他可以先去喝杯咖啡、放輕鬆等。男子也回答 I'll get some。" },
      { q: "What does the woman ask the man to do?", o: ["Sign an employment contract", "Find his new desk", "Meet his manager", "Read some paperwork"], a: 3, e: "女子說 could you look over these benefits documents → 先閱讀文件。look over → read、documents → paperwork。" },
    ],
  },
  {
    lines: [
      ["W","Simon, as you know, I'm starting my parental leave next Friday. I'll be away for four months."],
      ["M","Right. Congratulations again! Is there anything you need me to take over?"],
      ["W","Yes. Could you handle the weekly shipping reports for the Halvorsen account? I'll show you how to run them on Monday."],
      ["M","Sure. What about the client calls?"],
      ["W","Alicia will handle those. She already knows the client well. And I'll set up an automatic reply on my e-mail directing people to both of you."],
    ],
    qs: [
      { q: "Why will the woman be away?", o: ["She is taking time off to care for a baby", "She is going on a business trip", "She is transferring to another office", "She is attending a training course"], a: 0, e: "女子說 I'm starting my parental leave → 請育嬰假照顧小孩。其他選項都沒有提到。" },
      { q: "What does the woman ask the man to do?", o: ["Call a client every week", "Prepare some regular reports", "Train a coworker named Alicia", "Visit a shipping warehouse"], a: 1, e: "女子請他 handle the weekly shipping reports → 負責定期報告，weekly 被改寫成 regular。客戶電話是 Alicia 負責。" },
      { q: "What will the woman do before she leaves?", o: ["Introduce the man to a client", "Arrange an automatic e-mail message", "Hire a temporary worker", "Write a training manual"], a: 1, e: "女子說 I'll set up an automatic reply on my e-mail → 設定自動回覆郵件。set up 被改寫成 arrange。" },
    ],
  },
  {
    lines: [
      ["M","So, the deadline for the company's innovation challenge is in two weeks. Have you two decided on an idea for our team?"],
      ["W","We have. We want to propose a mobile app that lets warehouse staff report equipment problems just by taking a photo."],
      ["M2","Right now they have to fill out a paper form and walk it over to the maintenance office. It can take hours before anyone even sees it."],
      ["M","That's a good idea. The judges will want to know how much it would cost to build, though."],
      ["W","We know. Darius has a friend at a software company who could give us a rough estimate."],
      ["M2","I'm meeting him for lunch on Thursday. I'll bring a sketch of the screens."],
    ],
    qs: [
      { q: "What are the speakers discussing?", o: ["An entry for an internal contest", "A warehouse renovation", "A new maintenance contract", "A software training program"], a: 0, e: "男子提到 the company's innovation challenge，問團隊要提什麼點子 → 公司內部比賽的參賽提案。warehouse、maintenance 都只是提案的內容。" },
      { q: "According to Darius, what is the problem with the current process?", o: ["The forms are confusing", "Reports are often lost", "Problems are not noticed quickly", "Photos are not accepted"], a: 2, e: "Darius（第二位男子）說 It can take hours before anyone even sees it → 問題很久才被發現。表格難填、報告遺失都沒提到。" },
      { q: "What will Darius do on Thursday?", o: ["Consult an acquaintance about costs", "Present an idea to the judges", "Visit the maintenance office", "Submit an application form"], a: 0, e: "女子說 Darius 的朋友可以給 rough estimate，Darius 說星期四要跟他吃午餐 → 找熟人諮詢成本。friend 被改寫成 acquaintance。" },
    ],
  },
  {
    lines: [
      ["M","Hi, Fatima. I saw a notice about the employee referral program. How does it work?"],
      ["W","If you recommend someone and we hire them, you get a one-thousand-dollar bonus. It's paid after the new person has worked here for three months."],
      ["M","Great. A former classmate of mine is a network engineer, and I think she'd be perfect for the opening in the IT department."],
      ["W","Then have her apply through our careers page and enter your name in the referral field. That way we'll know you referred her."],
    ],
    qs: [
      { q: "What does the man ask about?", o: ["A salary increase", "A program for recommending job candidates", "A training opportunity", "A network problem"], a: 1, e: "男子問 the employee referral program → 推薦求職者的計畫。network 是他同學的職業，屬於同字陷阱。" },
      { q: "When is the bonus paid?", o: ["When an application is submitted", "Right after the job interview", "At the end of the year", "After a new hire has worked for a certain period"], a: 3, e: "女子說 paid after the new person has worked here for three months → 新人任職一段時間後才發。three months 被改寫成 a certain period。" },
      { q: "What does the woman say the man's classmate should do?", o: ["E-mail her résumé to the man", "Call the IT manager", "Visit the office in person", "Include the man's name in her application"], a: 3, e: "女子說 enter your name in the referral field → 申請時填上男子的名字。IT 有出現，但沒有要她打給資訊主管。" },
    ],
  },
  {
    lines: [
      ["W","Hi, Marco, Jun. Have you tried the new desk booking app yet?"],
      ["M","I have. Since we only come into the office three days a week now, it makes sense not to have assigned desks."],
      ["M2","I tried to book a desk near the window for tomorrow, but they were all taken."],
      ["W","Those go fast. Most people reserve them a week in advance."],
      ["M2","I'll do that next time. Is there any way to book a desk next to my teammates, though? We're all working on the same project."],
      ["W","Yes, you can make a group booking for up to six people. I'll show you how after lunch."],
    ],
    qs: [
      { q: "What are the speakers mainly discussing?", o: ["A project schedule", "An office relocation", "A lunch reservation", "A new way of reserving workspaces"], a: 3, e: "女子問 the new desk booking app → 新的座位預約方式。desk 被改寫成 workspace。lunch 和 project 都有出現，但不是主題。" },
      { q: "Why was one of the men unable to get the desk he wanted?", o: ["The app was not working", "He needed a manager's approval", "It had already been reserved by others", "He was not coming to the office"], a: 2, e: "Jun 說 they were all taken，女子也說大家會提前一週預約 → 已經被別人訂走了。" },
      { q: "What will the woman do after lunch?", o: ["Demonstrate how to reserve seats for a group", "Assign permanent desks", "Move to a window seat", "Meet with a project team"], a: 0, e: "女子說 you can make a group booking... I'll show you how after lunch → 示範如何團體訂位。show you how 被改寫成 demonstrate。" },
    ],
  },
]);
