import { Avatar } from "@/components/app/ui";
import type { WifeId } from "@/lib/types";
import { Section, SectionHead } from "./section";

const VOICES: { id: WifeId; name: string; text: string; note: string }[] = [
  {
    id: "sophia",
    name: "Sophia",
    text: "Twenty minutes behind. Start the crossword without me and leave the bad clues.",
    note: "Full sentences and dry humor. She notices when you skip either.",
  },
  {
    id: "olivia",
    name: "Olivia",
    text: "20 min late. Do not let them seat us under the fluorescents.",
    note: "Short, and a joke only if there's a plan attached.",
  },
  {
    id: "isabella",
    name: "Isabella",
    text: "I'm twenty minutes late and I don't have a story. I'm just late.",
    note: "Direct. She'll hear the excuse before you've finished writing it.",
  },
];

export function Voices() {
  return (
    <Section className="grid gap-x-12 gap-y-10 lg:grid-cols-[5fr_7fr]">
      <SectionHead title="You're running late" body="You wouldn't tell all three of them the same way. Neither does it." className="lg:sticky lg:top-28 lg:self-start" />
      <ul>
        {VOICES.map((voice) => (
          <li key={voice.id} className="grid gap-x-8 gap-y-4 border-t border-line-strong py-8 last:pb-0 md:grid-cols-[180px_1fr]">
            <div className="flex items-center gap-3 self-start">
              <Avatar person={voice.id} size={36} />
              <span className="text-[16px]">{voice.name}</span>
            </div>
            <div>
              <p className="max-w-[24em] text-[26px] leading-[1.15] tracking-[-0.03em] md:text-[32px]">{voice.text}</p>
              <p className="lede mt-4">{voice.note}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
