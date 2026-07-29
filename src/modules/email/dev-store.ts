import type { EmailContent } from "./templates";

export interface SentEmailRecord extends EmailContent {
  id: string;
  to: string;
  sentAt: string;
}

const globalForEmail = globalThis as unknown as {
  __emailDevStore?: SentEmailRecord[];
};

const store: SentEmailRecord[] =
  globalForEmail.__emailDevStore ?? (globalForEmail.__emailDevStore = []);

const MAX_RECORDS = 100;

export function recordDevEmail(to: string, content: EmailContent) {
  store.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    to,
    sentAt: new Date().toISOString(),
    ...content,
  });
  if (store.length > MAX_RECORDS) store.length = MAX_RECORDS;
}

export function getDevEmails() {
  return store;
}
