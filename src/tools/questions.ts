import { MercadoLivreClient } from '../api/client.js';
import type { Question } from '../types.js';

export class QuestionTools {
  constructor(private client: MercadoLivreClient) {}

  async getItemQuestions(itemId: string): Promise<Question[]> {
    const response = await this.client.get<any>('/questions/search', {
      item_id: itemId,
    });
    return response.questions;
  }

  async getReceivedQuestions(filters?: {
    status?: string;
    offset?: number;
    limit?: number;
  }): Promise<Question[]> {
    const params = {
      offset: filters?.offset || 0,
      limit: filters?.limit || 50,
      ...(filters?.status && { status: filters.status }),
    };

    const response = await this.client.get<any>('/my/received_questions/search', params);
    return response.questions;
  }

  async getQuestion(questionId: string): Promise<Question> {
    return this.client.get<Question>(`/questions/${questionId}`);
  }

  async askQuestion(itemId: string, text: string): Promise<Question> {
    return this.client.post<Question>('/questions', {
      item_id: itemId,
      text,
    });
  }

  async answerQuestion(questionId: string, text: string): Promise<Question> {
    return this.client.post<Question>('/answers', {
      question_id: parseInt(questionId),
      text,
    });
  }

  async getUnansweredQuestions(): Promise<Question[]> {
    return this.getReceivedQuestions({ status: 'UNANSWERED' });
  }

  async getAnsweredQuestions(): Promise<Question[]> {
    return this.getReceivedQuestions({ status: 'ANSWERED' });
  }

  async blockUser(userId: string): Promise<void> {
    await this.client.post('/block-api/users', {
      user_id: userId,
      type: 'blocked_by_questions',
    });
  }

  async getBlockedUsers(userId: string): Promise<any[]> {
    const response = await this.client.get<any>(`/block-api/search/users/${userId}`, {
      type: 'blocked_by_questions',
    });
    return response.users;
  }
}
