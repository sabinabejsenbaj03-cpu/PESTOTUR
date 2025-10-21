document.addEventListener("DOMContentLoaded", () => {
  const messages = document.getElementById("messages");
  const input = document.getElementById("userInput");
  const sendBtn = document.getElementById("sendBtn");

  let step = 0;
  let answers = {};

  const questions = [
    "Привет! 😊 Как тебя зовут?",
    "Отлично, {name}! Что тебе сейчас больше хочется — природы 🌿, города 🏙️ или гор 🏔️?",
    "Хорошо! А какую кухню предпочитаешь — казахскую, азиатскую, европейскую или морепродукты?",
    "Ты сегодня с друзьями, семьёй или один?",
    "Ты хочешь место для отдыха 😌 или активностей 🚶‍♂️?",
    "Ты больше любишь мясное 🍖, острое 🌶️, сладкое 🍰 или вегетарианское 🥗?",
    "Последний вопрос! Ты любишь приключения и квесты? 🧭"
  ];

  const restaurants = [
    { name: "AVUL", type: "казахская", vibe: "традиции", food: "мясное", loc: "центр" },
    { name: "NAVAT", type: "уйгурская", vibe: "уют", food: "острое", loc: "центр" },
    { name: "Suno San", type: "азиатская", vibe: "современно", food: "вегетарианское", loc: "центр" },
    { name: "Line Brew", type: "европейская", vibe: "стейк", food: "мясное", loc: "центр" },
    { name: "Ocean Basket", type: "морепродукты", vibe: "свежесть", food: "легкое", loc: "центр" },
    { name: "Daredzhani", type: "грузинская", vibe: "семья", food: "мясное", loc: "центр" },
    { name: "Coffee Boom", type: "кафе", vibe: "уют", food: "сладкое", loc: "центр" }
  ];

  const places = [
    { name: "Медео", vibe: "горы", type: "активность" },
    { name: "Шымбулак", vibe: "горы", type: "активность" },
    { name: "Кок-Тобе", vibe: "горы", type: "романтика" },
    { name: "Ботанический сад", vibe: "природа", type: "спокойствие" },
    { name: "Парк 28 Панфиловцев", vibe: "город", type: "спокойствие" },
    { name: "Арбат", vibe: "город", type: "развлечение" },
    { name: "Большое Алматинское озеро", vibe: "горы", type: "приключение" }
  ];

  function botSay(text) {
    const msg = document.createElement("div");
    msg.className = "bot-message";
    msg.textContent = text;
    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
  }

  function userSay(text) {
    const msg = document.createElement("div");
    msg.className = "user-message";
    msg.textContent = text;
    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
  }

  function nextStep(answer) {
    if (step === 0) answers.name = answer;
    else if (step === 1) answers.vibe = answer.toLowerCase();
    else if (step === 2) answers.type = answer.toLowerCase();
    else if (step === 3) answers.company = answer.toLowerCase();
    else if (step === 4) answers.mood = answer.toLowerCase();
    else if (step === 5) answers.food = answer.toLowerCase();
    else if (step === 6) answers.quest = answer.toLowerCase();

    step++;
    if (step < questions.length) {
      const next = questions[step].replace("{name}", answers.name || "");
      setTimeout(() => botSay(next), 600);
    } else {
      setTimeout(() => showRecommendation(), 800);
    }
  }

  function showRecommendation() {
    const rest = restaurants.find(r =>
      (r.type.includes(answers.type) || r.food.includes(answers.food))
    ) || restaurants[Math.floor(Math.random() * restaurants.length)];

    const place = places.find(p =>
      p.vibe.includes(answers.vibe) || p.type.includes(answers.mood)
    ) || places[Math.floor(Math.random() * places.length)];

    botSay(`✨ ${answers.name}, тебе идеально подойдёт:`);
    botSay(`📍 Место: ${place.name}`);
    botSay(`🍴 Ресторан: ${rest.name}`);
    botSay(`🎯 Настроение: ${rest.vibe}`);
    botSay(`Хочешь узнать больше? Нажми на раздел "Места" или "Рестораны"!`);
  }

  sendBtn.addEventListener("click", () => {
    const text = input.value.trim();
    if (!text) return;
    userSay(text);
    input.value = "";
    nextStep(text);
  });

  input.addEventListener("keypress", e => {
    if (e.key === "Enter") sendBtn.click();
  });

  // Начало
  botSay(questions[0]);
});
