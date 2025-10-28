
import { api } from '../core/apiClient';
import { 
  FContasPagar, FContasReceber, FFluxoCaixa, 
  FMovimentacao, FMovimentacaoReceber, FPedidos 
} from '../types/apiTypes';

export class FactService {
  // Métodos para FContasPagar
  static async getFContasPagar(): Promise<FContasPagar[]> {
    const response = await api.get('/fcontas-pagar');
    return response.data;
  }

  static async createFContaPagar(data: Omit<FContasPagar, 'codigo_lancamento_omie'>): Promise<FContasPagar> {
    const response = await api.post('/fcontas-pagar', data);
    return response.data;
  }

  static async updateFContaPagar(id: number, data: Partial<FContasPagar>): Promise<FContasPagar> {
    const response = await api.put(`/fcontas-pagar/${id}`, data);
    return response.data;
  }

  static async deleteFContaPagar(id: number): Promise<void> {
    await api.delete(`/fcontas-pagar/${id}`);
  }

  // Métodos para FContasReceber
  static async getFContasReceber(): Promise<FContasReceber[]> {
    const response = await api.get('/fcontas-receber');
    return response.data;
  }

  static async createFContaReceber(data: Omit<FContasReceber, 'codigo_lancamento_omie'>): Promise<FContasReceber> {
    const response = await api.post('/fcontas-receber', data);
    return response.data;
  }

  static async updateFContaReceber(id: number, data: Partial<FContasReceber>): Promise<FContasReceber> {
    const response = await api.put(`/fcontas-receber/${id}`, data);
    return response.data;
  }

  static async deleteFContaReceber(id: number): Promise<void> {
    await api.delete(`/fcontas-receber/${id}`);
  }

  // Métodos para FFluxoCaixa
  static async getFFluxoCaixa(): Promise<FFluxoCaixa[]> {
    const response = await api.get('/ffluxo-caixa');
    return response.data;
  }

  static async createFFluxoCaixa(data: Omit<FFluxoCaixa, 'id'>): Promise<FFluxoCaixa> {
    const response = await api.post('/ffluxo-caixa', data);
    return response.data;
  }

  static async updateFFluxoCaixa(id: number, data: Partial<FFluxoCaixa>): Promise<FFluxoCaixa> {
    const response = await api.put(`/ffluxo-caixa/${id}`, data);
    return response.data;
  }

  static async deleteFFluxoCaixa(id: number): Promise<void> {
    await api.delete(`/ffluxo-caixa/${id}`);
  }

  // Métodos para FMovimentacao
  static async getFMovimentacao(): Promise<FMovimentacao[]> {
    const response = await api.get('/fmovimentacao');
    return response.data;
  }

  static async createFMovimentacao(data: Omit<FMovimentacao, 'cod_titulo'>): Promise<FMovimentacao> {
    const response = await api.post('/fmovimentacao', data);
    return response.data;
  }

  static async updateFMovimentacao(id: number, data: Partial<FMovimentacao>): Promise<FMovimentacao> {
    const response = await api.put(`/fmovimentacao/${id}`, data);
    return response.data;
  }

  static async deleteFMovimentacao(id: number): Promise<void> {
    await api.delete(`/fmovimentacao/${id}`);
  }

  // Métodos para FMovimentacaoReceber
  static async getFMovimentacaoReceber(): Promise<FMovimentacaoReceber[]> {
    const response = await api.get('/fmovimentacao-receber');
    return response.data;
  }

  static async createFMovimentacaoReceber(data: Omit<FMovimentacaoReceber, 'cod_titulo'>): Promise<FMovimentacaoReceber> {
    const response = await api.post('/fmovimentacao-receber', data);
    return response.data;
  }

  static async updateFMovimentacaoReceber(id: number, data: Partial<FMovimentacaoReceber>): Promise<FMovimentacaoReceber> {
    const response = await api.put(`/fmovimentacao-receber/${id}`, data);
    return response.data;
  }

  static async deleteFMovimentacaoReceber(id: number): Promise<void> {
    await api.delete(`/fmovimentacao-receber/${id}`);
  }

  // Métodos para FPedidos
  static async getFPedidos(): Promise<FPedidos[]> {
    const response = await api.get('/fpedidos');
    return response.data;
  }

  static async createFPedido(data: FPedidos): Promise<FPedidos> {
    const response = await api.post('/fpedidos', data);
    return response.data;
  }

  static async updateFPedido(chave: string, id: number, data: Partial<FPedidos>): Promise<FPedidos> {
    const response = await api.put(`/fpedidos/${chave}/${id}`, data);
    return response.data;
  }

  static async deleteFPedido(chave: string, id: number): Promise<void> {
    await api.delete(`/fpedidos/${chave}/${id}`);
  }
}
