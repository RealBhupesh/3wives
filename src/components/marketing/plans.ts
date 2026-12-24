export type PlanId = "monogamy" | "dual" | "triple";

export interface Plan {
  id: PlanId;
  name: string;
  price: number;
  annual: number;
  tagline: string;
  description: string;
  features: string[];
  cta: string;
  recommended?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: "monogamy",
    name: "Solo",
    price: 0,
    annual: 0,
    tagline: "For one relationship.",
    description: "A private space for one relationship, with memory, reminders and drafting.",
    features: [
      "One private memory",
      "Up to 250 memories",
      "Birthday and anniversary reminders",
      "Drafts in your voice",
      "Community support",
    ],
    cta: "Start free",
  },
  {
    id: "dual",
    name: "Duo",
    price: 19,
    annual: 15,
    tagline: "For two, kept fully apart.",
    description: "Two isolated spaces, shared scheduling intelligence, and conflict prevention.",
    features: [
      "Two private memories",
      "Up to 5,000 memories",
      "Double-booking alerts",
      "Gift suggestions",
      "Mood notes",
      "Email support",
    ],
    cta: "Choose Duo",
  },
  {
    id: "triple",
    name: "Trio",
    price: 49,
    annual: 39,
    tagline: "For three, with every safeguard.",
    description: "The complete platform. Three isolated spaces, priority support, and a hold on awkward questions.",
    features: [
      "Three private memories",
      "Unlimited memories, within fair use",
      "Double bookings found and resolved",
      "Awkward questions held for you",
      "Gift budgets for each relationship",
      "Fastest drafts",
      "Priority support",
    ],
    cta: "Start Trio",
    recommended: true,
  },
];
