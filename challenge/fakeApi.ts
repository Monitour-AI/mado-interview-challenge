// A pretend Monitour API. You do not need to change this file.

export interface Alert {
  id: string;
  title: string;
}

const ALERTS: Record<string, Alert> = {
  a1: { id: 'a1', title: 'Person at loading dock' },
  a2: { id: 'a2', title: 'Vehicle in fire lane' },
  a3: { id: 'a3', title: 'Gate left open' },
};

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Resolves with the alert after a short delay.
// Rejects with an Error("not found") for an unknown id.
// The id "slow" takes 500 ms and then resolves.
export async function fetchAlert(id: string): Promise<Alert> {
  if (id === 'slow') {
    await wait(500);
    return { id: 'slow', title: 'Slow alert' };
  }
  await wait(10);
  const alert = ALERTS[id];
  if (!alert) throw new Error('not found');
  return alert;
}
