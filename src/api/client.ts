import axios, { AxiosInstance } from 'axios';
import type { AuthConfig } from '../types.js';

export class MercadoLivreClient {
  private client: AxiosInstance;
  private auth: AuthConfig;
  private baseURL = 'https://api.mercadolibre.com';

  constructor(auth: AuthConfig) {
    this.auth = auth;
    this.client = axios.create({
      baseURL: this.baseURL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Interceptor para adicionar token
    this.client.interceptors.request.use((config) => {
      if (this.auth.accessToken) {
        config.headers.Authorization = `Bearer ${this.auth.accessToken}`;
      }
      return config;
    });

    // Interceptor para refresh token
    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401 && this.auth.refreshToken) {
          await this.refreshAccessToken();
          error.config.headers.Authorization = `Bearer ${this.auth.accessToken}`;
          return this.client.request(error.config);
        }
        return Promise.reject(error);
      }
    );
  }

  async refreshAccessToken(): Promise<void> {
    const response = await axios.post(`${this.baseURL}/oauth/token`, {
      grant_type: 'refresh_token',
      client_id: this.auth.clientId,
      client_secret: this.auth.clientSecret,
      refresh_token: this.auth.refreshToken,
    });

    this.auth.accessToken = response.data.access_token;
    this.auth.refreshToken = response.data.refresh_token;
  }

  async get<T>(path: string, params?: Record<string, any>): Promise<T> {
    const response = await this.client.get<T>(path, { params });
    return response.data;
  }

  async post<T>(path: string, data?: Record<string, any>): Promise<T> {
    const response = await this.client.post<T>(path, data);
    return response.data;
  }

  async put<T>(path: string, data?: Record<string, any>): Promise<T> {
    const response = await this.client.put<T>(path, data);
    return response.data;
  }

  async delete<T>(path: string): Promise<T> {
    const response = await this.client.delete<T>(path);
    return response.data;
  }

  getAuthUrl(state?: string): string {
    const params = new URLSearchParams({
      response_type: 'code',
      client_id: this.auth.clientId,
      redirect_uri: this.auth.redirectUri,
    });
    
    if (state) {
      params.append('state', state);
    }

    return `https://auth.mercadolivre.com.br/authorization?${params.toString()}`;
  }

  async exchangeCodeForToken(code: string): Promise<void> {
    const response = await axios.post(`${this.baseURL}/oauth/token`, {
      grant_type: 'authorization_code',
      client_id: this.auth.clientId,
      client_secret: this.auth.clientSecret,
      code,
      redirect_uri: this.auth.redirectUri,
    });

    this.auth.accessToken = response.data.access_token;
    this.auth.refreshToken = response.data.refresh_token;
  }
}
