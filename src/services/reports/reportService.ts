
import { api } from '../core/apiClient';
import { DClientes, DProdutos, FPedidos, DPosicaoEstoque } from '../types/apiTypes';

export class ReportService {
  // Métodos de busca com filtros
  static async getDClientesByCity(cidade: string): Promise<DClientes[]> {
    const response = await api.get(`/dclientes/cidade/${cidade}`);
    return response.data;
  }

  static async getDProdutosByFamilia(codigoFamilia: string): Promise<DProdutos[]> {
    const response = await api.get(`/dprodutos/familia/${codigoFamilia}`);
    return response.data;
  }

  static async getFPedidosByCliente(codigoCliente: string): Promise<FPedidos[]> {
    const response = await api.get(`/fpedidos/cliente/${codigoCliente}`);
    return response.data;
  }

  static async getFPedidosByVendedor(codigoVendedor: string): Promise<FPedidos[]> {
    const response = await api.get(`/fpedidos/vendedor/${codigoVendedor}`);
    return response.data;
  }

  static async getFPedidosByPeriod(dataInicio: string, dataFim: string): Promise<FPedidos[]> {
    const response = await api.get(`/fpedidos/periodo?dataInicio=${dataInicio}&dataFim=${dataFim}`);
    return response.data;
  }

  static async getDPosicaoEstoqueBaixo(quantidade: number = 10): Promise<DPosicaoEstoque[]> {
    const response = await api.get(`/dposicao-estoque/baixo?quantidade=${quantidade}`);
    return response.data;
  }

  // Métodos para relatórios e análises
  static async getVendasPorVendedor(dataInicio?: string, dataFim?: string): Promise<any[]> {
    const params = new URLSearchParams();
    if (dataInicio) params.append('dataInicio', dataInicio);
    if (dataFim) params.append('dataFim', dataFim);
    
    const response = await api.get(`/relatorios/vendas-por-vendedor?${params.toString()}`);
    return response.data;
  }

  static async getVendasPorCliente(dataInicio?: string, dataFim?: string): Promise<any[]> {
    const params = new URLSearchParams();
    if (dataInicio) params.append('dataInicio', dataInicio);
    if (dataFim) params.append('dataFim', dataFim);
    
    const response = await api.get(`/relatorios/vendas-por-cliente?${params.toString()}`);
    return response.data;
  }

  static async getVendasPorFornecedor(dataInicio?: string, dataFim?: string): Promise<any[]> {
    const params = new URLSearchParams();
    if (dataInicio) params.append('dataInicio', dataInicio);
    if (dataFim) params.append('dataFim', dataFim);
    
    const response = await api.get(`/relatorios/vendas-por-fornecedor?${params.toString()}`);
    return response.data;
  }

  static async getResumoFinanceiro(): Promise<any> {
    const response = await api.get('/relatorios/resumo-financeiro');
    return response.data;
  }

  static async getDashboardData(): Promise<any> {
    const response = await api.get('/dashboard/dados-gerais');
    return response.data;
  }
}
