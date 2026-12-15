// A pretend live chat service. You do not need to change this file.

export type MessageStatus = 'sending' | 'sent' | 'failed';

export interface Message {
  id: string;
  author: string;
  text: string;
  sentAt: number;
  // Only set on your own messages while they are being sent.
  status?: MessageStatus;
}

export interface ChatApi {
  // Earlier messages in this conversation.
  fetchMessages(): Promise<Message[]>;
  // Sends a message. Resolves with the saved message, or rejects on failure.
  sendMessage(text: string): Promise<Message>;
  // Calls onMessage whenever someone else sends a message.
  // Returns a function that stops listening.
  subscribe(onMessage: (message: Message) => void): () => void;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
let nextId = 100;

const REPLIES = [
  'Can you check camera Dock 2 again?',
  'Thanks, I am calling the guard now.',
  'Please log it as an incident when you are done.',
];

// The live service used by the app in the preview.
// Tip for trying it out: any message containing the word "fail" fails to send.
export function createChatApi(currentUser: string): ChatApi {
  return {
    async fetchMessages() {
      await wait(400);
      return [
        { id: 'm1', author: 'Sam (Supervisor)', text: 'Alert a1: person at loading dock. Are you on it?', sentAt: Date.now() - 120_000 },
        { id: 'm2', author: currentUser, text: 'Yes, watching the feed now.', sentAt: Date.now() - 60_000 },
      ];
    },
    async sendMessage(text) {
      await wait(600);
      if (text.toLowerCase().includes('fail')) throw new Error('network error');
      return { id: `m${nextId++}`, author: currentUser, text, sentAt: Date.now() };
    },
    subscribe(onMessage) {
      let i = 0;
      const timer = setInterval(() => {
        onMessage({ id: `m${nextId++}`, author: 'Sam (Supervisor)', text: REPLIES[i++ % REPLIES.length], sentAt: Date.now() });
      }, 8000);
      return () => clearInterval(timer);
    },
  };
}
