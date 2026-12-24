import { addDays, addMinutes, format, startOfDay } from "date-fns";
import type { CalendarEvent, DemoState, Gift, Memory, Message, Review, Wife } from "./types";

const iso = (date: Date) => date.toISOString();
const ago = (now: Date, minutes: number) => iso(addMinutes(now, -minutes));

/** Days until the next given weekday (0 = Sunday), at least `min` days away. */
function until(now: Date, weekday: number, min: number) {
  let offset = min;
  while (addDays(now, offset).getDay() !== weekday) offset += 1;
  return offset;
}

/** The conversations name weekdays, so the calendar is seeded to agree with them. */
function schedule(now: Date) {
  const saturday = until(now, 6, 3);
  return {
    thursday: until(now, 4, 1),
    friday: until(now, 5, 1),
    saturday,
    parents: saturday + 4,
    birthday: 8,
    anniversary: 14,
  };
}

function createWives(now: Date): Wife[] {
  const today = startOfDay(now);
  const days = schedule(now);
  return [
    {
      id: "sophia",
      name: "Sophia",
      fullName: "Sophia Marchetti",
      city: "San Francisco",
      occupation: "Architect, Marchetti Studio",
      mood: "good",
      moodNote: "Warm this week. Replies within the hour.",
      interests: ["Mid-century ceramics", "Coastal drives", "Negronis", "Sunday crosswords"],
      boundaries: ["Never cancel dinner the same day", "Don't ask “what's wrong” twice", "No lilies, ever"],
      voice: "Full sentences and dry humor. She says something is lovely by describing it accurately.",
      budget: 600,
      anniversary: iso(addDays(today, days.anniversary)),
      birthday: iso(addDays(today, 138)),
    },
    {
      id: "olivia",
      name: "Olivia",
      fullName: "Olivia Chen-Reyes",
      city: "Oakland",
      occupation: "Creative director, Field Notes Agency",
      mood: "watch",
      moodNote: "Still joking, but shorter than last week.",
      interests: ["Vinyl", "Tennis", "Iced matcha", "True crime", "Vintage rings"],
      boundaries: ["Don't decide plans at 7 PM", "Fluorescent lighting is a dealbreaker", "Call her father on Sundays, don't text"],
      voice: "Lowercase, short lines, an emoji when amused. A joke is usually followed by a real question.",
      budget: 550,
      anniversary: iso(addDays(today, 76)),
      birthday: iso(addDays(today, days.birthday)),
    },
    {
      id: "isabella",
      name: "Isabella",
      fullName: "Isabella Duarte",
      city: "San Francisco",
      occupation: "Executive chef, Il Fiorista",
      mood: "tense",
      moodNote: "Quieter than usual. She asked about the two of you and you answered about work.",
      interests: ["Flamenco", "Natural wine", "Late dinners", "Linen", "Barcelona"],
      boundaries: ["Don't be late without a reason she believes", "Never discuss work at the table", "Thursday is not optional"],
      voice: "Direct, sometimes in Spanish. She asks the question underneath the question.",
      budget: 650,
      anniversary: iso(addDays(today, 41)),
      birthday: iso(addDays(today, 205)),
    },
  ];
}

function createMessages(now: Date): Message[] {
  const anniversary = addDays(now, schedule(now).anniversary);
  const rows: Array<[Message["wifeId"], Message["role"], string, number]> = [
    ["sophia", "wife", "The tile samples arrived. I've narrowed it to two, which is progress, or a hostage situation. Depends on your schedule.", 340],
    ["sophia", "user", "I'll come by at 7. Bringing the good olive oil.", 330],
    ["sophia", "wife", "You always say that and then bring the one from the back of the cupboard.", 326],
    ["sophia", "user", "That's the good one. It has history.", 318],
    ["sophia", "wife", `The ${format(anniversary, "do")} is a ${format(anniversary, "EEEE")}, by the way. No pressure. Just a date that continues to exist.`, 300],
    ["sophia", "user", "I know. I have it handled.", 290],
    ["sophia", "wife", "You said that about the Lisbon flights.", 288],
    ["sophia", "wife", "Come home before nine and I'll pretend I haven't been negotiating with a tile for two hours.", 12],

    ["olivia", "wife", "morning. your coffee machine made a noise like it was resigning", 480],
    ["olivia", "user", "It's a $40 machine. It has dreams.", 472],
    ["olivia", "wife", "so do i", 470],
    ["olivia", "wife", "genuinely though, dinner friday? i'm not doing the thing where we decide at 7pm again", 455],
    ["olivia", "user", "Booked. 8pm. I'll send the place.", 440],
    ["olivia", "wife", "you said that last time and we ended up at the place with the bad lighting", 438],
    ["olivia", "user", "This one has good lighting.", 430],
    ["olivia", "wife", "👀", 428],
    ["olivia", "wife", "who's jessica", 120],

    ["isabella", "wife", "I made the reservation. Thursday, 9pm. Do not be late.", 620],
    ["isabella", "user", "I'll be there at 8:50.", 610],
    ["isabella", "wife", "You say 8:50. You mean 9:10, smiling, with a story.", 604],
    ["isabella", "user", "That was one time.", 598],
    ["isabella", "wife", "It is always one time with you.", 596],
    ["isabella", "wife", "You've been quiet today. Did I do something, or are you deciding whether to tell me something?", 300],
    ["isabella", "user", "Just work. Long day.", 290],
    ["isabella", "wife", "Work. Claro. This is the word you use when the sentence is too expensive.", 286],
    ["isabella", "wife", "Thursday matters to me. I need to know it matters to you.", 240],
  ];
  return rows.map(([wifeId, role, text, minutes], index) => ({ id: `msg-${index}`, wifeId, role, text, at: ago(now, minutes) }));
}

function createMemories(now: Date): Memory[] {
  const days = schedule(now);
  const on = (offset: number) => format(addDays(now, offset), "MMMM d");
  const rows: Array<Omit<Memory, "learnedAt"> & { daysAgo: number }> = [
    { id: "s-anniversary", wifeId: "sophia", kind: "milestone", title: `Anniversary, ${on(days.anniversary)}`, detail: "Four years. The first date was at a tile warehouse. She still brings it up as evidence that you've always been like this.", source: "calendar", pinned: true, daysAgo: 351 },
    { id: "s-lilies", wifeId: "sophia", kind: "sensitive", title: "No lilies", detail: "They were at her father's funeral. Never send them, not even as filler.", source: "conversation", daysAgo: 212 },
    { id: "s-oil", wifeId: "sophia", kind: "preference", title: "The olive oil rule", detail: "Single-estate Greek. The tin, not the bottle. She checks.", source: "conversation", daysAgo: 18 },
    { id: "s-lisbon", wifeId: "sophia", kind: "sensitive", title: "The Lisbon flights", detail: "Postponed twice. She has a theory about why and hasn't said it out loud yet.", source: "conversation", daysAgo: 46 },
    { id: "s-lamp", wifeId: "sophia", kind: "gift", title: "Green tile lamp, Studio Kō", detail: "She saved it to her studio board three weeks ago.", source: "conversation", daysAgo: 21 },
    { id: "s-espresso", wifeId: "sophia", kind: "preference", title: "6:40, balcony, no phone", detail: "Espresso before conversation. Speak before the first sip and you're background noise.", source: "manual", daysAgo: 160 },
    { id: "s-tile", wifeId: "sophia", kind: "logistics", title: "Tile order pickup", detail: "Mission Tile on 9th Street. The order is under Marchetti. They close at 4.", source: "calendar", daysAgo: 3 },

    { id: "o-birthday", wifeId: "olivia", kind: "milestone", title: `Birthday, ${on(days.birthday)}`, detail: "She wants a surprise and hates being surprised badly. The difference is all in the planning.", source: "calendar", pinned: true, daysAgo: 290 },
    { id: "o-jessica", wifeId: "olivia", kind: "sensitive", title: "Jessica, from art school", detail: "Her closest friend. Recently divorced, and they aren't speaking. She hasn't said why, so don't bring it up first.", source: "conversation", daysAgo: 33 },
    { id: "o-rumours", wifeId: "olivia", kind: "gift", title: "Rumours, 1977 Japanese pressing", detail: "She's looked at the same listing twice.", source: "conversation", daysAgo: 9 },
    { id: "o-light", wifeId: "olivia", kind: "preference", title: "Lighting is a dealbreaker", detail: "She'll leave a restaurant over fluorescents. Window table or nothing.", source: "conversation", daysAgo: 40 },
    { id: "o-matcha", wifeId: "olivia", kind: "preference", title: "Matcha, precisely", detail: "Iced, oat, one extra scoop. Never hot after 11. She will send it back.", source: "manual", daysAgo: 122 },
    { id: "o-marbella", wifeId: "olivia", kind: "logistics", title: "Marbella in June", detail: "Her sister's wedding. Two days minimum. One day is a message, not a trip.", source: "calendar", daysAgo: 64 },
    { id: "o-father", wifeId: "olivia", kind: "sensitive", title: "Sunday calls to her father", detail: "Call, don't text. He never answers texts and she takes it personally.", source: "conversation", daysAgo: 88 },

    { id: "i-thursday", wifeId: "isabella", kind: "logistics", title: "Thursday, 9 PM, Il Fiorista", detail: "Under her name, tasting menu. The table by the kitchen is the good one.", source: "calendar", pinned: true, daysAgo: 1 },
    { id: "i-late", wifeId: "isabella", kind: "sensitive", title: "Being late", detail: "She'd rather hear “I'm late” than a story about why.", source: "conversation", daysAgo: 1 },
    { id: "i-flamenco", wifeId: "isabella", kind: "preference", title: "Flamenco, carefully", detail: "She danced until she was 19. Never ask her to perform, and never call it a hobby.", source: "conversation", daysAgo: 75 },
    { id: "i-lisbon", wifeId: "isabella", kind: "sensitive", title: "The word “should”", detail: "She says Barcelona is where she should have stayed. The “should” is the entire conversation.", source: "conversation", daysAgo: 52 },
    { id: "i-tablecloth", wifeId: "isabella", kind: "gift", title: "Her grandmother's tablecloth", detail: "Hand-embroidered, lost in 2019. A replacement must never be presented as the original.", source: "conversation", daysAgo: 110 },
    { id: "i-wine", wifeId: "isabella", kind: "preference", title: "Natural wine", detail: "Nothing described as “funky”. Bodega Garzón is always safe.", source: "manual", daysAgo: 140 },
    { id: "i-mother", wifeId: "isabella", kind: "sensitive", title: "Sunday calls to her mother", detail: "Don't ask how it went unless she brings it up.", source: "conversation", daysAgo: 95 },
  ];
  return rows.map(({ daysAgo, ...row }) => ({ ...row, learnedAt: ago(now, daysAgo * 1440) }));
}

function createEvents(now: Date): CalendarEvent[] {
  const days = schedule(now);
  const at = (offset: number, hour: number, minute = 0) => {
    const day = addDays(startOfDay(now), offset);
    day.setHours(hour, minute, 0, 0);
    return iso(day);
  };
  const rows: Array<Omit<CalendarEvent, "id">> = [
    { wifeId: "isabella", title: "Wine tasting", start: at(-3, 19), durationMins: 120, location: "Bar Jabuticaba" },
    { wifeId: "olivia", title: "Call about insurance", start: at(-2, 11), durationMins: 45, location: "Phone" },
    { wifeId: "sophia", title: "Dinner at home", start: at(-1, 20), durationMins: 120, location: "Home" },
    { wifeId: "isabella", title: "Dinner, tasting menu", start: at(days.thursday, 21), durationMins: 150, location: "Il Fiorista", notes: "Under her name. Be there at 8:50." },
    { wifeId: "olivia", title: "Dinner, window table", start: at(days.friday, 20), durationMins: 120, location: "Rosewater", notes: "Candles. You asked about the bulbs." },
    { wifeId: "sophia", title: "Dinner at Le Fantôme", start: at(days.saturday, 20), durationMins: 180, location: "Le Fantôme" },
    { wifeId: "olivia", title: "Drinks with Priya", start: at(days.saturday, 20, 30), durationMins: 120, location: "Bar Part Time" },
    { wifeId: "olivia", title: "Confirm the florist", start: at(days.saturday + 2, 10), durationMins: 45, location: "Bloom & Stem", tentative: true },
    { wifeId: "isabella", title: "Gallery opening", start: at(days.saturday + 3, 18), durationMins: 120, location: "Minnesota Street" },
    { wifeId: "sophia", title: "Dinner with her parents", start: at(days.parents, 19), durationMins: 150, location: "Sausalito" },
    { wifeId: "isabella", title: "Dinner with her editor", start: at(days.parents, 19, 30), durationMins: 120, location: "Zuni Café" },
    { wifeId: "olivia", title: "Birthday dinner", start: at(days.birthday, 20), durationMins: 180, location: "To be decided", tentative: true, notes: "Don't let her pick. She'll pick somewhere with bad lighting." },
    { wifeId: "sophia", title: "Pick up the tile order", start: at(days.saturday + 6, 12), durationMins: 45, location: "Mission Tile" },
    { wifeId: "olivia", title: "Tennis clinic", start: at(days.saturday + 7, 9), durationMins: 90, location: "Golden Gate Park" },
    { wifeId: "isabella", title: "Flamenco", start: at(days.saturday + 8, 20), durationMins: 150, location: "Palace of Fine Arts", tentative: true },
    { wifeId: "sophia", title: "Walk at Lands End", start: at(days.saturday + 8, 10), durationMins: 90, location: "Lands End Trail", tentative: true },
    { wifeId: "olivia", title: "Lunch with her father", start: at(days.saturday + 8, 13), durationMins: 120, location: "Albany" },
    { wifeId: "sophia", title: "Anniversary dinner", start: at(days.anniversary, 19, 30), durationMins: 180, location: "To be decided", tentative: true },
  ];
  return rows.map((row, index) => ({ ...row, id: `event-${index}` }));
}

function createGifts(): Gift[] {
  const rows: Array<Omit<Gift, "id">> = [
    { wifeId: "sophia", name: "Hand-thrown matcha bowl", price: 180, occasion: "Anniversary", reason: "Same kiln as the cup she broke in March. She's mentioned the glaze twice.", status: "approved" },
    { wifeId: "sophia", name: "Remainder, first edition", price: 420, occasion: "Anniversary", reason: "Her annotated copy is falling apart. This is the edition she borrowed in 2014.", status: "idea" },
    { wifeId: "sophia", name: "Two nights at Post Ranch Inn", price: 2400, occasion: "Anniversary", reason: "She saved the drive to a board called “later”. It's well over budget.", status: "idea" },
    { wifeId: "olivia", name: "Rumours, 1977 Japanese pressing", price: 260, occasion: "Birthday", reason: "She's looked at the same listing twice.", status: "idea" },
    { wifeId: "olivia", name: "Vintage signet ring, 9k", price: 490, occasion: "Birthday", reason: "The flat one she described as “not trying”.", status: "idea" },
    { wifeId: "olivia", name: "Courtside seats", price: 380, occasion: "Birthday", reason: "She booked a trial tennis session and told no one but you.", status: "idea" },
    { wifeId: "isabella", name: "Six bottles, Bodega Garzón", price: 340, occasion: "Just because", reason: "Always safe. Add one producer she hasn't tried.", status: "approved" },
    { wifeId: "isabella", name: "Front row, flamenco", price: 220, occasion: "Just because", reason: "She stopped dancing at 19. She never stopped watching.", status: "idea" },
    { wifeId: "isabella", name: "Embroidered linen tablecloth", price: 480, occasion: "Anniversary", reason: "From her grandmother's village. Give it as a find, never as a replacement.", status: "idea" },
    { wifeId: "sophia", name: "Olive oil, 3 L tin", price: 95, occasion: "Just because", reason: "She was running low and wasn't going to ask.", status: "bought" },
    { wifeId: "olivia", name: "Iced matcha set", price: 74, occasion: "Just because", reason: "Replaces the one she left at the studio.", status: "bought" },
    { wifeId: "isabella", name: "Linen apron, ivory", price: 130, occasion: "Just because", reason: "She complained about the straps on hers twice.", status: "bought" },
  ];
  return rows.map((row, index) => ({ ...row, id: `gift-${index}` }));
}

function createReviews(now: Date): Review[] {
  return [
    {
      id: "jessica",
      wifeId: "olivia",
      title: "Olivia asked who Jessica is",
      status: "open",
      openedAt: ago(now, 119),
      summary:
        "I stopped before drafting. You know two people called Jessica, and only one of them is anything to do with Olivia. I can't tell which one she means, and guessing could put someone from Sophia's side into this conversation.",
      found: [
        "Olivia has a close friend called Jessica. They aren't speaking at the moment.",
        "There's another Jessica in a different relationship. I haven't opened that memory here.",
        "It's two words with no question mark. When she writes like that, she already has a theory.",
      ],
      advice: "Ask which one, or offer to talk in person. Don't open with “just”. She reads it as a tell.",
      outcome: "reply",
      options: [
        { id: "which", label: "Ask which one", text: "Which Jessica? The only one you ever mention is the one you're not talking to.", recommended: true },
        { id: "person", label: "Talk in person", text: "Longer answer than a text. Ask me on Friday, by the window, under the good lighting." },
        { id: "plain", label: "Keep it short", text: "Depends which one. Who brought her up?" },
      ],
    },
    {
      id: "ring",
      wifeId: "olivia",
      title: "One ring is on two lists",
      status: "open",
      openedAt: ago(now, 190),
      summary:
        "The signet ring you're considering for Olivia is very close to one Isabella saved last year. Nothing has been ordered. If they ever compare, it would look like you bought in bulk.",
      found: [
        "Olivia's idea: vintage signet ring, 9k, $490.",
        "Isabella saved “signet rings” fourteen months ago and hasn't mentioned them since.",
        "Isabella's list already has the embroidered tablecloth, which suits her better.",
      ],
      advice: "Keep the ring for Olivia and leave rings off Isabella's list.",
      outcome: "settle",
      options: [
        { id: "keep", label: "Keep it for Olivia", text: "The ring stays on Olivia's list. Isabella's list won't suggest rings.", recommended: true },
        { id: "drop", label: "Drop the ring", text: "Take it off the list. Olivia still has the record and the courtside seats." },
      ],
    },
    {
      id: "street",
      wifeId: "sophia",
      title: "Two dinners on the same street",
      status: "resolved",
      openedAt: ago(now, 1500),
      summary: "Sophia's table was 400 yards from the bar where you were meeting Olivia the night after. The two evenings didn't overlap, but the staff do.",
      found: ["Both places were in Hayes Valley, one night apart.", "Le Fantôme had a table for the same time."],
      advice: "Move Sophia's dinner. She prefers the room at Le Fantôme anyway.",
      outcome: "settle",
      options: [],
      resolution: "You moved Sophia's dinner to Le Fantôme.",
    },
  ];
}

export const STATE_VERSION = 2;

export function createInitialState(now = new Date()): DemoState {
  return {
    version: STATE_VERSION,
    account: { name: "Daniel Hart", email: "daniel@example.com", plan: "triple" },
    wives: createWives(now),
    messages: createMessages(now),
    memories: createMemories(now),
    events: createEvents(now),
    keptConflicts: [],
    gifts: createGifts(),
    reviews: createReviews(now),
    drafts: {
      sophia: {
        id: "draft-sophia",
        wifeId: "sophia",
        intent: "date",
        options: [
          "Leaving at 8:15. I have the good olive oil. The tin this time.",
          "Home by 8:40. I'm voting for whichever tile is losing.",
        ],
        index: 0,
        memoryIds: ["s-oil"],
        at: ago(now, 11),
      },
      olivia: null,
      isabella: {
        id: "draft-isabella",
        wifeId: "isabella",
        intent: "date",
        options: ["It does. I'll be at the table at 8:50, and there won't be a story.", "Thursday is yours. 8:50, phone off."],
        index: 0,
        memoryIds: ["i-thursday", "i-late"],
        at: ago(now, 239),
      },
    },
    settings: { autoDraft: true, leakCheck: true, conflictAlerts: true, dateReminders: true, moodAlerts: true },
  };
}

/**
 * Prerendering can't read the clock, so the server renders against this fixed
 * moment. The browser seeds the demo against the actual present.
 */
export const DEMO_NOW = new Date("2026-11-18T20:16:00-08:00");
