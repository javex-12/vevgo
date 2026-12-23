import type { Role } from "../data/content";

export type WaitlistEntry = {
  role: Role;
  name: string;
  contact: string;
  city: string;
  at: string;
};

const KEY = "vevgo-waitlist";

export function saveWaitlist(entry: Omit<WaitlistEntry, "at">) {
  const next: WaitlistEntry = { ...entry, at: new Date().toISOString() };
  const previous = readWaitlist();
  previous.push(next);
  localStorage.setItem(KEY, JSON.stringify(previous));
  return next;
}

export function readWaitlist(): WaitlistEntry[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as WaitlistEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isValidContact(value: string) {
  const compact = value.replace(/[\s-]/g, "");
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phone = /^(?:\+?234|0)[789]\d{9}$/;
  return email.test(compact) || phone.test(compact);
}
