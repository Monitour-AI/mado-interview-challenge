// The code for Part 1. You do not need to change this file.
// `log` records each message so the test can compare it with your prediction.

export function runSnippet(log: (message: string) => void): void {
  log('start');

  setTimeout(() => log('timeout'), 0);

  Promise.resolve().then(() => log('promise'));

  (async () => {
    log('async start');
    await null;
    log('after await');
  })();

  log('end');
}
