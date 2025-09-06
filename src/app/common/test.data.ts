import { ChatSession } from "./models/chat.model";

const USER_QUESTIONS = [
  "What is Angular used for?",
  "Can you explain dependency injection?",
  "How does React differ from Angular?",
  "Tell me a programming joke!",
  "What is TypeScript and why use it?",
  "How do I make an HTTP request in Angular?",
  "What’s the difference between let, var, and const?",
  "Why do developers prefer dark mode?",
  "What is RxJS in Angular?",
  "Can you explain promises vs async/await?"
];

const SERVER_RESPONSES = [
  "Angular is a framework for building dynamic web applications.",
  "Dependency injection is a design pattern where components receive their dependencies instead of creating them.",
  "React is a library focused on UI, Angular is a full framework with routing, DI, and more.",
  "Here’s one: Why do programmers confuse Christmas and Halloween? Because DEC 25 = OCT 31.",
  "TypeScript is a superset of JavaScript that adds static typing and other powerful features.",
  "You can use Angular’s HttpClient module to make HTTP requests easily.",
  "`let` is block-scoped, `var` is function-scoped, and `const` creates a constant binding.",
  "Because light attracts bugs 🪲.",
  "RxJS is a library for reactive programming with Observables, heavily used in Angular.",
  "Promises handle async tasks once, async/await is syntactic sugar for writing cleaner async code."
];

function getRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export const STATIC_SESSIONS: ChatSession[] = Array.from(
  { length: 10 }, // create 10 sessions
  (_, sessionIdx) => {
    const sessionId = sessionIdx + 1;
    const messageCount = 8 + Math.floor(Math.random() * 6); // 8–13 messages per session

    const messages = Array.from({ length: messageCount }, (_, msgIdx) => {
      const isUser = msgIdx % 2 === 0;
      return {
        id: sessionId * 1000 + msgIdx + 1,
        sender: isUser ? "user" as const : "server" as const,
        text: isUser ? getRandom(USER_QUESTIONS) : getRandom(SERVER_RESPONSES)
      };
    });

    return {
      id: sessionId,
      title: `Chat about ${getRandom(["Angular", "React", "TypeScript", "Programming", "Random Fun"])}`,
      isFavorite: sessionId % 3 === 0,
      editing: false,
      messages
    };
  }
);
