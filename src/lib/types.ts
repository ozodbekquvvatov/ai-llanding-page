export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export interface Chat {
  id: string;
  title: string;
  createdAt: Date;
  userId: string;
  messages: Message[];
}
