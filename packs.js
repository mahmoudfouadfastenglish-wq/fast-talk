/* Fast Talk — extra practice packs (role-play, situations, IELTS cue cards)
   Content prepared for Mr. Mahmoud Fouad. New items play the recorded voice
   when a slice exists in assets/audio/index.json, and the browser voice otherwise. */
const PACKS = {
kids: {
  dlg: [
    { t: "الصبح في البيت", en: "Morning at home", turns: [
      ["A", "Good morning, Adam.", "صباح الخير يا آدم."],
      ["B", "Good morning, Mum.", "صباح الخير يا ماما."],
      ["A", "Did you sleep well?", "نمتَ كويس؟"],
      ["B", "Yes, I slept well.", "أيوه، نمت كويس."],
      ["A", "Wash your face and come to breakfast.", "اغسل وشك وتعالى فطار."],
      ["B", "OK, Mum. I am coming.", "ماشي يا ماما، جاي."]
    ]},
    { t: "في الفصل", en: "In the classroom", turns: [
      ["A", "Good morning, children.", "صباح الخير يا أطفال."],
      ["B", "Good morning, teacher.", "صباح الخير يا مستر."],
      ["A", "Open your books, please.", "افتحوا الكتب لو سمحتم."],
      ["B", "Which page, teacher?", "صفحة كام يا مستر؟"],
      ["A", "Page ten.", "صفحة عشرة."],
      ["B", "Thank you, teacher.", "شكرًا يا مستر."]
    ]},
    { t: "في الملعب", en: "In the playground", turns: [
      ["A", "Hello, Adam. Can I play with you?", "أهلاً آدم، أقدر ألعب معاك؟"],
      ["B", "Yes, of course. Come and play.", "أيوه طبعًا، تعالى العب."],
      ["A", "What are we playing?", "بنلعب إيه؟"],
      ["B", "We are playing football.", "بنلعب كورة."],
      ["A", "I love football. Let's start!", "أنا بحب الكورة، يلا نبدأ!"],
      ["B", "Pass the ball to me!", "عدّي الكورة ليّ!"]]
    }
  ],
  sit: [
    { t: "الترحيب", en: "Greetings", items: [
      ["Hello!", "أهلاً!"],
      ["Good morning.", "صباح الخير."],
      ["How are you?", "إزيك؟"],
      ["I am fine, thank you.", "أنا بخير، شكرًا."],
      ["What is your name?", "اسمك إيه؟"],
      ["My name is Adam.", "اسمي آدم."],
      ["Goodbye!", "مع السلامة!"],
      ["See you tomorrow.", "أشوفك بكرة."]
    ]},
    { t: "الأسرة", en: "My family", items: [
      ["This is my father.", "ده بابا."],
      ["This is my mother.", "دي ماما."],
      ["I have one brother.", "عندي أخ واحد."],
      ["I love my family.", "أنا بحب عيلتي."],
      ["My father works every day.", "بابا بيشتغل كل يوم."],
      ["We eat dinner together.", "بنعشى مع بعض."]
    ]},
    { t: "اللعب", en: "Play time", items: [
      ["Let's play a game.", "يلا نلعب لعبة."],
      ["It is my turn.", "دوري."],
      ["Throw the ball.", "ارمي الكورة."],
      ["Well done!", "برافو!"],
      ["I am happy.", "أنا مبسوط."],
      ["Can I play too?", "أقدر ألعب كمان؟"]
    ]}
  ]
},
school: {
  dlg: [
    { t: "أول يوم في المدرسة", en: "First day at school", turns: [
      ["A", "Welcome to our school. Are you new?", "أهلاً بيك في مدرستنا. إنت جديد؟"],
      ["B", "Yes, I am new here. My name is Salim.", "أيوه أنا جديد. اسمي سالم."],
      ["A", "Nice to meet you, Salim. I am Ahmed.", "تشرفنا يا سالم، أنا أحمد."],
      ["B", "Nice to meet you too. Where is Class 5.1?", "تشرفنا. فصل 5.1 فين؟"],
      ["A", "It is on the first floor. I will show you.", "في الدور الأول، هوريك."],
      ["B", "Thank you very much.", "شكرًا جزيلاً."]
    ]},
    { t: "الواجب مع صاحبك", en: "Homework with a friend", turns: [
      ["A", "Did you do the English homework?", "عملت واجب الإنجليزي؟"],
      ["B", "Yes, I finished it last night.", "أيوه خلصته امبارح بالليل."],
      ["A", "Was it difficult?", "كان صعب؟"],
      ["B", "The grammar was easy, but the writing was long.", "القواعد كانت سهلة، بس الكتابة طويلة."],
      ["A", "Can you help me with the last question?", "تقدر تساعدني في السؤال الأخير؟"],
      ["B", "Sure. Let's look at it together.", "أكيد، خلينا نشوفه مع بعض."]
    ]},
    { t: "في المكتبة", en: "In the library", turns: [
      ["A", "Excuse me, where can I find English stories?", "لو سمحت، ألاقي القصص الإنجليزية فين؟"],
      ["B", "They are on the second shelf, next to the window.", "على الرف التاني، جنب الشباك."],
      ["A", "Can I borrow two books?", "أقدر أستعير كتابين؟"],
      ["B", "Yes, but you must return them in one week.", "أيوه، بس لازم ترجعهم في أسبوع."],
      ["A", "Do I need my school card?", "محتاج كارت المدرسة؟"],
      ["B", "Yes, you do. Here is the form.", "أيوه. خد النموذج ده."]
    ]}
  ],
  sit: [
    { t: "في المدرسة", en: "At school", items: [
      ["Good morning, teacher.", "صباح الخير يا مستر."],
      ["May I come in?", "ممكن أدخل؟"],
      ["I am sorry I am late.", "آسف إني اتأخرت."],
      ["Can you explain again, please?", "ممكن تشرح تاني لو سمحت؟"],
      ["I did not understand.", "أنا مافهمتش."],
      ["Thank you for your help.", "شكرًا على مساعدتك."]
    ]},
    { t: "الواجب", en: "Homework", items: [
      ["I finished my homework.", "خلصت الواجب."],
      ["I forgot my notebook at home.", "نسيت الكشكول في البيت."],
      ["When is the deadline?", "آخر ميعاد إمتى؟"],
      ["Can I submit it tomorrow?", "أقدر أسلّمه بكرة؟"],
      ["I need more time, please.", "محتاج وقت زيادة لو سمحت."],
      ["I copied the homework from the board.", "نقلت الواجب من السبورة."]
    ]},
    { t: "الامتحان", en: "Exams", items: [
      ["The test is next Sunday.", "الاختبار الأحد الجاي."],
      ["How many marks is it?", "عليه كام درجة؟"],
      ["I am revising Unit 3 now.", "براجع الوحدة 3 دلوقتي."],
      ["I feel nervous.", "أنا متوتر."],
      ["Good luck!", "بالتوفيق!"],
      ["I finished the paper early.", "خلصت الورقة بدري."]
    ]}
  ]
},
everyday: {
  dlg: [
    { t: "في المطعم", en: "At the restaurant", turns: [
      ["A", "Good evening. How many people?", "مساء الخير. كام فرد؟"],
      ["B", "Two, please.", "اتنين لو سمحت."],
      ["A", "This way, please. Here is the menu.", "من هنا لو سمحت. ده المنيو."],
      ["B", "Thank you. What do you recommend?", "شكرًا. تنصح بإيه؟"],
      ["A", "The grilled fish is very good today.", "السمك المشوي حلو جدًا النهارده."],
      ["B", "OK, I will have the fish and a bottle of water.", "تمام، هاخد السمك وزجاجة مياه."]
    ]},
    { t: "في المحل", en: "At the shop", turns: [
      ["A", "Good morning. Can I help you?", "صباح الخير. أقدر أساعدك؟"],
      ["B", "Yes, I am looking for a blue shirt.", "أيوه، بدور على قميص أزرق."],
      ["A", "What size do you wear?", "مقاسك إيه؟"],
      ["B", "Medium, please.", "ميديم لو سمحت."],
      ["A", "Here you are. The fitting room is over there.", "اتفضل. غرفة القياس هناك."],
      ["B", "How much is it?", "بكام؟"],
      ["A", "Twelve rials.", "اتناشر ريال."]
    ]},
    { t: "عند الدكتور", en: "At the doctor", turns: [
      ["A", "What is the problem?", "المشكلة إيه؟"],
      ["B", "I have a headache and a sore throat.", "عندي صداع والتهاب في الزور."],
      ["A", "When did it start?", "بدأ إمتى؟"],
      ["B", "Two days ago.", "من يومين."],
      ["A", "Do you have a temperature?", "عندك حرارة؟"],
      ["B", "Yes, a little.", "أيوه، شوية."],
      ["A", "Take this medicine twice a day and drink water.", "خد الدوا ده مرتين في اليوم واشرب مياه."]
    ]}
  ],
  sit: [
    { t: "في المطار", en: "At the airport", items: [
      ["Where is the check-in desk?", "مكتب تسجيل الوصول فين؟"],
      ["I have one bag to check in.", "عندي شنطة واحدة للتسجيل."],
      ["What time is boarding?", "الصعود للطيارة الساعة كام؟"],
      ["Is the flight delayed?", "الطيارة متأخرة؟"],
      ["Can I have a window seat?", "ممكن كرسي جنب الشباك؟"],
      ["My luggage is missing.", "شنطتي ضايعة."]
    ]},
    { t: "في البنك", en: "At the bank", items: [
      ["I would like to open an account.", "عاوز أفتح حساب."],
      ["What is the exchange rate today?", "سعر الصرف النهارده كام؟"],
      ["I need to withdraw money.", "محتاج أسحب فلوس."],
      ["Can I pay by card?", "ممكن أدفع بالكارت؟"],
      ["There is a mistake in my statement.", "في خطأ في كشف حسابي."],
      ["I forgot my PIN.", "نسيت الرقم السري."]
    ]},
    { t: "على التليفون", en: "On the phone", items: [
      ["Hello, this is Mahmoud speaking.", "ألو، أنا محمود."],
      ["Can I speak to the manager, please?", "ممكن أكلم المدير لو سمحت؟"],
      ["Hold on a moment, please.", "لحظة لو سمحت."],
      ["I will call you back.", "هكلمك تاني."],
      ["Could you repeat that, please?", "ممكن تعيد تاني لو سمحت؟"],
      ["Sorry, the line is bad.", "آسف، الخط وحش."]
    ]}
  ]
},
ielts: {
  dlg: [
    { t: "Part 1 — أسئلة البداية", en: "Part 1 warm-up", turns: [
      ["A", "Let's talk about your home town. Where are you from?", "خلينا نتكلم عن بلدك. إنت منين؟"],
      ["B", "I am from Muscat, the capital of Oman.", "أنا من مسقط، عاصمة عمان."],
      ["A", "What do you like most about it?", "أكتر حاجة بتحبها فيها إيه؟"],
      ["B", "I like the sea and the mountains; both are very close to the city.", "بحب البحر والجبال، الاتنين قريبين جدًا من المدينة."],
      ["A", "Do you work or are you a student?", "بتشتغل ولا طالب؟"],
      ["B", "I am a teacher, and I have been teaching English for over twenty years.", "أنا مدرس، وبدرّس إنجليزي من أكتر من عشرين سنة."]
    ]},
    { t: "Part 3 — مناقشة", en: "Part 3 discussion", turns: [
      ["A", "Do you think technology has made people less social?", "تفتكر التكنولوجيا خلت الناس أقل اجتماعية؟"],
      ["B", "To some extent, yes, but I would argue it depends on how it is used.", "إلى حد ما أيوه، بس أنا شايف إن ده بيعتمد على طريقة الاستخدام."],
      ["A", "Can you give an example?", "تقدر تديني مثال؟"],
      ["B", "For instance, my students practise English online with people abroad.", "مثلاً، طلابي بيتدربوا على الإنجليزي أونلاين مع ناس بره."],
      ["A", "What could governments do about this?", "الحكومات تقدر تعمل إيه في الموضوع ده؟"],
      ["B", "They could invest in public spaces where people meet face to face.", "تستثمر في أماكن عامة الناس تتقابل فيها وش لوش."]
    ]},
    { t: "في مكتب الجامعة", en: "At the university office", turns: [
      ["A", "Good morning. How can I help you?", "صباح الخير. أقدر أساعدك إزاي؟"],
      ["B", "I would like to ask about the deadline for the research proposal.", "عاوز أسأل عن آخر ميعاد لتقديم خطة البحث."],
      ["A", "It is the fifteenth of next month.", "خمستاشر الشهر الجاي."],
      ["B", "Is it possible to submit it online?", "ممكن أقدمها أونلاين؟"],
      ["A", "Yes, through the student portal. Do you have your student number?", "أيوه، من بوابة الطالب. معاك رقمك الجامعي؟"],
      ["B", "Yes, I do. Let me write it down for you.", "أيوه، خليني أكتبهولك."]
    ]}
  ],
  sit: [
    { t: "مقابلة عمل", en: "Job interview", items: [
      ["Could you tell me about yourself?", "ممكن تحكيلي عن نفسك؟"],
      ["I have five years of experience in teaching.", "عندي خمس سنين خبرة في التدريس."],
      ["My greatest strength is communication.", "أقوى نقطة عندي هي التواصل."],
      ["I am willing to learn new skills.", "مستعد أتعلم مهارات جديدة."],
      ["What are the working hours?", "مواعيد الشغل إيه؟"],
      ["Thank you for your time.", "شكرًا على وقتك."]
    ]},
    { t: "في الجامعة", en: "At university", items: [
      ["I would like to enrol in this course.", "عاوز أسجل في الكورس ده."],
      ["What are the entry requirements?", "شروط القبول إيه؟"],
      ["Where can I find the timetable?", "ألاقي الجدول فين؟"],
      ["Could you sign this form, please?", "ممكن تمضي النموذج لو سمحت؟"],
      ["Is there a scholarship available?", "في منحة متاحة؟"],
      ["I need a letter of recommendation.", "محتاج خطاب توصية."]
    ]},
    { t: "عرض تقديمي", en: "Giving a presentation", items: [
      ["Today I would like to talk about…", "النهارده هتكلم عن…"],
      ["First of all, let me explain the background.", "أول حاجة، خليني أوضح الخلفية."],
      ["As you can see from the chart…", "زي ما واضح في الرسم…"],
      ["This brings me to my second point.", "ده بيوصلني للنقطة التانية."],
      ["To sum up, there are three main reasons.", "الخلاصة، في تلات أسباب رئيسية."],
      ["I am happy to answer any questions.", "يسعدني أجاوب على أي أسئلة."]
    ]}
  ]
}
};
/* IELTS Speaking Part 2 cue cards — 1 minute to prepare, 2 minutes to speak */
PACKS.ielts.cue = [
 { t: "Describe a person who has influenced you", ar: "اتكلم عن شخص أثّر فيك",
   bullets: ["who this person is", "how you know them", "what they have done", "why they influenced you"],
   model: "I would like to talk about my father, who has influenced me more than anyone else. He is a retired teacher from Muscat, and he taught me that knowledge is the most valuable thing a person can own. When I was a child, he used to bring home books instead of toys, and he read with me every evening. He also showed me how to be patient: he never raised his voice, even when I made mistakes. The reason he influenced me so much is that he taught by example rather than by words. Because of him, I became a teacher myself, and I try to pass the same idea to my own students.",
   phr: ["I would like to talk about…", "He has influenced me more than anyone else.", "He taught by example rather than by words.", "The reason he influenced me is that…", "Because of him, I…"] },
 { t: "Describe a place you like to visit", ar: "اتكلم عن مكان بتحب تزوره",
   bullets: ["where it is", "how often you go there", "what you do there", "why you like it"],
   model: "The place I would like to describe is a small beach about forty minutes from my city. I go there maybe once a month, usually early in the morning, when the weather is still cool and the beach is almost empty. I normally walk along the water, take a few photographs and sit with a cup of coffee to plan my week. What I like most about it is the silence: after a busy week in school, it is the only place where I can think clearly. It is also where I practise speaking English aloud without feeling embarrassed, so it has become both a rest and a classroom for me.",
   phr: ["The place I would like to describe is…", "I go there roughly once a month.", "What I like most about it is…", "It has become both a rest and a classroom.", "It is the only place where I can…"] },
 { t: "Describe a skill you have learned", ar: "اتكلم عن مهارة اتعلمتها",
   bullets: ["what the skill is", "when you learned it", "how you learned it", "how it has helped you"],
   model: "A skill I am proud of is public speaking. I learned it about ten years ago, when my school asked me to present at a teachers' meeting. At first I was terrified, so I joined a short training course and I started recording myself and watching the videos. I learned it mainly by practising in front of small groups and asking for honest feedback. This skill has helped me in two ways: my lessons are clearer because I can explain ideas with confidence, and my students copy the way I present, which improves their own speaking. I believe any skill can be learned with regular practice and patience.",
   phr: ["A skill I am proud of is…", "At first I was terrified.", "I learned it mainly by practising…", "This skill has helped me in two ways.", "I believe any skill can be learned with…"] },
 { t: "Describe a memorable journey", ar: "اتكلم عن رحلة مش هتنساها",
   bullets: ["where you went", "who you went with", "what happened", "why you remember it"],
   model: "One journey I will never forget was a trip to Salalah during the khareef season. I travelled with three colleagues from school, and we drove for about ten hours. What made it memorable was the weather: within a few hours the desert turned into green hills and waterfalls, which I had never seen in my own country. We also got lost on the way and a local family invited us for dinner, which was the kindest thing. I remember this journey because it changed the way I see Oman, and because it taught me that the best part of travelling is the people you meet.",
   phr: ["One journey I will never forget was…", "What made it memorable was…", "We got lost on the way.", "I remember this journey because…", "It taught me that…"] },
 { t: "Describe a useful app or website", ar: "اتكلم عن تطبيق أو موقع مفيد",
   bullets: ["what it is", "how you found it", "how you use it", "why it is useful"],
   model: "A website I use almost every day is a free speaking-practice site for English learners. I found it two years ago while I was looking for listening material for my students. I use it in three ways: I practise short sentences myself, I give the link to my weaker students, and I sometimes play a passage in class before a listening test. It is useful because it is free, it works on any phone and it does not need a fast connection. For my students, that means they can practise at home even if their family cannot afford private lessons.",
   phr: ["A website I use almost every day is…", "I found it while I was looking for…", "I use it in three ways.", "It is useful because…", "For my students, that means…"] }
];
PACKS.ielts.cue.push(
 { t: "Describe a tradition in your country", ar: "اتكلم عن تقليد في بلدك",
   bullets: ["what the tradition is", "when it happens", "who takes part", "why it matters"],
   model: "A tradition that is very important in my country is the family gathering on the first day of Eid. It happens early in the morning, right after the Eid prayer, and the whole family takes part: grandparents, uncles, cousins and children. Everyone wears new clothes, the youngest children receive money from the older relatives, and we share a long breakfast together. What matters most is that it keeps the family connected in a time when everyone is busy with work and screens. In my opinion, traditions like this are not only about celebration; they are the way we remember who we are and where we come from.",
   phr: ["A tradition that is very important in my country is…", "It happens early in the morning.", "The whole family takes part.", "What matters most is that…", "In my opinion, traditions like this are…"] },
 { t: "Describe a difficult decision you made", ar: "اتكلم عن قرار صعب خدته",
   bullets: ["what the decision was", "when you made it", "who helped you", "why it was difficult"],
   model: "A difficult decision I made was to leave a comfortable job and move to another school. I made it about eight years ago, when I was offered a post that was further from home but gave me much more freedom in the classroom. My wife helped me most: she listed the advantages and disadvantages with me on a piece of paper and told me to think about where I wanted to be in five years. It was difficult because the salary was almost the same and I was leaving colleagues I loved. Looking back, it was the right choice, because that school is where I started creating my own materials.",
   phr: ["A difficult decision I made was…", "I made it about eight years ago.", "It was difficult because…", "Looking back, it was the right choice.", "…is where I started…"] },
 { t: "Describe a book you enjoyed reading", ar: "اتكلم عن كتاب استمتعت بيه",
   bullets: ["what the book is", "when you read it", "what it is about", "why you enjoyed it"],
   model: "A book I really enjoyed is a short collection of stories about teachers. I read it last summer, mostly on the beach in the early morning. Each story describes one classroom and one problem, and the teacher solves it with a simple idea rather than with technology or money. I enjoyed it because the stories are honest: some of them end badly, which is rare in books about education. It also gave me three activities that I now use with my own students, so it was both a pleasure and a training course. I have already lent it to two colleagues.",
   phr: ["A book I really enjoyed is…", "I read it last summer.", "I enjoyed it because…", "It gave me three activities that I now use.", "I have already lent it to…"] },
 { t: "Describe a time you helped someone", ar: "اتكلم عن مرة ساعدت فيها حد",
   bullets: ["who you helped", "what the problem was", "what you did", "how you felt"],
   model: "I would like to talk about a time I helped one of my weakest students. He was in grade ten and he could read English, but he was too shy to speak a single sentence in class. I started meeting him twice a week for ten minutes after the lesson, and we simply talked about football and his family. After about two months he answered a question in front of the whole class, and everybody clapped. I felt prouder than I have ever felt about a test result, because confidence is much harder to teach than grammar. He now studies at university and still sends me a message every Eid.",
   phr: ["I would like to talk about a time…", "He was too shy to speak.", "I started meeting him twice a week.", "After about two months…", "I felt prouder than…"] },
 { t: "Describe something you use every day", ar: "اتكلم عن حاجة بتستخدمها كل يوم",
   bullets: ["what it is", "when you got it", "how you use it", "why it is important to you"],
   model: "Something I use every single day is a small notebook that I keep in my pocket. I bought it about three years ago for less than one rial, and it has become the most useful thing I own. I write down new words that I meet in books, ideas for lessons, and the names of students who need extra help. In the evening I move the important notes to my phone and cross them out. It is important to me because it keeps my head clear: when an idea is written down, I stop worrying about forgetting it. My students laugh at it, but several of them now carry one too.",
   phr: ["Something I use every single day is…", "I bought it about three years ago.", "I write down…", "It is important to me because…", "Several of them now carry one too."] }
);
