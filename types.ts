
export enum Sender {
  User = 'user',
  Bot = 'bot',
}

export interface ChatMessage {
  id: number;
  text: string;
  sender: Sender;
}
