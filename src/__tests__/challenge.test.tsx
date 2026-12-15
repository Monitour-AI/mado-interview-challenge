import { describe, test, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import MessageBubble from '../components/MessageBubble';
import MessageList from '../components/MessageList';
import MessageInput from '../components/MessageInput';
import ChatWidget from '../ChatWidget';
import type { ChatApi, Message } from '../api';

afterEach(cleanup);

const ME = 'Ava (Operator)';
const SAM = 'Sam (Supervisor)';
const msg = (id: string, author: string, text: string, extra: Partial<Message> = {}): Message =>
  ({ id, author, text, sentAt: 0, ...extra });
const history = () => [msg('m1', SAM, 'Are you on it?'), msg('m2', ME, 'Yes, watching now.')];

// A controllable fake chat service for the tests.
function fakeApi(opts: { history?: Message[]; sendFails?: boolean } = {}) {
  let listener: ((m: Message) => void) | null = null;
  let resolveSend: (m: Message) => void = () => {};
  let rejectSend: (e: Error) => void = () => {};
  const api = {
    fetchMessages: vi.fn(async () => opts.history ?? history()),
    sendMessage: vi.fn((text: string) => new Promise<Message>((res, rej) => {
      resolveSend = () => res(msg('server-1', ME, text));
      rejectSend = rej;
    })),
    subscribe: vi.fn((onMessage: (m: Message) => void) => {
      listener = onMessage;
      return vi.fn(() => { listener = null; });
    }),
  } satisfies ChatApi;
  return {
    api,
    push: (m: Message) => act(() => { listener?.(m); }),
    isListening: () => listener !== null,
    finishSend: () => act(async () => { resolveSend(msg('server-1', ME, '')); }),
    failSend: () => act(async () => { rejectSend(new Error('network error')); }),
  };
}

const typeAndSend = (text: string) => {
  fireEvent.change(screen.getByPlaceholderText('Type a message'), { target: { value: text } });
  fireEvent.click(screen.getByText('Send'));
};

describe('Part 1: MessageBubble', () => {
  test('1a. shows the text and the author', () => {
    render(<MessageBubble message={msg('m1', SAM, 'Hello')} isMine={false} />);
    expect(screen.getByText('Hello')).toBeTruthy();
    expect(screen.getByText(SAM)).toBeTruthy();
  });

  test('1b. shows "You" instead of the name on your own message', () => {
    render(<MessageBubble message={msg('m2', ME, 'Hi')} isMine />);
    expect(screen.getByText('You')).toBeTruthy();
    expect(screen.queryByText(ME)).toBeNull();
  });

  test('1c. shows "Sending..." and "Not sent" for those statuses', () => {
    const { rerender } = render(<MessageBubble message={msg('t', ME, 'Hi', { status: 'sending' })} isMine />);
    expect(screen.getByText('Sending...')).toBeTruthy();
    rerender(<MessageBubble message={msg('t', ME, 'Hi', { status: 'failed' })} isMine />);
    expect(screen.getByText('Not sent')).toBeTruthy();
    expect(screen.queryByText('Sending...')).toBeNull();
  });
});

describe('Part 2: MessageList', () => {
  test('2a. renders every message in order', () => {
    render(<MessageList messages={[msg('a', SAM, 'first'), msg('b', ME, 'second'), msg('c', SAM, 'third')]} currentUser={ME} />);
    const texts = screen.getAllByTestId('message').map((el) => el.textContent ?? '');
    expect(texts).toHaveLength(3);
    expect(texts[0]).toContain('first');
    expect(texts[2]).toContain('third');
  });

  test('2b. works out which messages are mine', () => {
    render(<MessageList messages={history()} currentUser={ME} />);
    expect(screen.getByText('You')).toBeTruthy();
    expect(screen.getByText(SAM)).toBeTruthy();
  });

  test('2c. shows "No messages yet" when empty', () => {
    render(<MessageList messages={[]} currentUser={ME} />);
    expect(screen.getByText('No messages yet')).toBeTruthy();
  });
});

describe('Part 3: MessageInput', () => {
  test('3a. sends the trimmed text and clears the input', () => {
    const onSend = vi.fn();
    render(<MessageInput onSend={onSend} />);
    typeAndSend('  On my way  ');
    expect(onSend).toHaveBeenCalledWith('On my way');
    expect((screen.getByPlaceholderText('Type a message') as HTMLInputElement).value).toBe('');
  });

  test('3b. does nothing when the text is empty', () => {
    const onSend = vi.fn();
    render(<MessageInput onSend={onSend} />);
    typeAndSend('   ');
    expect(onSend).not.toHaveBeenCalled();
  });
});

describe('Part 4: ChatWidget', () => {
  test('4a. shows "Loading..." and then the history', async () => {
    const f = fakeApi();
    render(<ChatWidget api={f.api} currentUser={ME} />);
    expect(screen.getByText('Loading...')).toBeTruthy();
    expect(await screen.findByText('Are you on it?')).toBeTruthy();
    expect(f.api.fetchMessages).toHaveBeenCalledTimes(1);
  });

  test('4b. a live message is added to the end', async () => {
    const f = fakeApi();
    render(<ChatWidget api={f.api} currentUser={ME} />);
    await screen.findByText('Are you on it?');
    f.push(msg('m9', SAM, 'Guard is on the way'));
    const texts = screen.getAllByTestId('message').map((el) => el.textContent ?? '');
    expect(texts).toHaveLength(3);
    expect(texts[0]).toContain('Are you on it?');
    expect(texts[2]).toContain('Guard is on the way');
  });

  test('4c. your message appears at once as "Sending...", then is confirmed', async () => {
    const f = fakeApi();
    render(<ChatWidget api={f.api} currentUser={ME} />);
    await screen.findByText('Are you on it?');
    typeAndSend('Checking Dock 2');
    expect(screen.getByText('Checking Dock 2')).toBeTruthy();
    expect(screen.getByText('Sending...')).toBeTruthy();
    expect(f.api.sendMessage).toHaveBeenCalledWith('Checking Dock 2');
    await f.finishSend();
    expect(screen.queryByText('Sending...')).toBeNull();
    expect(screen.getAllByTestId('message')).toHaveLength(3);
  });

  test('4d. a failed send shows "Not sent"', async () => {
    const f = fakeApi();
    render(<ChatWidget api={f.api} currentUser={ME} />);
    await screen.findByText('Are you on it?');
    typeAndSend('This will fail');
    await f.failSend();
    expect(screen.getByText('This will fail')).toBeTruthy();
    expect(screen.getByText('Not sent')).toBeTruthy();
  });

  test('4e. stops listening when the widget goes away', async () => {
    const f = fakeApi();
    const { unmount } = render(<ChatWidget api={f.api} currentUser={ME} />);
    await screen.findByText('Are you on it?');
    expect(f.isListening()).toBe(true);
    unmount();
    expect(f.isListening()).toBe(false);
    expect(f.api.subscribe).toHaveBeenCalledTimes(1);
  });
});

describe('Part 5 (stretch): hide, open and unread count', () => {
  test('5a. counts new messages while hidden and resets on open', async () => {
    const f = fakeApi();
    render(<ChatWidget api={f.api} currentUser={ME} />);
    await screen.findByText('Are you on it?');
    fireEvent.click(screen.getByText('Hide chat'));
    expect(screen.queryByText('Are you on it?')).toBeNull();
    f.push(msg('m9', SAM, 'Ping'));
    f.push(msg('m10', SAM, 'Ping again'));
    expect(screen.getByText('2 new')).toBeTruthy();
    fireEvent.click(screen.getByText('Open chat'));
    expect(screen.queryByText('2 new')).toBeNull();
    expect(screen.getByText('Ping again')).toBeTruthy();
  });
});
