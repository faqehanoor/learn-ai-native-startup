// Step 41: outreach batch drafting. Pure, no network, no sending.
// Reads tracker rows (IDs/segment/status/date only) and drafts the next batch
// for founder approval. Nothing here sends a message.

export type TrackerRow = {
  id: string;
  segment: string;
  status: string;
  date: string; // YYYY-MM-DD or empty
  experiment: string;
  notes?: string;
};

export type DraftMessage = {
  id: string;
  experiment: string;
  action: "first-message" | "follow-up-1" | "follow-up-2";
  template: "A" | "B";
  reason: string;
};

export type DraftBatch = {
  generatedAt: string;
  requiresApproval: true;
  sendsNothing: true;
  messages: DraftMessage[];
  skipped: Array<{ id: string; reason: string }>;
};

const DAY_MS = 24 * 60 * 60 * 1000;

function daysBetween(from: string, to: string): number | null {
  if (!from || !to) return null;
  const a = Date.parse(from);
  const b = Date.parse(to);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  return Math.floor((b - a) / DAY_MS);
}

function templateFor(experiment: string): "A" | "B" {
  return experiment === "exp-03" ? "B" : "A";
}

export function draftOutreachBatch(rows: TrackerRow[], today: string): DraftBatch {
  const messages: DraftMessage[] = [];
  const skipped: Array<{ id: string; reason: string }> = [];

  for (const row of rows) {
    const id = row.id?.trim();
    if (!id) continue;
    const status = (row.status || "").trim().toLowerCase();
    const date = (row.date || "").trim();
    const experiment = (row.experiment || "").trim();

    if (status === "stopped" || status === "no" || status === "replied" || status === "call" || status === "demo" || status === "pilot") {
      skipped.push({ id, reason: `status ${status} - no outreach` });
      continue;
    }

    if (status === "new") {
      messages.push({ id, experiment, action: "first-message", template: templateFor(experiment), reason: "new contact, no message sent yet" });
      continue;
    }

    if (status === "contacted-1") {
      const age = daysBetween(date, today);
      if (age === null) {
        skipped.push({ id, reason: "contacted-1 but no valid date" });
      } else if (age >= 3) {
        messages.push({ id, experiment, action: "follow-up-1", template: templateFor(experiment), reason: `contacted-1 ${age} days ago (>=3)` });
      } else {
        skipped.push({ id, reason: `contacted-1 ${age} days ago (<3)` });
      }
      continue;
    }

    if (status === "contacted-2") {
      const age = daysBetween(date, today);
      if (age === null) {
        skipped.push({ id, reason: "contacted-2 but no valid date" });
      } else if (age >= 4) {
        messages.push({ id, experiment, action: "follow-up-2", template: templateFor(experiment), reason: `contacted-2 ${age} days ago (>=4, final follow-up)` });
      } else {
        skipped.push({ id, reason: `contacted-2 ${age} days ago (<4)` });
      }
      continue;
    }

    skipped.push({ id, reason: `unhandled status ${status || "(empty)"}` });
  }

  return { generatedAt: today, requiresApproval: true, sendsNothing: true, messages, skipped };
}

export function parseTrackerCsv(csv: string): TrackerRow[] {
  const lines = csv.replace(/\r\n/g, "\n").split("\n").filter((l) => l.trim().length > 0);
  if (lines.length === 0) return [];
  const header = lines[0].split(",").map((h) => h.trim());
  const idx = (name: string) => header.indexOf(name);
  const idI = idx("id");
  const segI = idx("segment");
  const statusI = idx("status");
  const dateI = idx("date");
  const expI = idx("experiment");
  const notesI = idx("notes");
  return lines.slice(1).map((line) => {
    const cols = line.split(",");
    return {
      id: cols[idI] ?? "",
      segment: cols[segI] ?? "",
      status: cols[statusI] ?? "",
      date: cols[dateI] ?? "",
      experiment: cols[expI] ?? "",
      notes: notesI >= 0 ? cols[notesI] ?? "" : "",
    };
  });
}
