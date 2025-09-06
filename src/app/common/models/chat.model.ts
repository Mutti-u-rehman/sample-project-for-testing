
export interface ChatMessage {
  id: number;
  sender: 'user' | 'server';
  text: string;
}

export interface ChatSession {
  id: number;
  title: string;
  messages: ChatMessage[];
  editing?: boolean;
  isFavorite?: boolean;
}
