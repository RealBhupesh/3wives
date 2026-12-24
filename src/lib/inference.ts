import type { DemoState, Draft, Intent, Memory, WifeId } from "./types";
import { seeded } from "./utils";

/*
 * There is no model behind the demo. Replies are chosen from written lines by
 * what the last message was about, so it behaves the same way every time.
 */

const INTENT_PATTERNS: Array<[Intent, RegExp]> = [
  ["suspicion", /\b(who('?s| is| was)|where (were|have) you|why (didn'?t|are you)|jessica)\b/i],
  ["apology", /\b(sorry|apolog\w*|my fault|forgive\w*|messed up|was wrong)\b/i],
  ["gift", /\b(gift|present|birthday|flowers|surprise|wishlist)\b/i],
  ["date", /\b(dinner|drinks|friday|thursday|weekend|tonight|tomorrow|reserv\w*|book(ed)?|late|anniversary)\b/i],
  ["affection", /\b(love (you|her)|miss (you|her)|thinking (of|about)|beautiful|proud|adore)\b/i],
  ["support", /\b(tired|rough day|stressed|exhausted|bad day|overwhelmed|long day|hard day)\b/i],
  ["greeting", /^\s*(hey|hi|hello|morning|good morning|good evening|buenos)\b/i],
  ["logistics", /\b(time|pick up|address|plans?|schedule|when|confirm|calendar)\b/i],
];

export function detectIntent(text: string): Intent {
  return INTENT_PATTERNS.find(([, pattern]) => pattern.test(text))?.[0] ?? "generic";
}

/** What she says back once you approve a reply. */
const HER_REPLIES: Record<WifeId, Record<Intent, string[]>> = {
  sophia: {
    suspicion: [
      "That's a very specific question for a Tuesday. I'll answer it, but I'd rather do it looking at you.",
      "I'm not going to pretend that's a small question. Ask me plainly and you'll get a plain answer.",
      "You already know the answer, or you wouldn't have asked it like that. Come home and ask me again.",
    ],
    apology: [
      "I don't need the apology. I need the thing you're apologizing for to not happen again. But yes, come over.",
      "Apology received. I'm not keeping score. I'm keeping a calendar, which is worse.",
      "You're forgiven. Bring the olive oil from the front of the cupboard, not the back, and we'll call it even.",
    ],
    date: [
      "I've already moved things around, which you know I hate doing. Seven, and don't be charming about being late.",
      "Seven works. I'll pretend I wasn't going to be there at 6:45 anyway.",
      "Booked. I've picked the place, so you can spend your energy on arriving on time.",
    ],
    gift: [
      "You're asking about gifts, which means you've remembered something. I'm cautiously impressed.",
      "Don't buy me something because a date is approaching. Buy me the thing I pointed at in March.",
      "I don't need a grand gesture. I need you to have noticed the lamp.",
    ],
    affection: [
      "You're being charming. It's working, which is inconvenient.",
      "I love you too. I'm saying it plainly so you don't have to guess.",
      "That's the version of you I married. Keep him around.",
    ],
    support: [
      "Come home. I'll make the thing you like and we don't have to talk about it until you're ready.",
      "You don't have to perform being fine with me. Just come home.",
      "Tell me the short version now and the long version after dinner.",
    ],
    greeting: [
      "Morning. There's espresso. It's 6:40, so I assume you're not going to say anything profound.",
      "Good morning. I've already answered three emails and negotiated with a tile. What's your day looking like?",
      "Hello. The balcony is warm and the phone is inside. That's the whole update.",
    ],
    logistics: [
      "Fine. But write it down, because I'm not going to be the only one holding this week together.",
      "Confirmed. I've put it in the calendar. Please don't make me be the calendar.",
      "That works. I'll handle the reservation if you handle the part where you show up.",
    ],
    generic: [
      "That's a lot of words for someone who hasn't had coffee. Say the important one again, slower.",
      "I hear you. I'm also watching you decide whether to say the second thing.",
      "Okay. Tell me the part you almost left out.",
    ],
  },
  olivia: {
    suspicion: [
      "that's not an answer. but okay. i'll ask again when i'm less annoyed 😌",
      "you're doing the thing where you give me a sentence instead of the truth. try again",
      "who's jessica. i'm not asking for a biography. i'm asking why you paused.",
    ],
    apology: [
      "apology acknowledged. probation continues 🫡",
      "okay. but you're buying the coffee for a week and i'm not reminding you",
      "i don't need a speech. i need friday to actually happen.",
    ],
    date: [
      "okay but if the lighting is bad i'm leaving and you're coming with me",
      "friday. 8. and don't say 'i'll send the place' unless you actually send the place",
      "yes. i'm already thinking about what to wear, which is your problem now",
    ],
    gift: [
      "you're hinting. it's cute. i'm not helping.",
      "i want the thing i sent you. not a version of it. the thing.",
      "surprise me, but read the room first. and the lighting.",
    ],
    affection: [
      "you're lucky you're cute when you're being sincere",
      "okay that was actually nice. i'm keeping it.",
      "don't get mushy, i'm wearing mascara 😭",
    ],
    support: [
      "come over. i'll pretend to be normal for an hour and then we can talk about it",
      "that sounds like a day. do you want advice or do you want me to order food",
      "i'm not going to fix it. i'm going to sit next to you and be annoying until you laugh. okay?",
    ],
    greeting: [
      "morning. your coffee machine is still alive. barely.",
      "hi. i've been awake for four hours. don't ask.",
      "good morning 🌤️ i'm already behind schedule and it's 8am",
    ],
    logistics: [
      "send it in writing or it didn't happen",
      "okay but you're responsible for the details. i'm just showing up and looking great",
      "fine. put it in the calendar before you forget and then blame me.",
    ],
    generic: [
      "that's a very you thing to say. continue.",
      "hmm. say more. i can tell there's more.",
      "i'm listening. mostly. there's tennis on.",
    ],
  },
  isabella: {
    suspicion: [
      "No me gusta esta pregunta. But I will answer it, because I don't lie. Ask what you actually mean.",
      "I heard the pause before the question. Say the real one.",
      "You want me to be calm about this. I can be honest instead.",
    ],
    apology: [
      "I don't want the apology. I want the next four Thursdays.",
      "An apology is a sentence. I'm waiting for the verb.",
      "Okay. Come here. But don't make me ask twice next time.",
    ],
    date: [
      "Thursday. 9pm. You will be there at 8:50 and you will mean it.",
      "I reserved the table by the kitchen. It is the good one. Don't waste it.",
      "Nine. Not 9:10 with a story. Nine.",
    ],
    gift: [
      "A gift is not an apology. But I would like to know what you're planning.",
      "Don't buy me something to end a conversation. Buy me something because you were listening.",
      "I don't want expensive. I want specific.",
    ],
    affection: [
      "Dime otra vez. I want to hear it without the joke at the end.",
      "I love you. I said it first. I always do.",
      "You say it like you're testing the word. Say it like you mean it.",
    ],
    support: [
      "Come. I'll feed you and you don't have to explain. But don't disappear into yourself for four hours.",
      "I can't fix your day. I can make sure you don't spend it alone.",
      "Tell me the truth. The short one. Then eat something.",
    ],
    greeting: [
      "Good morning. Did you sleep, or did you just close your eyes and call it sleep?",
      "Buenos días. There is coffee. There is also a conversation waiting.",
      "Morning. You were far away last night. Even in the same room.",
    ],
    logistics: [
      "Write it down. I'm tired of being the memory for both of us.",
      "Confirmed. But I want to hear you say the time back to me.",
      "Okay. And if it changes, you tell me before it changes. Not after.",
    ],
    generic: [
      "You're saying something. I'm waiting for the part you're not saying.",
      "I'm listening. But look at me when you say it.",
      "Maybe. Tell me what you actually want.",
    ],
  },
};

/** Replies in the user's voice, tuned to who is reading. */
const YOUR_DRAFTS: Record<WifeId, Record<Intent, string[]>> = {
  sophia: {
    suspicion: ["Ask me tonight. I'd rather answer that in person than have you proofread it.", "Fair question. You'll get a complete sentence at dinner."],
    apology: ["I'm sorry. No footnotes. I'll fix the thing, not the wording.", "You were right, and I took too long to say so. I'm sorry."],
    date: ["Seven. I'll be early enough that you'll check your watch.", "It's booked and it's in writing. You only have to turn up and judge the menu."],
    gift: ["I noticed something in March and I've been quiet about it since. That's all you're getting.", "I have a plan. It involves no lilies and very little speech."],
    affection: ["I like coming home to you. I should say that on ordinary days too.", "You're the best part of the day, including the days with tile in them."],
    support: ["Leave the tile. I'll cook, you sit on the balcony and say nothing until you want to.", "That sounds long. I'm bringing dinner and no questions."],
    greeting: ["Good morning. I waited until after the espresso to say that.", "Morning. How is the tile, and did it win?"],
    logistics: ["It's in the calendar. I put it there, so you don't have to be the calendar.", "Confirmed. I'll handle the reservation and also the turning up."],
    generic: ["You're right. Say more when I'm home and I'll put the phone in a drawer.", "Noted, and not in the way that means I'll forget."],
  },
  olivia: {
    suspicion: ["Better in person. Friday, window table, ask me anything.", "Real answer coming, but not over text. Friday?"],
    apology: ["I messed up. Coffee's on me all week and I'll set my own reminder.", "Sorry. No speech. Friday is happening and I've got the confirmation to prove it."],
    date: ["Friday, 8. Window table. I asked them about the bulbs and they were concerned for me.", "Booked, and I'm sending the place right now so it counts."],
    gift: ["I saw the thing you sent. I'm admitting nothing.", "There's a plan. There's also good lighting."],
    affection: ["You're my favorite person to be annoyed by.", "I had a good day and I wanted to tell you first."],
    support: ["Coming over. I'll order food and be annoying until you laugh.", "Advice or noodles? I can do both but noodles are faster."],
    greeting: ["Morning. The coffee machine sends its regards.", "Up early. Iced oat, extra scoop, twenty minutes away?"],
    logistics: ["In writing, as requested: it's in the calendar and I've confirmed it.", "Sorted. You just have to show up and look great."],
    generic: ["Okay, that was a good one. What's the real question though?", "I'm listening. No match on, no phone."],
  },
  isabella: {
    suspicion: ["You're right to ask. Tonight, no phone, and I'll tell you all of it.", "I paused because I wanted to answer properly. Let me do that in person."],
    apology: ["I'm sorry. I went quiet and called it work. It wasn't only work.", "You asked me something real and I gave you a small answer. I'm sorry."],
    date: ["Thursday. 8:50, at the table by the kitchen.", "Nine means nine. I'll be there before you look at the door."],
    gift: ["It isn't an apology. It's something you said once and thought I'd missed.", "I was listening. You'll see."],
    affection: ["Te quiero. No joke at the end of it.", "I love you. I'm saying it first this time."],
    support: ["Come and sit down. You feed everyone else all week, let me do it tonight.", "You don't have to explain it. I'm on my way."],
    greeting: ["Buenos días. I slept. I also thought about what you said.", "Good morning. I'm here today, properly."],
    logistics: ["Nine o'clock. I'm saying it back to you: nine o'clock.", "If anything changes, you'll hear it from me before it changes."],
    generic: ["The part I'm not saying is that I'm worried I've been far away. I don't want to be.", "I heard you. Let me answer that looking at you."],
  },
};

const pick = (lines: string[], seed: string) => lines[Math.floor(seeded(seed) * lines.length) % lines.length];

export function replyFrom(wifeId: WifeId, intent: Intent, turn: number) {
  return pick(HER_REPLIES[wifeId][intent], `${wifeId}-${intent}-${turn}`);
}

function relevantMemories(memories: Memory[], wifeId: WifeId, text: string) {
  const split = (value: string) => value.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 3);
  const words = split(text);
  return memories
    .filter((memory) => memory.wifeId === wifeId)
    .map((memory) => {
      const known = new Set(split(`${memory.title} ${memory.detail}`));
      return { memory, hits: words.filter((word) => known.has(word)).length };
    })
    .filter((entry) => entry.hits > 0)
    .sort((a, b) => b.hits - a.hits)
    .slice(0, 2)
    .map((entry) => entry.memory);
}

/** "Tell her I'm sorry" is an instruction. "I'm running late" is the message itself. */
const INSTRUCTION = /^\s*((tell|ask|let|invite|thank|remind)\s+(her|sophia|olivia|isabella)|say|apologi[sz]e|suggest|reply|write|make it|something)\b/i;

function tidy(text: string) {
  const trimmed = text.trim();
  const sentence = trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
  return /[.!?…]$|\p{Extended_Pictographic}$/u.test(sentence) ? sentence : `${sentence}.`;
}

export function createDraft(state: DemoState, wifeId: WifeId, options: { instruction?: string; now?: Date } = {}): Draft {
  const now = options.now ?? new Date();
  const last = state.messages.filter((message) => message.wifeId === wifeId && message.role === "wife").at(-1);
  const source = options.instruction?.trim() || last?.text || "";
  const intent = detectIntent(source);
  const lines = YOUR_DRAFTS[wifeId][intent];
  const verbatim = options.instruction && !INSTRUCTION.test(options.instruction);
  const texts = verbatim ? [tidy(source), ...lines] : lines;
  return {
    id: `draft-${wifeId}-${now.getTime()}`,
    wifeId,
    intent,
    options: texts,
    index: 0,
    memoryIds: relevantMemories(state.memories, wifeId, `${source} ${texts[0]}`).map((memory) => memory.id),
    at: now.toISOString(),
  };
}

export interface Leak {
  term: string;
  ownerId: WifeId;
  owner: string;
}

/** Finds a name or place in a draft that belongs to someone else's side of the calendar. */
export function findLeak(state: DemoState, wifeId: WifeId, text: string): Leak | null {
  const haystack = text.toLowerCase();
  const mentions = (term: string) => haystack.includes(term.toLowerCase());
  const place = (location: string) => location.split(",")[0].trim();
  const generic = new Set(["home", "phone", "to be decided"]);
  const hers = new Set(state.events.filter((event) => event.wifeId === wifeId).map((event) => place(event.location).toLowerCase()));

  for (const other of state.wives) {
    if (other.id === wifeId) continue;
    if (mentions(other.name)) return { term: other.name, ownerId: other.id, owner: other.name };
    for (const event of state.events) {
      const term = place(event.location);
      const key = term.toLowerCase();
      if (event.wifeId === other.id && !generic.has(key) && !hers.has(key) && mentions(term)) {
        return { term, ownerId: other.id, owner: other.name };
      }
    }
  }
  return null;
}
