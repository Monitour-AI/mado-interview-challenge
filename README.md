# Monitour AI: MADO interview challenge (React Native)

Build a live chat widget for the Monitour operator app: an operator talking to
their supervisor about an alert, with new messages arriving in real time.
It is written in React Native; here it runs in the browser through
react-native-web, so the preview on the right shows your widget as you build it.

You have about 15 minutes. Talk through your thinking as you go. It is fine to
not finish; we care more about how you reason than about finishing.
Use any docs or search you like. Please do not use an AI assistant.

## The parts, easiest first

1. `src/components/MessageBubble.tsx`: show one message.
2. `src/components/MessageList.tsx`: show the conversation, or "No messages yet".
3. `src/components/MessageInput.tsx`: type and send a message.
4. `src/ChatWidget.tsx`: load history, receive live messages, and send with
   an instant "Sending..." state.
5. Stretch, in `ChatWidget.tsx`: hide and open the chat, with an unread count.

Each file has comments saying exactly what to build. `src/api.ts` is a
pretend chat service; you do not need to change it. In the preview, the
supervisor replies every few seconds, and any message containing the word
"fail" fails to send, so you can try every case.

## Tests

On StackBlitz the app and the tests start by themselves. The tests run again
every time you save a file (Cmd+S or Ctrl+S); watch the terminal.

On your own machine: `npm install`, then `npm start` for the app and tests,
or `npm test` to run the tests once. Needs Node 20 or newer.
