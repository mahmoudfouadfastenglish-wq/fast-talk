// Fast Talk content packs — prepared for Mr. Mahmoud Fouad's platform
const CONTENT = {
kids: {
  name: "الصغار", en: "KIDS",
  repeat: [
    "Hello, how are you?", "My name is Adam.", "I am six years old.",
    "This is my mother.", "I like apples.", "The cat is black.",
    "One, two, three, four.", "Good morning, teacher.", "I can run fast.",
    "The sun is hot.", "I have a red ball.", "Open your book, please.",
    "Thank you very much.", "See you tomorrow.", "I love my family.", "Water is good for me.",
    "I wash my hands.", "The bird is in the tree.", "Can I have some juice?", "My bag is blue.",
    "I go to bed at eight.", "The baby is sleeping.", "Let us play together.", "I brush my teeth.",
    "The bus is yellow.", "Where is my toy?", "I help my father.", "Happy birthday to you!",
    "May I go to the toilet, please?", "My favourite colour is blue.", "Can you help me, please?", "I am hungry. Is lunch ready?"
  ],
  read: [
    { title: "My Dog", text: "I have a dog. My dog is small. It is brown. It can run and jump. I play with my dog every day. I love my dog." },
    { title: "At School", text: "This is my school. It is big and nice. My teacher is kind. I read books and I play with my friends at school." },
    { title: "My Family", text: "We are five. My father, my mother, my two brothers and me. We eat dinner together every day. We are happy." },
    { title: "The Rainy Day", text: "It is raining today. I cannot play outside. I put on my boots and my red coat. I jump in the water with my boots. Rain is fun." }
  ],
  words: [
    { en: "apple", ar: "تفاحة", ex: "I eat an apple." }, { en: "book", ar: "كتاب", ex: "This is my book." },
    { en: "cat", ar: "قطة", ex: "The cat is small." }, { en: "dog", ar: "كلب", ex: "The dog can run." },
    { en: "egg", ar: "بيضة", ex: "The egg is white." }, { en: "fish", ar: "سمكة", ex: "The fish can swim." },
    { en: "hand", ar: "يد", ex: "This is my hand." }, { en: "sun", ar: "شمس", ex: "The sun is hot." },
    { en: "moon", ar: "قمر", ex: "The moon is big." }, { en: "milk", ar: "حليب", ex: "I drink milk." },
    { en: "ball", ar: "كرة", ex: "Kick the ball." }, { en: "bird", ar: "طائر", ex: "The bird can fly." },
    { en: "red", ar: "أحمر", ex: "The ball is red." }, { en: "blue", ar: "أزرق", ex: "The sky is blue." },
    { en: "happy", ar: "سعيد", ex: "I am happy." }, { en: "house", ar: "بيت", ex: "This is our house." },
    { en: "water", ar: "ماء", ex: "Drink your water." }, { en: "bread", ar: "خبز", ex: "I eat bread." },
    { en: "school", ar: "مدرسة", ex: "I go to school." }, { en: "friend", ar: "صديق", ex: "He is my friend." },
    { en: "green", ar: "أخضر", ex: "The tree is green." }, { en: "toy", ar: "لعبة", ex: "This is my toy." },
    { en: "star", ar: "نجمة", ex: "The star is bright." }, { en: "chair", ar: "كرسي", ex: "Sit on the chair." }
  ],
  conv: [
    { title: "Say hello", questions: ["What is your name?", "How old are you?", "Do you like school?", "What is your favourite colour?"],
      model: "Hello! My name is Sara. I am seven years old. I like school very much. My favourite colour is yellow." },
    { title: "My family", questions: ["How many people are in your family?", "What is your mother's name?", "Do you have a brother?", "Do you love your family?"],
      model: "We are four in my family. My mother's name is Mona. I have one brother. Yes, I love my family very much." },
    { title: "My day", questions: ["What time do you wake up?", "What do you eat for breakfast?", "What games do you like to play?", "When do you go to sleep?"],
      model: "I wake up at seven o'clock. I eat eggs and bread for breakfast. I like to play football and hide and seek. I go to sleep at nine o'clock." }
  ]
},
school: {
  name: "طلاب المدارس", en: "SCHOOL",
  repeat: [
    "What is your favourite subject?", "I study English every day.", "Our classroom is big and clean.",
    "The library has many books.", "We have a test next week.", "Can you help me with my homework?",
    "My school starts at eight o'clock.", "I like maths and science.", "The teacher writes on the board.",
    "We play football in the playground.", "Please open your books to page ten.", "I am good at reading.",
    "Our headmaster is very kind.", "The school trip was amazing.", "I want to be a doctor one day.", "Learning English is fun.",
    "May I go to the board, please?", "Our class has thirty students.", "I forgot my pencil case at home.", "The bell rings at half past seven.",
    "We must respect our teachers.", "Geography is easier than history.", "I revise my lessons before bed.", "Our team won the match yesterday.",
    "She always arrives on time.", "The exam results were excellent.", "We learn a lot from group work.", "Can I borrow your dictionary?",
    "Could you explain that again, please?", "May I borrow a pen? I forgot mine.", "Our group finished the project on time.", "I did not do well in the test, but I will try again."
  ],
  read: [
    { title: "A School Day", text: "Ali wakes up at six o'clock. He eats breakfast and walks to school. His first lesson is English. He likes English because he can speak with his friends. After school, Ali does his homework and helps his mother." },
    { title: "The Science Lab", text: "Our school has a new science lab. There are microscopes and many interesting tools. Last week, we looked at small plants under the microscope. Science is now my favourite subject." },
    { title: "My Friend Salim", text: "Salim is my best friend. He is tall and clever. We study together before every test. He is good at maths, and I am good at English, so we help each other." },
    { title: "The Reading Week", text: "Next week is Reading Week at our school. Every student will bring a story and read it to the class. I chose a story about the sea. I practise reading it aloud every evening." },
    { title: "The School Garden", text: "Our class has a small garden behind the school. Every Thursday, we plant flowers and water the trees. We learned how plants grow from seeds. Our teacher says the garden teaches us patience and teamwork. All the students love it." }
  ],
  words: [
    { en: "subject", ar: "مادة", ex: "English is my favourite subject." }, { en: "homework", ar: "واجب", ex: "I finish my homework early." },
    { en: "library", ar: "مكتبة", ex: "The library is quiet." }, { en: "playground", ar: "ملعب", ex: "We play in the playground." },
    { en: "exam", ar: "امتحان", ex: "The exam is on Sunday." }, { en: "clever", ar: "ذكي", ex: "She is a clever student." },
    { en: "practise", ar: "يتدرب", ex: "Practise speaking every day." }, { en: "mistake", ar: "خطأ", ex: "We learn from our mistakes." },
    { en: "promise", ar: "وعد", ex: "I promise to study hard." }, { en: "describe", ar: "يصف", ex: "Describe your best friend." },
    { en: "hobby", ar: "هواية", ex: "Reading is my hobby." }, { en: "future", ar: "مستقبل", ex: "English is important for my future." },
    { en: "environment", ar: "بيئة", ex: "We must keep the environment clean." }, { en: "pollution", ar: "تلوث", ex: "Cars cause air pollution." },
    { en: "technology", ar: "تقنية", ex: "Technology helps students learn." }, { en: "opinion", ar: "رأي", ex: "What is your opinion?" },
    { en: "timetable", ar: "جدول الحصص", ex: "Our timetable changes every week." }, { en: "absent", ar: "غائب", ex: "Two students were absent yesterday." },
    { en: "revise", ar: "يراجع", ex: "I revise my notes before exams." }, { en: "borrow", ar: "يستعير", ex: "Can I borrow your pen?" },
    { en: "uniform", ar: "زي مدرسي", ex: "We wear a uniform at school." }, { en: "competition", ar: "مسابقة", ex: "She won the reading competition." },
    { en: "score", ar: "يحرز", ex: "Our team scored three goals." }, { en: "paragraph", ar: "فقرة", ex: "Write a short paragraph about your hobby." }
  ],
  conv: [
    { title: "My school", questions: ["What is the name of your school?", "What is your favourite subject? Why?", "Who is your favourite teacher?", "What do you do after school?"],
      model: "My school is Al Noor School. My favourite subject is English because I like speaking with people. My favourite teacher is my English teacher. After school, I do my homework and play with my friends." },
    { title: "My dream job", questions: ["What do you want to be in the future?", "Why do you like this job?", "What must you study for it?", "Where do you want to work?"],
      model: "I want to be a pilot. I like this job because I love travelling. I must study maths and English very well. I want to work for a big airline." },
    { title: "The environment", questions: ["How can we keep our city clean?", "Why is pollution dangerous?", "What do you do to help the environment?", "Do you recycle at home?"],
      model: "We can keep our city clean by putting rubbish in bins. Pollution is dangerous because it harms people and animals. I help by planting trees and saving water. Yes, we recycle paper at home." },
    { title: "My favourite teacher", questions: ["Who is your favourite teacher?", "What subject does he or she teach?", "Why do you like this teacher?", "How does this teacher help students?"],
      model: "My favourite teacher is my science teacher. She teaches us science twice a week. I like her because she explains everything clearly and makes us laugh. She helps students by answering every question patiently." }
  ]
},
everyday: {
  name: "كلام الحياة", en: "EVERYDAY",
  repeat: [
    "Could you tell me the way to the market?", "How much does this shirt cost?", "I would like a cup of coffee, please.",
    "What time does the flight leave?", "Can I book a table for two?", "The weather is beautiful today.",
    "I have an appointment at three o'clock.", "Where is the nearest hospital?", "Could you speak more slowly, please?",
    "What do you do for a living?", "I am sorry, I did not understand.", "It was nice meeting you.",
    "Let me introduce myself.", "I will call you back later.", "How long have you lived here?", "That sounds like a great idea.",
    "Excuse me, is this seat taken?", "I am just looking, thank you.", "Could I have the menu, please?", "Where can I find the pharmacy?",
    "I need to withdraw some money.", "The meeting has been moved to Monday.", "Could you send me the details by email?", "I am afraid I will be a little late.",
    "What is the best way to get there?", "Do you accept credit cards?", "I would like to make a complaint.", "Could you recommend a good hotel nearby?",
    "I would like to check in, please. The booking is in my name.", "Could you take me to the airport, please? I am in a hurry.",
    "I have a headache and a sore throat.", "Could I have a receipt, please?", "I am calling about the flat I saw online.",
    "Sorry I am late. The traffic was terrible.", "Shall we meet at half past six?",
    "Would you mind speaking up a little? I cannot hear you.", "I have lost my passport. What should I do?",
    "Thank you for your help. I really appreciate it."
  ],
  read: [
    { title: "At the Airport", text: "Last month, I travelled to Dubai. I arrived at the airport two hours early. At the check-in desk, a kind officer took my bags and gave me my boarding pass. The flight was short and comfortable." },
    { title: "A Job Interview", text: "Yesterday I had a job interview. I wore my best clothes and arrived early. The manager asked about my studies and my experience. I answered clearly and smiled. I hope to get the job." },
    { title: "Shopping Day", text: "On Friday, my family and I went to the mall. The shops were busy. I bought a new phone and my wife bought a bag. We had lunch in a small restaurant and went home happy." },
    { title: "A Phone Call", text: "Good morning. This is Ahmed from the bank. I am calling about your account. We sent you a message yesterday. Could you please check it and call us back? Thank you and have a nice day." },
    { title: "At the Doctor", text: "Yesterday morning I felt ill, so I went to the clinic near my house. The receptionist gave me a number and I waited for twenty minutes. The doctor examined me carefully and said it was only a cold. She gave me a prescription and told me to rest and drink warm fluids. Today I feel much better." }
  ],
  words: [
    { en: "appointment", ar: "موعد", ex: "I have a doctor's appointment." }, { en: "neighbour", ar: "جار", ex: "Our neighbour is friendly." },
    { en: "price", ar: "سعر", ex: "What is the price of this watch?" }, { en: "discount", ar: "خصم", ex: "Is there a discount?" },
    { en: "receipt", ar: "إيصال", ex: "Keep the receipt, please." }, { en: "flight", ar: "رحلة طيران", ex: "The flight was on time." },
    { en: "luggage", ar: "أمتعة", ex: "My luggage is heavy." }, { en: "experience", ar: "خبرة", ex: "She has five years of experience." },
    { en: "salary", ar: "راتب", ex: "The salary is good." }, { en: "traffic", ar: "ازدحام", ex: "The traffic is bad today." },
    { en: "directions", ar: "اتجاهات", ex: "Can you give me directions?" }, { en: "invite", ar: "يدعو", ex: "I invited them to dinner." },
    { en: "delicious", ar: "لذيذ", ex: "The food was delicious." }, { en: "bill", ar: "فاتورة", ex: "Can I have the bill, please?" },
    { en: "suggest", ar: "يقترح", ex: "I suggest we meet at six." }, { en: "available", ar: "متاح", ex: "Are you available tomorrow?" },
    { en: "queue", ar: "طابور", ex: "We waited in the queue for an hour." }, { en: "change", ar: "باقي النقود", ex: "Keep the change." },
    { en: "delivery", ar: "توصيل", ex: "The delivery arrived this morning." }, { en: "crowded", ar: "مزدحم", ex: "The market is crowded on Fridays." },
    { en: "refund", ar: "استرجاع", ex: "I asked for a refund." }, { en: "reservation", ar: "حجز", ex: "I have a reservation for two." },
    { en: "urgent", ar: "عاجل", ex: "It is an urgent matter." }, { en: "polite", ar: "مهذب", ex: "The waiter was very polite." }
  ],
  conv: [
    { title: "At a restaurant", questions: ["What kind of food do you like?", "What is your favourite restaurant?", "Do you prefer eating at home or outside? Why?", "What did you eat last weekend?"],
      model: "I like seafood very much. My favourite restaurant is a small place near the beach. I prefer eating outside with my family because it is fun. Last weekend, we ate grilled fish and rice." },
    { title: "Travel", questions: ["Which countries have you visited?", "Where do you want to travel next? Why?", "Do you prefer travelling by car or by plane?", "What do you always take with you when you travel?"],
      model: "I have visited Egypt and the UAE. Next, I want to travel to Turkey because it is beautiful and near. I prefer travelling by plane because it is fast. I always take my camera and my passport." },
    { title: "Work", questions: ["What is your job?", "What time do you start work?", "What do you like about your job?", "If you could change your job, what would you be?"],
      model: "I am an engineer. I start work at seven thirty. I like my job because I solve problems every day. If I could change my job, I would be a photographer." },
    { title: "Shopping", questions: ["Where do you usually do your shopping?", "Do you prefer shopping online or in shops? Why?", "What was the last thing you bought?", "How do you decide if something is a good price?"],
      model: "I usually shop at the mall near my house. I prefer shopping in shops because I can see and touch the products. The last thing I bought was a pair of shoes. I compare prices in two or three places before I decide." }
  ]
},
ielts: {
  name: "آيلتس", en: "IELTS",
  repeat: [
    "In my opinion, technology has changed our lives completely.", "There are several reasons why I believe this is true.",
    "On the one hand, cities offer better jobs; on the other hand, they are crowded.", "It is widely believed that education is the key to success.",
    "To be honest, I have never thought about it that way.", "That is an interesting question; let me think for a moment.",
    "Generally speaking, people in my country value family above everything.", "Compared to the past, life today is much easier.",
    "I would argue that the benefits clearly outweigh the drawbacks.", "As far as I am concerned, practice is the best way to learn.",
    "This issue has both advantages and disadvantages.", "From my point of view, the answer depends on the situation.",
    "It goes without saying that health is more important than wealth.", "In conclusion, I strongly support this idea.",
    "A good example of this is the way students use online platforms.", "To sum up, I believe the future looks promising.",
    "It could be argued that remote work increases productivity.", "One possible solution is to invest in public transport.",
    "This trend is likely to continue in the coming years.", "There is no doubt that climate change affects us all.",
    "What I mean is that quality matters more than quantity.", "Let me give you an example from my own experience.",
    "That depends largely on how we define success.", "Research suggests that sleep improves memory significantly.",
    "Not everyone agrees with this point of view.", "We should consider the long-term effects of this decision.",
    "In many respects, the two approaches are quite similar.", "This raises the question of whether change is truly possible.",
    "I would like to talk about a person who has had a big influence on me.", "Looking back, I realise how much that experience changed me.",
    "If I had to choose one, I would probably say the second one.", "It is hard to say for certain, but I would guess that most people agree.",
    "Another point worth mentioning is the cost of living.", "What strikes me most about it is how simple it is.",
    "I am not an expert, but as far as I know, the situation is improving.", "Sorry, could you repeat the question, please?",
    "In the long run, this could have a serious effect on young people.", "Overall, I would say it was a positive experience."
  ],
  read: [
    { title: "The Value of Reading", text: "Reading is one of the most valuable habits a person can develop. Not only does it improve vocabulary and concentration, but it also allows us to experience worlds we could never visit. People who read regularly tend to express themselves more clearly, both in speech and in writing. In my view, schools should encourage reading from an early age, because the habit becomes much harder to build later in life." },
    { title: "Technology and Society", text: "Technology has transformed the way we communicate, work and learn. While some people argue that screens isolate us, I believe the opposite is true: a student in a small village can now attend a lecture given by a professor on the other side of the world. Nevertheless, we must learn to use technology wisely, or it will use us." },
    { title: "Why Travel Matters", text: "Travelling teaches lessons that no classroom can offer. When we visit a new country, we are forced to adapt, to communicate across cultures and to see our own habits with fresh eyes. For this reason, I believe that everyone should travel at least once a year, even if only to a neighbouring city." },
    { title: "The Rise of Online Learning", text: "Over the past decade, online learning has moved from the margins to the mainstream. Supporters argue that it makes education accessible to people who cannot attend traditional classes, while critics worry that it lacks the human connection that real classrooms provide. In reality, the most effective approach probably combines both: the flexibility of digital platforms with the personal guidance of a skilled teacher. What is certain is that education will never look the same again." }
  ],
  words: [
    { en: "significant", ar: "مهم / ملحوظ", ex: "There was a significant improvement." }, { en: "achieve", ar: "يحقق", ex: "You can achieve your goals." },
    { en: "benefit", ar: "فائدة", ex: "The benefits are clear." }, { en: "drawback", ar: "سلبية", ex: "Every choice has drawbacks." },
    { en: "contribute", ar: "يساهم", ex: "Exercise contributes to good health." }, { en: "require", ar: "يتطلب", ex: "This job requires experience." },
    { en: "opportunity", ar: "فرصة", ex: "English opens many opportunities." }, { en: "confident", ar: "واثق", ex: "Speak in a confident voice." },
    { en: "furthermore", ar: "علاوة على ذلك", ex: "Furthermore, the cost is low." }, { en: "however", ar: "ومع ذلك", ex: "It is hard; however, it is possible." },
    { en: "approximately", ar: "تقريبًا", ex: "The trip takes approximately two hours." }, { en: "essential", ar: "أساسي", ex: "Water is essential for life." },
    { en: "improve", ar: "يحسّن", ex: "Reading improves your vocabulary." }, { en: "tend to", ar: "يميل إلى", ex: "Students tend to forget quickly." },
    { en: "in terms of", ar: "من حيث", ex: "In terms of price, it is cheap." }, { en: "worthwhile", ar: "يستحق العناء", ex: "The effort is worthwhile." },
    { en: "consequence", ar: "عاقبة", ex: "Every action has consequences." }, { en: "significantly", ar: "بشكل كبير", ex: "Prices increased significantly." },
    { en: "maintain", ar: "يحافظ على", ex: "Exercise helps maintain good health." }, { en: "variety", ar: "تنوع", ex: "The course offers a variety of topics." },
    { en: "efficient", ar: "فعّال", ex: "Public transport is more efficient." }, { en: "aware", ar: "مدرك", ex: "People are more aware of the risks." },
    { en: "challenge", ar: "تحدٍّ", ex: "Learning a language is a challenge." }, { en: "evidence", ar: "دليل", ex: "There is strong evidence for this." }
  ],
  conv: [
    { title: "IELTS Part 1: Hometown", questions: ["Where is your hometown?", "What do you like most about it?", "Has it changed much in recent years?", "Would you like to live there in the future?"],
      model: "My hometown is a coastal city in the north of the country. What I like most about it is the peaceful atmosphere and the friendly people. It has changed a great deal in recent years; many new roads and schools have been built. Yes, I would certainly like to live there in the future, because my family is there." },
    { title: "IELTS Part 2: Describe a person", questions: ["Describe a person who has influenced you. Who is this person?", "How did you meet them?", "What did they teach you?", "Why do you admire them?"],
      model: "I would like to talk about my English teacher, who has influenced me deeply. I met him at secondary school. He taught me that making mistakes is a natural part of learning. I admire him because he never gave up on any student, and he believed in me before I believed in myself." },
    { title: "IELTS Part 3: Education", questions: ["Do you think education will be completely online in the future?", "What are the advantages of studying in a classroom?", "Should university education be free for everyone?", "How can schools prepare students for the modern workplace?"],
      model: "I do not think education will be completely online, because students also need human contact. Studying in a classroom allows discussion and teamwork. In my opinion, basic education should be free, while universities can charge reasonable fees. Schools can prepare students by teaching communication and problem-solving, not only facts." },
    { title: "IELTS Part 3: Technology", questions: ["How has technology changed the way people work?", "Do you think robots will replace human workers one day?", "What are the disadvantages of depending too much on technology?", "Should children be limited in how much they use smartphones?"],
      model: "Technology has made work faster and more flexible; many people can now work from home. I do not think robots will replace humans completely, because some jobs need emotion and judgement. Depending too much on technology can weaken our memory and social skills. Yes, children's screen time should be limited, but phones can also be useful learning tools." }
  ]
}
};
