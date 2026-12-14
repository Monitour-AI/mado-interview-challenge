// Monitour Assistant: checking citations and trimming tool results
//
// The assistant answers questions like "what happened at Site 4 last night?".
// It cites alerts in its answer as [alert:<id>]. The model sometimes invents
// ids, so every cited id must be checked against what the tools returned.
//
// Implement the three functions so the tests in citations.test.ts pass.

export interface ToolAlert {
  id: string;
  propertyId: string;
  detectionClass: string; // for example "person", "vehicle", "trespass"
  createdAt: string; // ISO 8601, for example "2026-12-13T02:15:00Z"
}

// Part 1
// Find every [alert:<id>] in `answer`. An id is valid if it appears in
// `toolResults`, otherwise invalid. Each list has no duplicates and keeps the
// order in which ids first appear in the answer.
export function validateCitations(
  answer: string,
  toolResults: ToolAlert[],
): { valid: string[]; invalid: string[] } {
  // TODO
  throw new Error('not implemented');
}

// Part 2
// A tool can return hundreds of alerts, too many to send back to the model.
// Return at most `maxRows` alerts, newest first, plus counts per detection
// class computed over ALL alerts, the total, and whether rows were cut.
export function summarizeAlerts(
  alerts: ToolAlert[],
  maxRows: number,
): {
  rows: ToolAlert[];
  countsByClass: Record<string, number>;
  total: number;
  truncated: boolean;
} {
  // TODO
  throw new Error('not implemented');
}

// Part 3 (stretch)
// Turn valid citations into markdown links to the dashboard, for example
// [alert:a1] becomes [alert a1](/alerts/a1). Replace invalid citations with
// the text "[unverified]".
export function renderAnswer(answer: string, toolResults: ToolAlert[]): string {
  // TODO
  throw new Error('not implemented');
}
