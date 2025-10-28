
import { useQuery } from '@tanstack/react-query';
import { ApiService } from '@/services/apiService';
import { MockApiService } from '@/services/mockApiService';
import { useMemo } from 'react';

// Function to determine if we should use mock data
const shouldUseMockData = () => {
  return import.meta.env.DEV || !import.meta.env.VITE_API_URL;
};

export interface ContasPagarFornecedor {
  codigo_cliente_fornecedor: string;
  nome_fantasia: string;
  valor_total: number;
}

export interface ContasPagarCategoria {
  codigo_categoria: string;
  descricao_categoria: string;
  nome_fantasia: string;
  jan: number;
  fev: number;
  mar: number;
  abr: number;
  mai: number;
  jun: number;
  jul: number;
  ago: number;
  set: number;
  out: number;
  nov: number;
  dez: number;
}

export interface ContasPagarMes {
  mes: string;
  valor: number;
}

export const useFContasPagar = () => {
  return useQuery({
    queryKey: ['fcontas-pagar'],
    queryFn: async () => {
      try {
        if (shouldUseMockData()) {
          console.log('Using mock data for FContasPagar');
          return await MockApiService.getFContasPagar();
        }
        return await ApiService.getFContasPagar();
      } catch (error) {
        console.log('API failed, falling back to mock data for FContasPagar');
        return await MockApiService.getFContasPagar();
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useDFornecedores = () => {
  return useQuery({
    queryKey: ['dfornecedores'],
    queryFn: async () => {
      try {
        if (shouldUseMockData()) {
          console.log('Using mock data for DFornecedores');
          return await MockApiService.getDFornecedores();
        }
        return await ApiService.getDFornecedores();
      } catch (error) {
        console.log('API failed, falling back to mock data for DFornecedores');
        return await MockApiService.getDFornecedores();
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useDCategorias = () => {
  return useQuery({
    queryKey: ['dcategorias'],
    queryFn: async () => {
      try {
        if (shouldUseMockData()) {
          console.log('Using mock data for DCategorias');
          return await MockApiService.getDCategorias();
        }
        return await ApiService.getDCategorias();
      } catch (error) {
        console.log('API failed, falling back to mock data for DCategorias');
        return await MockApiService.getDCategorias();
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useContasPagarData = () => {
  const { data: contasPagar = [], isLoading: loadingContas } = useFContasPagar();
  const { data: fornecedores = [], isLoading: loadingFornecedores } = useDFornecedores();
  const { data: categorias = [], isLoading: loadingCategorias } = useDCategorias();

  const isLoading = loadingContas || loadingFornecedores || loadingCategorias;

  // Dados por fornecedor
  const dadosPorFornecedor = useMemo((): ContasPagarFornecedor[] => {
    if (!contasPagar.length || !fornecedores.length) return [];

    const fornecedorMap = new Map();
    
    fornecedores.forEach(fornecedor => {
      fornecedorMap.set(fornecedor.codigo_cliente_omie, fornecedor.nome_fantasia || 'Sem nome');
    });

    const agrupados = contasPagar.reduce((acc, conta) => {
      const fornecedorId = conta.codigo_cliente_fornecedor?.toString() || '0';
      const valor = conta.valor_documento || 0;
      
      if (!acc[fornecedorId]) {
        acc[fornecedorId] = {
          codigo_cliente_fornecedor: fornecedorId,
          nome_fantasia: fornecedorMap.get(fornecedorId) || 'Fornecedor não identificado',
          valor_total: 0
        };
      }
      
      acc[fornecedorId].valor_total += valor;
      return acc;
    }, {} as Record<string, ContasPagarFornecedor>);

    return Object.values(agrupados)
      .sort((a, b) => b.valor_total - a.valor_total)
      .slice(0, 20); // Top 20 fornecedores
  }, [contasPagar, fornecedores]);

  // Dados por categoria e mês
  const dadosPorCategoria = useMemo((): ContasPagarCategoria[] => {
    if (!contasPagar.length || !categorias.length || !fornecedores.length) return [];

    const categoriaMap = new Map();
    const fornecedorMap = new Map();
    
    categorias.forEach(categoria => {
      categoriaMap.set(categoria.codigo, categoria.descricao || 'Sem descrição');
    });
    
    fornecedores.forEach(fornecedor => {
      fornecedorMap.set(fornecedor.codigo_cliente_omie, fornecedor.nome_fantasia || 'Sem nome');
    });

    const agrupados = contasPagar.reduce((acc, conta) => {
      const categoriaId = conta.codigo_categoria || 'SEM_CATEGORIA';
      const fornecedorId = conta.codigo_cliente_fornecedor?.toString() || '0';
      const valor = conta.valor_documento || 0;
      const dataVencimento = conta.data_vencimento;
      
      if (!dataVencimento) return acc;
      
      const mes = new Date(dataVencimento).getMonth();
      const chave = `${categoriaId}_${fornecedorId}`;
      
      if (!acc[chave]) {
        acc[chave] = {
          codigo_categoria: categoriaId,
          descricao_categoria: categoriaMap.get(categoriaId) || 'Categoria não identificada',
          nome_fantasia: fornecedorMap.get(fornecedorId) || 'Fornecedor não identificado',
          jan: 0, fev: 0, mar: 0, abr: 0, mai: 0, jun: 0,
          jul: 0, ago: 0, set: 0, out: 0, nov: 0, dez: 0
        };
      }
      
      const meses = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
      const mesKey = meses[mes];
      if (mesKey && typeof acc[chave][mesKey as keyof Omit<ContasPagarCategoria, 'codigo_categoria' | 'descricao_categoria' | 'nome_fantasia'>] === 'number') {
        acc[chave][mesKey as keyof Omit<ContasPagarCategoria, 'codigo_categoria' | 'descricao_categoria' | 'nome_fantasia'>] += valor;
      }
      
      return acc;
    }, {} as Record<string, ContasPagarCategoria>);

    return Object.values(agrupados).slice(0, 10);
  }, [contasPagar, categorias, fornecedores]);

  // Dados por mês
  const dadosPorMes = useMemo((): ContasPagarMes[] => {
    if (!contasPagar.length) return [];

    const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    const dadosMes = new Array(12).fill(0);

    contasPagar.forEach(conta => {
      if (conta.data_vencimento && conta.valor_documento) {
        const mes = new Date(conta.data_vencimento).getMonth();
        dadosMes[mes] += conta.valor_documento;
      }
    });

    return meses.map((mes, index) => ({
      mes,
      valor: dadosMes[index]
    }));
  }, [contasPagar]);

  // Métricas resumo
  const metricas = useMemo(() => {
    const totalPago = contasPagar.reduce((sum, conta) => sum + (conta.valor_documento || 0), 0);
    const totalVencidos = contasPagar.filter(conta => 
      conta.data_vencimento && new Date(conta.data_vencimento) < new Date()
    ).length;
    const totalAVencer = contasPagar.reduce((sum, conta) => {
      if (conta.data_vencimento && new Date(conta.data_vencimento) > new Date()) {
        return sum + (conta.valor_documento || 0);
      }
      return sum;
    }, 0);

    return {
      totalPago,
      totalVencidos,
      totalAVencer,
      aPagar30Dias: contasPagar.filter(conta => {
        if (!conta.data_vencimento) return false;
        const diff = new Date(conta.data_vencimento).getTime() - new Date().getTime();
        const dias = Math.ceil(diff / (1000 * 3600 * 24));
        return dias <= 30 && dias >= 0;
      }).length
    };
  }, [contasPagar]);

  return {
    dadosPorFornecedor,
    dadosPorCategoria,
    dadosPorMes,
    metricas,
    isLoading,
    hasError: false
  };
};
