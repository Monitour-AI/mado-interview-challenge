# Monitour AI: MADO interview challenge (React Native)

Build a small alert inbox screen for the Monitour operator app. It is written
in React Native; here it runs in the browser through react-native-web, so the
preview on the right shows your screen as you build it.

You have about 15 minutes. Talk through your thinking as you go. It is fine to
not finish; we care more about how you reason than about finishing.
Use any docs or search you like. Please do not use an AI assistant.

## The parts, easiest first

1. `src/components/AlertCard.tsx`: show one alert, with an Acknowledge button.
2. `src/components/AlertList.tsx`: show a list of cards, or "No alerts".
3. `src/AlertsScreen.tsx`: load alerts with a hook, keep them in state, and
   handle acknowledging.
4. `src/components/FilterBar.tsx` and `AlertsScreen.tsx`: filter All or Open.
5. Stretch, in `AlertsScreen.tsx`: refresh every 10 seconds.

Each file has comments saying exactly what to build. `src/api.ts` is a
pretend API; you do not need to change it.

## Tests

On StackBlitz the app and the tests start by themselves. The tests run again
every time you save a file (Cmd+S or Ctrl+S); watch the terminal.

On your own machine: `npm install`, then `npm start` for the app and tests,
or `npm test` to run the tests once. Needs Node 20 or newer.
