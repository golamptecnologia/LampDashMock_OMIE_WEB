
import { useDPosicaoEstoque } from './queries/useDPosicaoEstoque';
import { useDProdutos } from './queries/useDProdutos';
import { useDFamilias } from './queries/useDFamilias';
import { useMemo } from 'react';

export interface EstoqueMetrics {
  qtdEstoque: number;
  numProdutos: number;
  valorEstoque: number;
  produtosEstoqueZero: number;
}

export interface EstoquePorFamilia {
  familia: string;
  valor: number;
  percentage: number;
}

export interface ProdutoSemEstoque {
  codigo: string;
  descricao: string;
  grupo: string;
  subgrupo: string;
}

export interface EstoqueDetalhado {
  codigo: string;
  descricao: string;
  grupo: string;
  subgrupo: string;
  estoqueAtual: number;
  estoqueCompra: number;
  estoqueVenda: number;
  lucroEstoque: number;
}

export const useEstoqueData = () => {
  const { data: posicaoEstoque = [], isLoading: loadingPosicao, error: errorPosicao } = useDPosicaoEstoque();
  const { data: produtos = [], isLoading: loadingProdutos, error: errorProdutos } = useDProdutos();
  const { data: familias = [], isLoading: loadingFamilias, error: errorFamilias } = useDFamilias();

  const isLoading = loadingPosicao || loadingProdutos || loadingFamilias;

  console.log('=== DEBUG ESTOQUE ===');
  console.log('Loading estados:', { loadingPosicao, loadingProdutos, loadingFamilias });
  console.log('Dados carregados:', { 
    posicaoEstoque: posicaoEstoque?.length || 0, 
    produtos: produtos?.length || 0, 
    familias: familias?.length || 0 
  });

  const metrics = useMemo((): EstoqueMetrics => {
    if (!posicaoEstoque || posicaoEstoque.length === 0) {
      return {
        qtdEstoque: 0,
        numProdutos: 0,
        valorEstoque: 0,
        produtosEstoqueZero: 0
      };
    }

    // QTD Estoque = sum(dPOSICAOESTOQUE[fisico])
    const qtdEstoque = posicaoEstoque.reduce((sum, item) => {
      const fisico = Number(item.fisico) || 0;
      return sum + fisico;
    }, 0);

    // Número de produtos únicos
    const numProdutos = posicaoEstoque.length;

    // Produtos com estoque zero
    const produtosEstoqueZero = posicaoEstoque.filter(item => {
      const fisico = Number(item.fisico) || 0;
      return fisico === 0;
    }).length;

    // Valor em estoque (usando nCMC para valor de compra)
    const valorEstoque = posicaoEstoque.reduce((sum, item) => {
      const fisico = Number(item.fisico) || 0;
      const ncmc = Number(item.ncmc) || 0;
      return sum + (fisico * ncmc);
    }, 0);

    return {
      qtdEstoque,
      numProdutos,
      valorEstoque,
      produtosEstoqueZero
    };
  }, [posicaoEstoque]);

  const estoquePorFamilia = useMemo((): EstoquePorFamilia[] => {
    if (!posicaoEstoque || posicaoEstoque.length === 0 || !produtos || produtos.length === 0 || !familias || familias.length === 0) {
      return [];
    }

    // Mapear produtos por código para obter família
    const produtoMap = new Map();
    produtos.forEach(produto => {
      if (produto.codigo) {
        produtoMap.set(produto.codigo, produto);
      }
    });

    // Mapear famílias por código
    const familiaMap = new Map();
    familias.forEach(familia => {
      if (familia.codigo) {
        familiaMap.set(familia.codigo, familia.nome_familia || familia.codigo);
      }
    });

    // Agrupar estoque por família
    const estoqueFamilia = new Map<string, number>();

    posicaoEstoque.forEach(item => {
      const codigo = item.ccodigo;
      if (!codigo) return;
      
      const produto = produtoMap.get(codigo);
      if (produto) {
        const codigoFamilia = produto.codigo_familia;
        const nomeFamilia = familiaMap.get(codigoFamilia) || 'Sem Família';
        const fisico = Number(item.fisico) || 0;
        const ncmc = Number(item.ncmc) || 0;
        const valorEstoque = fisico * ncmc;
        
        estoqueFamilia.set(nomeFamilia, (estoqueFamilia.get(nomeFamilia) || 0) + valorEstoque);
      }
    });

    // Calcular total para percentuais
    const total = Array.from(estoqueFamilia.values()).reduce((sum, valor) => sum + valor, 0);

    // Converter para array e calcular percentuais
    return Array.from(estoqueFamilia.entries())
      .map(([familia, valor]) => ({
        familia,
        valor,
        percentage: total > 0 ? (valor / total) * 100 : 0
      }))
      .sort((a, b) => b.valor - a.valor)
      .slice(0, 10);
  }, [posicaoEstoque, produtos, familias]);

  const produtosSemEstoque = useMemo((): ProdutoSemEstoque[] => {
    if (!posicaoEstoque || posicaoEstoque.length === 0 || !produtos || produtos.length === 0) {
      return [];
    }

    // Mapear produtos por código
    const produtoMap = new Map();
    produtos.forEach(produto => {
      if (produto.codigo) {
        produtoMap.set(produto.codigo, produto);
      }
    });

    // Filtrar produtos com estoque zero
    return posicaoEstoque
      .filter(item => {
        const fisico = Number(item.fisico) || 0;
        return fisico === 0;
      })
      .map(item => {
        const codigo = item.ccodigo || '';
        const produto = produtoMap.get(codigo);
        return {
          codigo,
          descricao: item.cdescricao || produto?.descricao || '',
          grupo: produto?.grupo || '',
          subgrupo: produto?.subgrupo || ''
        };
      })
      .slice(0, 20);
  }, [posicaoEstoque, produtos]);

  const estoqueDetalhado = useMemo((): EstoqueDetalhado[] => {
    if (!posicaoEstoque || posicaoEstoque.length === 0 || !produtos || produtos.length === 0) {
      return [];
    }

    // Mapear produtos por código
    const produtoMap = new Map();
    produtos.forEach(produto => {
      if (produto.codigo) {
        produtoMap.set(produto.codigo, produto);
      }
    });

    return posicaoEstoque
      .filter(item => {
        const fisico = Number(item.fisico) || 0;
        return fisico > 0; // Só produtos com estoque
      })
      .map(item => {
        const codigo = item.ccodigo || '';
        const produto = produtoMap.get(codigo);
        const estoqueAtual = Number(item.fisico) || 0;
        const ncmc = Number(item.ncmc) || 0;
        const estoqueCompra = estoqueAtual * ncmc;
        const valorUnitario = Number(produto?.valor_unitario) || 0;
        const estoqueVenda = estoqueAtual * valorUnitario;
        const lucroEstoque = estoqueVenda - estoqueCompra;

        return {
          codigo,
          descricao: item.cdescricao || produto?.descricao || '',
          grupo: produto?.grupo || '',
          subgrupo: produto?.subgrupo || '',
          estoqueAtual,
          estoqueCompra,
          estoqueVenda,
          lucroEstoque
        };
      })
      .sort((a, b) => b.estoqueVenda - a.estoqueVenda)
      .slice(0, 50);
  }, [posicaoEstoque, produtos]);

  return {
    metrics,
    estoquePorFamilia,
    produtosSemEstoque,
    estoqueDetalhado,
    isLoading,
    hasError: !!errorPosicao || !!errorProdutos || !!errorFamilias
  };
};
