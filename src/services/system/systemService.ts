
import { api } from '../core/apiClient';
import { GolampExecucao, SchemaMigrations } from '../types/apiTypes';

export class SystemService {
  // Métodos para GolampExecucao
  static async getGolampExecucao(): Promise<GolampExecucao[]> {
    const response = await api.get('/golamp-execucao');
    return response.data;
  }

  static async createGolampExecucao(data: Omit<GolampExecucao, 'id'>): Promise<GolampExecucao> {
    const response = await api.post('/golamp-execucao', data);
    return response.data;
  }

  static async updateGolampExecucao(id: number, data: Partial<GolampExecucao>): Promise<GolampExecucao> {
    const response = await api.put(`/golamp-execucao/${id}`, data);
    return response.data;
  }

  static async deleteGolampExecucao(id: number): Promise<void> {
    await api.delete(`/golamp-execucao/${id}`);
  }

  // Métodos para SchemaMigrations
  static async getSchemaMigrations(): Promise<SchemaMigrations[]> {
    const response = await api.get('/schema-migrations');
    return response.data;
  }
}
