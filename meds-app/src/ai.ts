import axios from 'axios';

export interface AIMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface AIProvider {
  chat(messages: AIMessage[]): Promise<string>;
}

class DummyProvider implements AIProvider {
  async chat(messages: AIMessage[]): Promise<string> {
    const last = messages.filter((m) => m.role === 'user').pop()?.content ?? '';
    return `I'm a placeholder AI. You asked: "${last}". Please consult your doctor for medical decisions.`;
  }
}

export const aiProvider: AIProvider = new DummyProvider();
