"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Bell, CreditCard, Database, MessageSquareText, User } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/controls";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useDemo } from "@/lib/store";
import type { PlanId, Settings } from "@/lib/types";
import { AppPage } from "../page";
import { exportFile } from "../shell";
import { Card, rowClass } from "../ui";

const SECTIONS = [
  { id: "account", label: "Account", icon: User },
  { id: "drafting", label: "Drafting", icon: MessageSquareText },
  { id: "alerts", label: "Alerts", icon: Bell },
  { id: "plan", label: "Plan", icon: CreditCard },
  { id: "data", label: "Your data", icon: Database },
] as const;

const PLAN_NAMES: Record<PlanId, string> = { monogamy: "Solo", dual: "Duo", triple: "Trio", enterprise: "Enterprise" };

export function SettingsScreen() {
  const params = useSearchParams();
  const section = SECTIONS.find((item) => item.id === params.get("section")) ?? SECTIONS[0];

  return (
    <AppPage
      listTitle="Settings"
      list={
        <ul className="space-y-px">
          {SECTIONS.map((item) => (
            <li key={item.id}>
              <Link href={`/dashboard/settings?section=${item.id}`} aria-current={item.id === section.id ? "page" : undefined} className={rowClass(item.id === section.id)}>
                <item.icon className="size-4 text-faint" />
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      }
      title={<span className="font-medium">Settings</span>}
    >
      <div className="slim-scroll flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-[640px] px-4 pb-16 pt-8">
          <h1 className="mb-5 font-[family-name:var(--font-display)] text-[22px] tracking-[-0.02em]">{section.label}</h1>
          {section.id === "account" && <AccountSection />}
          {section.id === "drafting" && (
            <Card className="divide-y divide-line">
              <Toggle name="autoDraft" title="Draft replies automatically" note="A draft is ready whenever someone writes to you. You still approve each one." />
              <Toggle name="leakCheck" title="Check drafts for other people's details" note="Holds a draft that mentions a name or place from another relationship." />
            </Card>
          )}
          {section.id === "alerts" && (
            <Card className="divide-y divide-line">
              <Toggle name="conflictAlerts" title="Double bookings" note="When plans with two people overlap." />
              <Toggle name="dateReminders" title="Birthdays and anniversaries" note="Two weeks ahead, if you haven't chosen a gift." />
              <Toggle name="moodAlerts" title="Changes in mood" note="When someone is quieter than usual." />
            </Card>
          )}
          {section.id === "plan" && <PlanSection />}
          {section.id === "data" && <DataSection />}
        </div>
      </div>
    </AppPage>
  );
}

function SettingRow({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <div className="flex min-h-14 flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-3">
      <div className="min-w-0 flex-1 basis-[200px]">
        <p className="font-medium">{title}</p>
        {note && <p className="mt-0.5 text-[12.5px] text-faint">{note}</p>}
      </div>
      {children}
    </div>
  );
}

function Toggle({ name, title, note }: { name: keyof Settings; title: string; note: string }) {
  const { state, updateSettings } = useDemo();
  return (
    <div className="flex items-center justify-between gap-8 px-4 py-3">
      <div>
        <p className="font-medium">{title}</p>
        <p className="mt-0.5 text-[12.5px] text-faint">{note}</p>
      </div>
      <Switch aria-label={title} checked={state.settings[name]} onCheckedChange={(checked) => updateSettings({ [name]: checked })} />
    </div>
  );
}

function AccountSection() {
  const { state, updateAccount } = useDemo();
  const [name, setName] = useState(state.account.name);
  const [email, setEmail] = useState(state.account.email);
  return (
    <Card className="divide-y divide-line">
      <SettingRow title="Name">
        <Input aria-label="Name" value={name} onChange={(event) => setName(event.target.value)} onBlur={() => (name.trim() ? updateAccount({ name: name.trim() }) : setName(state.account.name))} className="w-[240px]" />
      </SettingRow>
      <SettingRow title="Email" note="Only kept in this browser. The demo never writes to it.">
        <Input
          type="email"
          aria-label="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          onBlur={(event) => (event.target.value && event.target.validity.valid ? updateAccount({ email }) : setEmail(state.account.email))}
          className="w-[240px]"
        />
      </SettingRow>
    </Card>
  );
}

function PlanSection() {
  const { state } = useDemo();
  return (
    <Card>
      <SettingRow title={PLAN_NAMES[state.account.plan]} note="This is a demo, so nothing is charged.">
        <Button asChild size="xs" variant="outline">
          <Link href="/pricing">Compare plans</Link>
        </Button>
      </SettingRow>
    </Card>
  );
}

function DataSection() {
  const { state, exportDemo, resetDemo } = useDemo();
  const [confirming, setConfirming] = useState(false);
  return (
    <>
      <Card className="divide-y divide-line">
        <SettingRow title="Download everything" note={`${state.messages.length} messages, ${state.memories.length} memories and ${state.events.length} plans as one JSON file.`}>
          <Button size="xs" variant="outline" onClick={() => exportFile(exportDemo())}>
            Download
          </Button>
        </SettingRow>
        <SettingRow title="Start the demo over" note="Puts back the original people, messages and plans. Your changes are lost.">
          <Button size="xs" variant="outline" className="text-red" onClick={() => setConfirming(true)}>
            Start over
          </Button>
        </SettingRow>
      </Card>
      <Dialog open={confirming} onOpenChange={setConfirming}>
        <DialogContent className="max-w-[380px] gap-3 p-5 text-[13px]">
          <DialogTitle className="text-[15px] font-semibold">Start the demo over?</DialogTitle>
          <DialogDescription className="text-[13px]">Everything you changed in this browser will be replaced with the original sample data.</DialogDescription>
          <div className="mt-1 flex justify-end gap-1.5">
            <Button size="xs" variant="ghost" onClick={() => setConfirming(false)}>
              Cancel
            </Button>
            <Button
              size="xs"
              variant="destructive"
              onClick={() => {
                resetDemo();
                setConfirming(false);
                toast("The demo is back to how it started");
              }}
            >
              Start over
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
