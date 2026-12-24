import { ArrowLink, SectionHeading, FeatureFrame } from "./section";
import { TwinDemo } from "./feature-twin";
import { IsolationDemo } from "./feature-isolation";
import { CollisionDemo } from "./feature-collision";
import { AnniversaryDemo } from "./feature-anniversary";
import { EmotionalDemo } from "./feature-emotional";
import { GiftDemo } from "./feature-gift";
import { IncidentDemo } from "./feature-incident";

function CompactFeature({
  title,
  description,
  children,
  id,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <div id={id} className="flex min-w-0 scroll-mt-24 flex-col">
      <div className="stage flex flex-1 items-center">
        <div className="w-full min-w-0">{children}</div>
      </div>
      <h3 className="heading mt-6 text-[24px]">{title}</h3>
      <p className="mt-2 max-w-[480px] text-[16px] leading-relaxed text-muted">{description}</p>
    </div>
  );
}

export function FeaturesSection() {
  return (
    <section id="product" className="container-page scroll-mt-20 py-16 md:py-24">
      <SectionHeading
        title="Seven systems. One identity."
        description="Every layer of the stack exists for the same reason: three relationships must feel like three complete lives, while remaining one coherent operation."
        action={<ArrowLink href="/engine">Inspect the engine</ArrowLink>}
      />

      <div className="mt-8 md:mt-10">
        <FeatureFrame
          id="twin"
          title="Replies that sound like you, because they learn from you."
          description="The conversational twin learns vocabulary, rhythm, humor, emoji habits, and tone from your own messages. Drafts arrive in your voice, never a generic one, and nothing is sent without you."
          bullets={[
            "Per-relationship voice model trained on your own messages",
            "Style match scored before any draft is surfaced",
            "Memory-grounded replies with explicit references",
          ]}
          link={{ href: "/dashboard/conversations", label: "Open conversations" }}
        >
          <TwinDemo />
        </FeatureFrame>

        <FeatureFrame
          id="isolation"
          title="Each relationship is its own private world."
          description="Each relationship owns a separate vector memory namespace with its own retrieval key. The router resolves identity before it touches memory. There is no shared buffer to leak."
          bullets={[
            "One namespace per relationship, cryptographically separated",
            "Cross-context reads blocked at the policy layer, not the prompt layer",
            "Every access attempt written to an immutable audit trail",
          ]}
          reverse
          link={{ href: "/dashboard/memory", label: "Inspect the memory vault" }}
        >
          <IsolationDemo />
        </FeatureFrame>

        <FeatureFrame
          id="collision"
          title="Conflicts resolved before they reach your calendar."
          description="The collision engine reads three calendars, travel buffers, and conversational commitments. When two plans overlap, it proposes a considerate change before the conflict ever reaches you."
          bullets={[
            "Overlap detection across all three calendars",
            "Automatic reschedule with a plausible, per-context reason",
            "Zero cross-context references in the generated explanation",
          ]}
          link={{ href: "/dashboard/calendar", label: "Open calendar & collisions" }}
        >
          <CollisionDemo />
        </FeatureFrame>
      </div>

      <FeatureFrame
        id="anniversary"
        title="Every date remembered. Every gift considered."
        description="Occasions are resolved once, then armed across redundant reminders. Gift history is checked before any recommendation reaches you."
        reverse
        link={{ href: "/dashboard/gifts", label: "Open gift intelligence" }}
      >
        <AnniversaryDemo />
      </FeatureFrame>

      <div className="py-10 md:py-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-8">
          <CompactFeature
            id="emotional"
            title="Understand how each person is really feeling."
            description="An independent emotional context model per relationship. The recommendation changes before the conversation does."
          >
            <EmotionalDemo />
          </CompactFeature>
          <CompactFeature
            id="gift"
            title="Thoughtful gifts, chosen for who they are."
            description="Every suggestion is weighed against her interests, the occasion, and what you have already given."
          >
            <GiftDemo />
          </CompactFeature>
        </div>
      </div>

      <div>
        <FeatureFrame
          id="incident"
          title="When something goes wrong, a calm plan in seconds."
          description="When a difficult question arrives, 3Wives pauses all drafting, gathers the relevant context, and prepares three considered responses for you to choose from. Nothing is sent without you."
          bullets={[
            "Identity resolution across every namespace in under 300ms",
            "Response staging with confidence and risk scores",
            "Damage control sequence with a complete audit trail",
          ]}
          reverse
          link={{ href: "/dashboard/incidents", label: "Open incident center" }}
        >
          <IncidentDemo />
        </FeatureFrame>
      </div>
    </section>
  );
}
