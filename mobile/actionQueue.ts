// Operator Mobile App: offline action queue
//
// An operator taps "acknowledge" on an alert while their phone has no signal.
// The app must remember the action and send it when the connection returns.
//
// Implement the ActionQueue class so the tests in actionQueue.test.ts pass.
//
// Rules
// 1. pending() returns queued actions, oldest first.
// 2. Only the latest action per alert matters. Enqueueing a new action for an
//    alert that already has a pending action replaces the old one.
// 3. flush(send) sends pending actions oldest first:
//    - "ok": the action is done; remove it and report its id in `sent`.
//    - "conflict": the server says the alert was already handled by someone
//      else; remove it and report its id in `dropped`.
//    - "network_error": stop immediately. Keep this action and every action
//      after it in the queue, in the same order.
// 4. Stretch: if flush() is called while a flush is already running, do not
//    start a second one. Return the promise of the flush already running.

export type ActionType = 'acknowledge' | 'false_positive' | 'escalate';

export interface QueuedAction {
  id: string;
  alertId: string;
  type: ActionType;
  createdAt: number;
}

export type SendResult = 'ok' | 'conflict' | 'network_error';

export interface FlushReport {
  sent: string[];
  dropped: string[];
}

export class ActionQueue {
  private nextId = 1;

  enqueue(alertId: string, type: ActionType, now: number): QueuedAction {
    // TODO
    throw new Error('not implemented');
  }

  pending(): QueuedAction[] {
    // TODO
    throw new Error('not implemented');
  }

  async flush(send: (action: QueuedAction) => Promise<SendResult>): Promise<FlushReport> {
    // TODO
    throw new Error('not implemented');
  }
}
