import { createSecureUuid } from "./rfq-idempotency.ts";

// A builder passes its fields to /rfq during client navigation in this tab.
// Only an unrelated reference travels in the URL. Do not persist buyer text.
export type RfqBrief = {
  productRequirements: string;
  quantity: string;
  country?: string;
};

type PendingBrief = {
  value: RfqBrief;
  deadline: number;
  timer: ReturnType<typeof setTimeout>;
};

const pending = new Map<string, PendingBrief>();
const lifetime = 2 * 60_000;

function discard(id: string) {
  const brief = pending.get(id);
  if (brief) {
    clearTimeout(brief.timer);
    pending.delete(id);
  }
}

export function stageRfqBrief(value: RfqBrief) {
  const id = createSecureUuid();
  const timer = setTimeout(() => discard(id), lifetime);
  pending.set(id, { value, deadline: Date.now() + lifetime, timer });
  return `/rfq?brief=${id}`;
}

export function takeRfqBrief(id: string): RfqBrief | undefined {
  const brief = pending.get(id);
  discard(id);
  return brief && Date.now() < brief.deadline ? brief.value : undefined;
}
