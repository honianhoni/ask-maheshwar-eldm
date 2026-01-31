// Ask Maheshwar — simple intent matcher + reflective brand voice

const intents = [
  {
    patterns: ["what should i do", "what to do", "things to do", "what to see", "must do", "places to visit"],
    replies: [
      "Sit by the river first.\nThen we’ll see what you still feel like asking.",
      "Walk without a plan.\nIf you find your pace, you’ve already done enough.",
      "Start where stone meets water.\nLet the rest arrive naturally."
    ]
  },
  {
    patterns: ["one day", "few hours", "cover in a day", "quick trip", "itinerary", "schedule"],
    replies: [
      "You can pass through me in a day.\nKnowing me takes longer.",
      "If you’re here to finish me, I won’t cooperate.\nIf you’re here to pause, I’ll open up."
    ]
  },
  {
    patterns: ["religious", "temple", "only for pilgrims", "spiritual", "is it only"],
    replies: [
      "For some, I am faith.\nFor others, I am a quiet reset.\nBoth belong here.",
      "You don’t need belief to belong.\nOnly a little attention."
    ]
  },
  {
    patterns: ["best time", "when to visit", "season", "morning", "sunset"],
    replies: [
      "Come when you can afford to slow down.",
      "Early mornings are honest.\nEvenings are soft.\nBetween them, I simply continue."
    ]
  },
  {
    patterns: ["food", "eat", "restaurant", "thali", "hungry", "where to eat"],
    replies: [
      "Eat where locals eat.\nSimple plates, shared space, less performance.",
      "Look for warmth, not menus.\nYou’ll taste the town’s rhythm."
    ]
  },
  {
    patterns: ["river", "narmada", "boat", "ghat", "water", "bath", "dip"],
    replies: [
      "Watch me from the steps first.\nEnter only when you’re ready to be quiet.",
      "I look calm from afar.\nUp close, I remind you I’m alive."
    ]
  },
  {
    patterns: ["youth", "young", "friends", "fun", "instagram", "reels", "cool"],
    replies: [
      "If you want ‘content’, you’ll get moments.\nIf you want presence, you’ll get memories.",
      "I’m not loud.\nBut I photograph well when you stop chasing the shot."
    ]
  },
  {
    patterns: ["calm", "peace", "quiet", "slow", "still"],
    replies: [
      "Because I don’t compete for your attention.",
      "Because the river keeps time better than clocks."
    ]
  },
  {
    patterns: ["souvenir", "buy", "shop", "handloom", "maheshwari", "sari", "gift"],
    replies: [
      "Take something made with patience.\nIt will teach you my tempo later.",
      "If you buy craft, buy a story.\nNot a discount."
    ]
  }
];

const fallbackReplies = [
  "I can answer.\nBut I prefer you arrive without urgency.",
  "Ask again—slower.\nI respond better to patience.",
  "Some questions are solved by sitting near the river for five minutes.",
  "I won’t give you a checklist.\nI can give you a feeling."
];

const starterChips = [
  "What should I do in Maheshwar?",
  "Can I cover it in one day?",
  "Is it only a religious place?",
  "Why does this place feel calm?",
  "Best time to visit?",
  "Where should I eat?",
  "What should I bring back?"
];

const chat = document.getElementById("chat");
const msg = document.getElementById("msg");
const send = document.getElementById("send");
const chips = document.getElementById("chips");

starterChips.forEach(text => {
  const c = document.createElement("div");
  c.className = "chip";
  c.textContent = text;
  c.onclick = () => { msg.value = text; msg.focus(); };
  chips.appendChild(c);
});

function addBubble(who, text){
  const row = document.createElement("div");
  row.className = `row ${who}`;
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;
  row.appendChild(bubble);
  chat.appendChild(row);
  chat.scrollTop = chat.scrollHeight;
}

function normalize(s){
  return s.toLowerCase().replace(/[^\w\s]/g," ").replace(/\s+/g," ").trim();
}

function replyTo(userText){
  const t = normalize(userText);

  for (const intent of intents){
    for (const p of intent.patterns){
      if (t.i
