
import { useQuery } from '@tanstack/react-query';
import { DashboardService } from '@/services/dashboardService';

// Hook para dados comerciais
export const useVendaDiaVendedor = (dataInicio?: string, dataFim?: string) => {
  return useQuery({
    queryKey: ['venda-dia-vendedor', dataInicio, dataFim],
    queryFn: () => DashboardService.getVendaDiaVendedor(dataInicio, dataFim),
    staleTime: 5 * 60 * 1000,
  });
};

export const useVendaFornecedor = () => {
  return useQuery({
    queryKey: ['venda-fornecedor'],
    queryFn: () => DashboardService.getVendaFornecedor(),
    staleTime: 5 * 60 * 1000,
  });
};

export const useVendaCliente = () => {
  return useQuery({
    queryKey: ['venda-cliente'],
    queryFn: () => DashboardService.getVendaCliente(),
    staleTime: 5 * 60 * 1000,
  });
};

// Hook para dados de logística
export const useEstoque = () => {
  return useQuery({
    queryKey: ['estoque'],
    queryFn: () => DashboardService.getEstoque(),
    staleTime: 2 * 60 * 1000,
  });
};

export const useSugestaoCompras = () => {
  return useQuery({
    queryKey: ['sugestao-compras'],
    queryFn: () => DashboardService.getSugestaoCompras(),
    staleTime: 10 * 60 * 1000,
  });
};

// Hook para dados financeiros
export const useContasPagar = () => {
  return useQuery({
    queryKey: ['contas-pagar'],
    queryFn: () => DashboardService.getContasPagar(),
    staleTime: 3 * 60 * 1000,
  });
};

export const useContasReceber = () => {
  return useQuery({
    queryKey: ['contas-receber'],
    queryFn: () => DashboardService.getContasReceber(),
    staleTime: 3 * 60 * 1000,
  });
};

export const useFluxoCaixa = () => {
  return useQuery({
    queryKey: ['fluxo-caixa'],
    queryFn: () => DashboardService.getFluxoCaixa(),
    staleTime: 5 * 60 * 1000,
  });
};

export const useDRE = () => {
  return useQuery({
    queryKey: ['dre'],
    queryFn: () => DashboardService.getDRE(),
    staleTime: 10 * 60 * 1000,
  });
};

// Hooks adicionais para acesso direto às tabelas
export const useDashboardClientes = () => {
  return useQuery({
    queryKey: ['dashboard-clientes'],
    queryFn: () => DashboardService.getDClientes(),
    staleTime: 5 * 60 * 1000,
  });
};

export const useDashboardProdutos = () => {
  return useQuery({
    queryKey: ['dashboard-produtos'],
    queryFn: () => DashboardService.getDProdutos(),
    staleTime: 5 * 60 * 1000,
  });
};

export const useDashboardPedidos = () => {
  return useQuery({
    queryKey: ['dashboard-pedidos'],
    queryFn: () => DashboardService.getFPedidos(),
    staleTime: 5 * 60 * 1000,
  });
};

export const useDashboardFornecedores = () => {
  return useQuery({
    queryKey: ['dashboard-fornecedores'],
    queryFn: () => DashboardService.getDFornecedores(),
    staleTime: 5 * 60 * 1000,
  });
};

export const useDashboardUsuarios = () => {
  return useQuery({
    queryKey: ['dashboard-usuarios'],
    queryFn: () => DashboardService.getDUsuarios(),
    staleTime: 5 * 60 * 1000,
  });
};

export const useDashboardGeral = () => {
  return useQuery({
    queryKey: ['dashboard-geral'],
    queryFn: () => DashboardService.getDashboardData(),
    staleTime: 2 * 60 * 1000,
  });
};
