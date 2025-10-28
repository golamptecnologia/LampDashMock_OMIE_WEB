
import { useFPedidos } from './queries/useFPedidos';
import { useDPosicaoEstoque } from './queries/useDPosicaoEstoque';
import { useDProdutos } from './queries/useDProdutos';
import { useDFornecedores } from './queries/useDFornecedores';
import { useMemo } from 'react';

export interface GiroMensalPorAno {
  ano: number;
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
  total: number;
}

export interface EstoquePorFornecedor {
  fornecedor: string;
  valor: number;
}

export interface SugestaoProduto {
  codigo: string;
  descricao: string;
  estoqueTotal: number;
  mediaGiro: number;
  quantidadeSugerida: number;
  ultimaEntrada: number;
  dataUltimaEntrada: string;
}

export const useSugestaoComprasData = (mesesCompra: number = 2) => {
  const { data: pedidos = [], isLoading: loadingPedidos } = useFPedidos();
  const { data: posicaoEstoque = [], isLoading: loadingPosicao } = useDPosicaoEstoque();
  const { data: produtos = [], isLoading: loadingProdutos } = useDProdutos();
  const { data: fornecedores = [], isLoading: loadingFornecedores } = useDFornecedores();

  const isLoading = loadingPedidos || loadingPosicao || loadingProdutos || loadingFornecedores;

  console.log('=== DEBUG SUGESTAO COMPRAS ===');
  console.log('Dados carregados:', { 
    pedidos: pedidos?.length || 0, 
    posicaoEstoque: posicaoEstoque?.length || 0,
    produtos: produtos?.length || 0,
    fornecedores: fornecedores?.length || 0
  });

  // Soma Qtde Produtos = SUM(fPEDIDOS[qtde])
  const somaQtdeProdutos = useMemo(() => {
    return pedidos.reduce((sum, pedido) => {
      const qtde = Number(pedido.qtde) || 0;
      return sum + qtde;
    }, 0);
  }, [pedidos]);

  // Giro Mensal por Ano
  const giroMensalPorAno = useMemo((): GiroMensalPorAno[] => {
    if (!pedidos || pedidos.length === 0) return [];

    const giroMap = new Map<number, GiroMensalPorAno>();

    pedidos.forEach(pedido => {
      if (!pedido.data_emissao) return;
      
      const data = new Date(pedido.data_emissao);
      const ano = data.getFullYear();
      const mes = data.getMonth(); // 0-11
      const qtde = Number(pedido.qtde) || 0;

      if (!giroMap.has(ano)) {
        giroMap.set(ano, {
          ano,
          jan: 0, fev: 0, mar: 0, abr: 0, mai: 0, jun: 0,
          jul: 0, ago: 0, set: 0, out: 0, nov: 0, dez: 0,
          total: 0
        });
      }

      const giroAno = giroMap.get(ano)!;
      const meses = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 
                    'jul', 'ago', 'set', 'out', 'nov', 'dez'];
      
      if (mes >= 0 && mes <= 11) {
        (giroAno as any)[meses[mes]] += qtde;
        giroAno.total += qtde;
      }
    });

    return Array.from(giroMap.values()).sort((a, b) => b.ano - a.ano);
  }, [pedidos]);

  // Estoque por Fornecedor
  const estoquePorFornecedor = useMemo((): EstoquePorFornecedor[] => {
    if (!posicaoEstoque || posicaoEstoque.length === 0 || !produtos || produtos.length === 0 || !fornecedores || fornecedores.length === 0) {
      return [];
    }

    // Mapear produtos por código
    const produtoMap = new Map();
    produtos.forEach(produto => {
      if (produto.codigo) {
        produtoMap.set(produto.codigo, produto);
      }
    });

    // Mapear fornecedores por código
    const fornecedorMap = new Map();
    fornecedores.forEach(fornecedor => {
      if (fornecedor.codigo_cliente_omie) {
        fornecedorMap.set(fornecedor.codigo_cliente_omie, fornecedor.nome_fantasia || fornecedor.codigo_cliente_omie);
      }
    });

    const estoqueMap = new Map<string, number>();

    posicaoEstoque.forEach(item => {
      const codigo = item.ccodigo;
      if (!codigo) return;
      
      const produto = produtoMap.get(codigo);
      if (produto) {
        // Assumindo que temos relação produto-fornecedor (pode precisar ajustar)
        const fornecedorNome = 'Fornecedor Geral'; // Placeholder - você pode ajustar conforme sua estrutura
        const fisico = Number(item.fisico) || 0;
        const ncmc = Number(item.ncmc) || 0;
        const valorEstoque = fisico * ncmc;
        
        estoqueMap.set(fornecedorNome, (estoqueMap.get(fornecedorNome) || 0) + valorEstoque);
      }
    });

    return Array.from(estoqueMap.entries())
      .map(([fornecedor, valor]) => ({ fornecedor, valor }))
      .sort((a, b) => b.valor - a.valor)
      .slice(0, 10);
  }, [posicaoEstoque, produtos, fornecedores]);

  // Sugestão de Compras
  const sugestaoProdutos = useMemo((): SugestaoProduto[] => {
    if (!posicaoEstoque || posicaoEstoque.length === 0 || !produtos || produtos.length === 0 || !pedidos || pedidos.length === 0) {
      return [];
    }

    // Mapear produtos por código
    const produtoMap = new Map();
    produtos.forEach(produto => {
      if (produto.codigo) {
        produtoMap.set(produto.codigo, produto);
      }
    });

    // Calcular média de giro por produto (últimos 12 meses)
    const giroMap = new Map<string, number>();
    const dataAtual = new Date();
    const dataLimite = new Date(dataAtual.getFullYear(), dataAtual.getMonth() - 12, dataAtual.getDate());

    pedidos.forEach(pedido => {
      if (!pedido.data_emissao || !pedido.cod_prod) return;
      
      const dataPedido = new Date(pedido.data_emissao);
      if (dataPedido >= dataLimite) {
        const qtde = Number(pedido.qtde) || 0;
        giroMap.set(pedido.cod_prod, (giroMap.get(pedido.cod_prod) || 0) + qtde);
      }
    });

    // Calcular sugestões
    const sugestoes: SugestaoProduto[] = [];

    posicaoEstoque.forEach(item => {
      const codigo = item.ccodigo;
      if (!codigo) return;
      
      const produto = produtoMap.get(codigo);
      if (produto) {
        // Estoque Total = sum(dPOSICAOESTOQUE[fisico])
        const estoqueTotal = Number(item.fisico) || 0;
        
        // Média de giro (dividido por 12 meses)
        const giroAnual = giroMap.get(codigo) || 0;
        const mediaGiro = giroAnual / 12;
        
        // Quantidade Sugerida = if([Estoque Total] / [Media Giro Simples Venda] <= [Meses de Compra Valor], 
        // [Media Giro Simples Venda] * [Meses de Compra Valor] - [Estoque Total], 0)
        let quantidadeSugerida = 0;
        if (mediaGiro > 0) {
          const coberturaMeses = estoqueTotal / mediaGiro;
          if (coberturaMeses <= mesesCompra) {
            quantidadeSugerida = Math.max(0, (mediaGiro * mesesCompra) - estoqueTotal);
          }
        }

        sugestoes.push({
          codigo,
          descricao: item.cdescricao || produto.descricao || '',
          estoqueTotal,
          mediaGiro,
          quantidadeSugerida,
          ultimaEntrada: 0, // Placeholder - precisaria dos dados de DMovEstoque
          dataUltimaEntrada: '' // Placeholder - precisaria dos dados de DMovEstoque
        });
      }
    });

    return sugestoes
      .filter(s => s.quantidadeSugerida > 0)
      .sort((a, b) => b.quantidadeSugerida - a.quantidadeSugerida)
      .slice(0, 50);
  }, [posicaoEstoque, produtos, pedidos, mesesCompra]);

  return {
    somaQtdeProdutos,
    giroMensalPorAno,
    estoquePorFornecedor,
    sugestaoProdutos,
    isLoading
  };
};
