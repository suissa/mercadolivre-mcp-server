import { describe, it, expect, beforeEach } from 'vitest';
import { MercadoLivreClient } from '../api/client.js';
import type { AuthConfig } from '../types.js';

describe('MercadoLivreClient', () => {
  let client: MercadoLivreClient;
  let mockAuth: AuthConfig;

  beforeEach(() => {
    mockAuth = {
      clientId: 'test_client_id',
      clientSecret: 'test_client_secret',
      redirectUri: 'http://localhost:3000/callback',
      accessToken: 'test_access_token',
      refreshToken: 'test_refresh_token',
    };
    client = new MercadoLivreClient(mockAuth);
  });

  describe('getAuthUrl', () => {
    it('deve gerar URL de autorização correta', () => {
      const url = client.getAuthUrl('random_state');
      expect(url).toContain('https://auth.mercadolivre.com.br/authorization');
      expect(url).toContain('response_type=code');
      expect(url).toContain('client_id=test_client_id');
      expect(url).toContain('redirect_uri=http%3A%2F%2Flocalhost%3A3000%2Fcallback');
      expect(url).toContain('state=random_state');
    });

    it('deve gerar URL sem state quando não fornecido', () => {
      const url = client.getAuthUrl();
      expect(url).toContain('https://auth.mercadolivre.com.br/authorization');
      expect(url).not.toContain('state=');
    });
  });

  describe('constructor', () => {
    it('deve criar instância com configuração válida', () => {
      expect(client).toBeInstanceOf(MercadoLivreClient);
    });
  });
});
