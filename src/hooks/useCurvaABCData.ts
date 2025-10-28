
import { useFPedidos } from './queries/useFPedidos';
import { useDProdutos } from './queries/useDProdutos';
import { useMemo } from 'react';
import { MeasuresService } from '@/services/measuresService';

export interface ProdutoABC {
  descricao: string;
  faturamento: number;
  percentual: number;
  percentualAcumulado: number;
  classificacaoABC: 'Produto A' | 'Produto B' | 'Produto C';
  qtdeProdutos: number;
  qtdeClientes: number;
}

export const useCurvaABCData = () => {
  const { data: fpedidos = [], isLoading: loadingPedidos } = useFPedidos();
  const { data: dprodutos = [], isLoading: loadingProdutos } = useDProdutos();

  const isLoading = loadingPedidos || loadingProdutos;

  const curvaABCData = useMemo((): ProdutoABC[] => {
    if (!fpedidos || fpedidos.length === 0 || !dprodutos || dprodutos.length === 0) {
      return [];
    }

    console.log('=== CALCULANDO CURVA ABC ===');
    console.log('Pedidos:', fpedidos.length);
    console.log('Produtos:', dprodutos.length);

    // Calcular faturamento total
    const faturamentoTotal = MeasuresService.calculateFaturamento(fpedidos);
    console.log('Faturamento Total:', faturamentoTotal);

    // Agrupar por produto e calcular faturamento
    const produtosPorDescricao = MeasuresService.groupByProduct(fpedidos, faturamentoTotal);
    
    // Ordenar por faturamento decrescente
    const produtosOrdenados = produtosPorDescricao.sort((a, b) => b.faturamento - a.faturamento);

    // Calcular percentual acumulado e classificação ABC
    let faturamentoAcumulado = 0;
    
    const produtosComABC = produtosOrdenados.map((produto) => {
      faturamentoAcumulado += produto.faturamento;
      const percentualAcumulado = (faturamentoAcumulado / faturamentoTotal) * 100;

      // Classificação ABC baseada no percentual acumulado
      let classificacaoABC: 'Produto A' | 'Produto B' | 'Produto C';
      if (produto.faturamento > 0) {
        if (percentualAcumulado >= 90) {
          classificacaoABC = 'Produto C';
        } else if (percentualAcumulado >= 70) {
          classificacaoABC = 'Produto B';
        } else {
          classificacaoABC = 'Produto A';
        }
      } else {
        classificacaoABC = 'Produto C';
      }

      return {
        descricao: produto.descricao,
        faturamento: produto.faturamento,
        percentual: produto.percentual,
        percentualAcumulado,
        classificacaoABC,
        qtdeProdutos: produto.qtdeProdutos,
        qtdeClientes: produto.qtdeClientes
      };
    });

    console.log('Produtos com ABC calculado:', produtosComABC.length);
    console.log('Primeiros 5 produtos:', produtosComABC.slice(0, 5));

    return produtosComABC;
  }, [fpedidos, dprodutos]);

  // Métricas resumo por classificação
  const metricsABC = useMemo(() => {
    const produtosA = curvaABCData.filter(p => p.classificacaoABC === 'Produto A');
    const produtosB = curvaABCData.filter(p => p.classificacaoABC === 'Produto B');
    const produtosC = curvaABCData.filter(p => p.classificacaoABC === 'Produto C');

    const faturamentoA = produtosA.reduce((sum, p) => sum + p.faturamento, 0);
    const faturamentoB = produtosB.reduce((sum, p) => sum + p.faturamento, 0);
    const faturamentoC = produtosC.reduce((sum, p) => sum + p.faturamento, 0);
    const faturamentoTotal = faturamentoA + faturamentoB + faturamentoC;

    return {
      produtoA: {
        count: produtosA.length,
        faturamento: faturamentoA,
        percentual: faturamentoTotal > 0 ? (faturamentoA / faturamentoTotal) * 100 : 0
      },
      produtoB: {
        count: produtosB.length,
        faturamento: faturamentoB,
        percentual: faturamentoTotal > 0 ? (faturamentoB / faturamentoTotal) * 100 : 0
      },
      produtoC: {
        count: produtosC.length,
        faturamento: faturamentoC,
        percentual: faturamentoTotal > 0 ? (faturamentoC / faturamentoTotal) * 100 : 0
      },
      total: {
        count: curvaABCData.length,
        faturamento: faturamentoTotal,
        percentual: 100
      }
    };
  }, [curvaABCData]);

  return {
    curvaABCData,
    metricsABC,
    isLoading,
    hasError: false
  };
};
