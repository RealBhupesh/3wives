import { DraftStill } from "./stills";
import { Canvas, Heading, Section } from "./section";
import type { PAINTINGS } from "@/components/brand/paintings";
import type { WifeId } from "@/lib/types";

const VOICES: { id: WifeId; painting: keyof typeof PAINTINGS; name: string; text: string; note: string }[] = [
  {
    id: "sophia",
    painting: "wheat",
    name: "Sophia",
    text: "Twenty minutes behind. Start the crossword without me and leave the bad clues.",
    note: "Full sentences and dry humor. She notices when you skip either.",
  },
  {
    id: "olivia",
    painting: "lilies",
    name: "Olivia",
    text: "20 min late. Do not let them seat us under the fluorescents.",
    note: "Short, and a joke only if there's a plan attached.",
  },
  {
    id: "isabella",
    painting: "snow",
    name: "Isabella",
    text: "I'm twenty minutes late and I don't have a story. I'm just late.",
    note: "Direct. She'll hear the excuse before you've finished writing it.",
  },
];

export function Voices() {
  return (
    <Section id="product">
      <Heading lead="You're running late." rest="You wouldn't tell all three of them the same way." />
      <div className="mt-10 grid gap-x-2 gap-y-10 md:mt-14 md:grid-cols-3">
        {VOICES.map((voice) => (
          <div key={voice.id} className="min-w-0">
            <Canvas painting={voice.painting} sizes="(min-width: 768px) 520px, 100vw" className="flex h-[300px] items-center p-4 md:h-[380px] md:p-5">
              <DraftStill person={voice.id} name={voice.name} text={voice.text} />
            </Canvas>
            <h3 className="mt-5 text-[20px] tracking-[-0.02em]">{voice.name}</h3>
            <p className="lede mt-1 max-w-[340px]">{voice.note}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
