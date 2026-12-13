
/* ==========================================
   TEACHER GRAMMAR PACK
   Present Simple, Present Continuous,
   Past Simple
   ========================================== */

(() => {
  const pack = window.ENGLISH_QUEST_CURRICULUM;

  if (!pack || !Array.isArray(pack.vocabulary) || !Array.isArray(pack.tests)) {
    console.error("English Quest curriculum not found.");
    return;
  }

  // Не добавлять повторно при повторной загрузке
  if (pack.vocabulary.some(x => x.id === 950001)) return;

  pack.vocabulary.push({
    id: 950001,
    title: "Present & Past — Everyday Actions Vocabulary",
    words: [
      ["usually", "обычно", "I usually get up early.", "⏰"],
      ["yesterday", "вчера", "I watched TV yesterday.", "📅"],
      ["right now", "прямо сейчас", "I am studying right now.", "⚡"],
      ["every morning", "каждое утро", "He takes a shower every morning.", "🌅"],
      ["last night", "вчера вечером", "We watched a film last night.", "🌙"],
      ["last week", "на прошлой неделе", "She visited us last week.", "📆"],
      ["this morning", "сегодня утром", "I got up late this morning.", "☀️"],
      ["at the moment", "в данный момент", "She is working at the moment.", "⌛"],
      ["often", "часто", "Do you often play tennis?", "🔁"],
      ["sometimes", "иногда", "I sometimes walk to school.", "🚶"],
      ["never", "никогда", "He never drinks coffee.", "🚫"],
      ["always", "всегда", "She always helps me.", "♾️"],
      ["play", "играть", "Jim plays the guitar.", "🎸"],
      ["watch", "смотреть", "I watch television every evening.", "📺"],
      ["work", "работать", "I am working now.", "💼"],
      ["study", "учиться", "They study English every day.", "📚"],
      ["travel", "путешествовать", "We travelled last summer.", "✈️"],
      ["enjoy", "наслаждаться; получать удовольствие", "We enjoyed the party.", "🎉"],
      ["forget", "забывать", "I sometimes forget names.", "🧠"],
      ["understand", "понимать", "I don't understand this question.", "💡"],
      ["mean", "иметь в виду; означать", "What do you mean?", "❓"],
      ["happen", "случаться", "What happened yesterday?", "⚡"],
      ["rain", "идти (о дожде)", "It rained yesterday.", "🌧️"],
      ["finish", "заканчивать", "The lesson finishes at six.", "🏁"],
      ["arrive", "прибывать", "She arrived late yesterday.", "🚉"],
      ["leave", "уходить; покидать", "He left the room.", "🚪"],
      ["come", "приходить", "Mr Todd came into the room.", "🚶"],
      ["take off", "снимать (одежду)", "He took off his coat.", "🧥"],
      ["sit down", "садиться", "Please sit down.", "🪑"],
      ["get up", "вставать", "I get up at seven.", "🛏️"],
      ["have breakfast", "завтракать", "I have breakfast every morning.", "🍳"],
      ["have a shower", "принимать душ", "Tom has a shower every morning.", "🚿"],
      ["go home", "идти домой", "I want to go home.", "🏠"],
      ["go out", "выходить гулять", "Does she often go out?", "🌆"],
      ["phone", "звонить по телефону", "Can you phone me later?", "📱"],
      ["be tired", "быть уставшим", "I'm tired today.", "😴"],
      ["be quiet", "вести себя тихо", "Please be quiet.", "🤫"],
      ["holiday", "отпуск; каникулы", "Did you have a good holiday?", "🏖️"],
      ["accident", "несчастный случай; авария", "The accident happened yesterday.", "🚗"],
      ["party", "вечеринка", "We enjoyed the party.", "🎊"]
    ]
  });

  pack.tests.push({
    id: 950001,
    title: "Present Simple, Present Continuous & Past Simple — 30 Questions",
    level: "A1-A2",
    source: "teacher-provided-grammar-test",
    questions: [
      {question:"Jim plays the guitar, but he _____ the guitar now.",answers:["doesn't play","isn't playing","don't play","aren't playing"],correct:1,image:""},
      {question:"I played tennis yesterday, but I _____ win.",answers:["don't","didn't","wasn't","didn't won"],correct:1,image:""},
      {question:"I _____ television yesterday evening.",answers:["watch","watches","watched","watching"],correct:2,image:""},
      {question:"I'm tired. I _____ to go home.",answers:["am wanting","want","wants","don't wanting"],correct:1,image:""},
      {question:"_____ you see Joe yesterday?",answers:["Do","Does","Did","Were"],correct:2,image:""},
      {question:"Caroline _____ to the cinema three times last week.",answers:["go","goes","went","goed"],correct:2,image:""},
      {question:"Tom _____ a shower every morning.",answers:["is having","have","has","having"],correct:2,image:""},
      {question:"They went to the cinema, but they _____ the film.",answers:["didn't enjoy","didn't enjoyed","don't enjoy","wasn't enjoy"],correct:0,image:""},
      {question:"We _____ the party last night and _____ to a lot of people.",answers:["enjoy / talk","enjoyed / talked","enjoys / talks","enjoying / talking"],correct:1,image:""},
      {question:"Do you know that girl? — Yes, but I _____ her name.",answers:["am forgetting","forget","forgets","isn't forgetting"],correct:1,image:""},
      {question:"Did Helen come to the party? — No, _____.",answers:["she didn't","she don't","she wasn't","didn't she"],correct:0,image:""},
      {question:"I usually get up early, but this morning I _____ up at 9.30.",answers:["get","gets","got","getted"],correct:2,image:""},
      {question:"Please be quiet. I _____ right now.",answers:["work","works","am working","working"],correct:2,image:""},
      {question:"Where _____ your parents go for their holidays?",answers:["do","does","did","were"],correct:0,image:""},
      {question:"Yesterday it _____ all morning. It stopped at lunchtime.",answers:["rain","rains","rained","raining"],correct:2,image:""},
      {question:"I didn't _____ much work yesterday.",answers:["do","did","does","doing"],correct:0,image:""},
      {question:"Look! Joy _____ her new hat.",answers:["wears","is wearing","wear","are wearing"],correct:1,image:""},
      {question:"Mr Todd _____ into the room, _____ off his coat and _____ down.",answers:["come / take / sit","came / took / sat","comes / takes / sits","coming / taking / sitting"],correct:1,image:""},
      {question:"Does she often go out? — _____ she go out last night?",answers:["Do","Does","Did","Is"],correct:2,image:""},
      {question:"We _____ dinner now. Can you phone later?",answers:["have","has","are having","is having"],correct:2,image:""},
      {question:"I didn't _____ television yesterday.",answers:["watch","watched","watches","watching"],correct:0,image:""},
      {question:"_____ the accident happen yesterday evening?",answers:["Do","Does","Did","Was"],correct:2,image:""},
      {question:"Did it rain on Sunday? — Yes, it _____.",answers:["is","was","did","rained"],correct:2,image:""},
      {question:"I _____ understand. What _____ you mean?",answers:["am not / are","don't / do","didn't / did","isn't / does"],correct:1,image:""},
      {question:"The party _____ at midnight.",answers:["finish","finishes","finished","finishing"],correct:2,image:""},
      {question:"Don _____ have breakfast this morning.",answers:["don't","doesn't","didn't","wasn't"],correct:2,image:""},
      {question:"Why are you under the table? What _____?",answers:["do you do","are you doing","did you do","you are doing"],correct:1,image:""},
      {question:"We _____ a lot of housework yesterday.",answers:["do","does","did","done"],correct:2,image:""},
      {question:"Did your friends have a good holiday? — Yes, they _____.",answers:["had","have","did","were"],correct:2,image:""},
      {question:"It _____ a lot in winter, so take an umbrella when it _____ now.",answers:["rains / is raining","is raining / rains","rain / are raining","raining / is raining"],correct:0,image:""}
    ]
  });

  console.log("English Quest grammar pack added.");
})();
