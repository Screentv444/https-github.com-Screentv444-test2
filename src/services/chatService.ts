import { Message, ModelType } from '../types';

export const chatService = {
  async sendMessage(message: string, sessionId: string, model: ModelType, multimodalData?: { type: string, data: string, mimeType: string }) {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, sessionId, model, multimodalData }),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to send message');
    }
    
    return response.json();
  },

  async getKnowledge(): Promise<any[]> {
    const response = await fetch('/api/knowledge');
    return response.json();
  }
};
