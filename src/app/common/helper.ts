import { ChatSession } from "./models/chat.model";

export function newSession(title: string) {
    const id = Date.now();
    const session: ChatSession = {
      id,
      title: title,
      messages: []
    };

    return session;
}



function getRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function arrangeSessions(sessions: ChatSession[]): ChatSession[] {
  return [...sessions].sort((a, b) => {
    const aFav = a.isFavorite ? 1 : 0;
    const bFav = b.isFavorite ? 1 : 0;
    return bFav - aFav;
  });
  }