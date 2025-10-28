
import { useQuery } from '@tanstack/react-query';
import { MockApiService } from '@/services/mockApiService';
import { FPedidos, DProdutos, DFornecedores } from '@/services/apiService';
import { MeasuresService } from '@/services/measuresService';

interface FiltrosVendaFornecedor {
  ano: number;
  mes?: number;
  fornecedorSelecionado?: string;
  categoriaSelecionada?: string;
  secaoSelecionada?: string;
  subgrupoSelecionado?: string;
}

export const useVendaFornecedorData = (filtros: FiltrosVendaFornecedor) => {
  return useQuery({
    queryKey: ['venda-fornecedor', filtros],
    queryFn: async () => {
      console.log('Carregando dados venda fornecedor com filtros:', filtros);
      
      // Carregar dados das tabelas usando MockApiService
      const [fpedidos, dprodutos, dfornecedores] = await Promise.all([
        MockApiService.getFPedidos(),
        MockApiService.getDProdutos(),
        MockApiService.getDFornecedores()
      ]);

      console.log('Dados carregados:', {
        fpedidos: fpedidos.length,
        dprodutos: dprodutos.length,
        dfornecedores: dfornecedores.length
      });

      // Criar mapas para lookup
      const produtosMap = new Map(dprodutos.map(p => [p.codigo, p]));
      const fornecedoresMap = new Map(dfornecedores.map(f => [f.codigo_cliente_omie, f]));

      // Filtrar pedidos pelo período
      const pedidosFiltrados = MeasuresService.filterPedidosByPeriod(
        fpedidos,
        filtros.ano,
        filtros.mes
      );

      console.log('Pedidos filtrados por período:', pedidosFiltrados.length);

      // Filtrar apenas pedidos de fornecedores (não clientes normais)
      const pedidosFornecedores = pedidosFiltrados.filter(pedido => {
        const fornecedor = fornecedoresMap.get(pedido.cod_cliente || '');
        return fornecedor !== undefined;
      });

      console.log('Pedidos de fornecedores:', pedidosFornecedores.length);

      // Aplicar filtros adicionais
      const pedidosComFiltros = pedidosFornecedores.filter(pedido => {
        const produto = produtosMap.get(pedido.cod_prod || '');
        
        if (filtros.fornecedorSelecionado) {
          const fornecedor = fornecedoresMap.get(pedido.cod_cliente || '');
          if (fornecedor?.nome_fantasia !== filtros.fornecedorSelecionado) {
            return false;
          }
        }
        
        if (filtros.categoriaSelecionada) {
          if (produto?.descricao_familia !== filtros.categoriaSelecionada) {
            return false;
          }
        }
        
        if (filtros.secaoSelecionada) {
          if (produto?.grupo !== filtros.secaoSelecionada) {
            return false;
          }
        }
        
        if (filtros.subgrupoSelecionado) {
          if (produto?.subgrupo !== filtros.subgrupoSelecionado) {
            return false;
          }
        }
        
        return true;
      });

      console.log('Pedidos após filtros:', pedidosComFiltros.length);

      // Calcular medidas principais
      const totalFaturamento = MeasuresService.calculateFaturamento(pedidosComFiltros);
      const qtdeClientes = MeasuresService.calculateQtdeClientes(pedidosComFiltros);
      const qtdeProdutos = MeasuresService.calculateQtdeProdutos(pedidosComFiltros);
      
      // Calcular custo (assumindo que valor_unitario * 0.7 é o custo)
      const totalCusto = pedidosComFiltros.reduce((total, pedido) => {
        const qtde = pedido.qtde || 0;
        const valorUnitario = pedido.valor_unitario || 0;
        const custo = valorUnitario * 0.7; // 70% do valor é custo
        return total + (qtde * custo);
      }, 0);
      
      const lucro = totalFaturamento - totalCusto;
      const margem = totalFaturamento > 0 ? (lucro / totalFaturamento) * 100 : 0;

      // 1. Venda por Fornecedor
      const vendaPorFornecedor = Array.from(
        pedidosComFiltros.reduce((acc, pedido) => {
          const fornecedor = fornecedoresMap.get(pedido.cod_cliente || '');
          const nomeFornecedor = fornecedor?.nome_fantasia || 'Não informado';
          
          if (!acc.has(nomeFornecedor)) {
            acc.set(nomeFornecedor, []);
          }
          acc.get(nomeFornecedor)!.push(pedido);
          
          return acc;
        }, new Map<string, FPedidos[]>())
      ).map(([fornecedor, pedidos]) => ({
        fornecedor,
        faturamento: MeasuresService.calculateFaturamento(pedidos),
        qtdeProdutos: MeasuresService.calculateQtdeProdutos(pedidos),
        qtdeClientes: MeasuresService.calculateQtdeClientes(pedidos)
      })).sort((a, b) => b.faturamento - a.faturamento);

      // 2. Produtos por Fornecedor (tabela detalhada)
      const produtosPorFornecedor = pedidosComFiltros.map(pedido => {
        const produto = produtosMap.get(pedido.cod_prod || '');
        const fornecedor = fornecedoresMap.get(pedido.cod_cliente || '');
        const faturamento = (pedido.qtde || 0) * (pedido.valor_unitario || 0);
        const custo = (pedido.qtde || 0) * ((pedido.valor_unitario || 0) * 0.7);
        const lucroItem = faturamento - custo;
        const margemItem = faturamento > 0 ? (lucroItem / faturamento) * 100 : 0;
        
        return {
          codigo: produto?.codigo_produto || pedido.cod_prod || '',
          descricao: produto?.descricao || 'Não informado',
          fornecedor: fornecedor?.nome_fantasia || 'Não informado',
          faturamento,
          qtdeProdutos: pedido.qtde || 0,
          qtdeClientes: 1,
          lucro: lucroItem,
          margem: margemItem
        };
      }).sort((a, b) => b.faturamento - a.faturamento);

      // 3. Venda por Categoria (Família)
      const vendaPorCategoria = Array.from(
        pedidosComFiltros.reduce((acc, pedido) => {
          const produto = produtosMap.get(pedido.cod_prod || '');
          const categoria = produto?.descricao_familia || 'Não informado';
          
          if (!acc.has(categoria)) {
            acc.set(categoria, []);
          }
          acc.get(categoria)!.push(pedido);
          
          return acc;
        }, new Map<string, FPedidos[]>())
      ).map(([categoria, pedidos]) => ({
        categoria,
        faturamento: MeasuresService.calculateFaturamento(pedidos)
      })).sort((a, b) => b.faturamento - a.faturamento);

      // 4. Venda por Seção (Grupo)
      const vendaPorSecao = Array.from(
        pedidosComFiltros.reduce((acc, pedido) => {
          const produto = produtosMap.get(pedido.cod_prod || '');
          const secao = produto?.grupo || 'Não informado';
          
          if (!acc.has(secao)) {
            acc.set(secao, []);
          }
          acc.get(secao)!.push(pedido);
          
          return acc;
        }, new Map<string, FPedidos[]>())
      ).map(([secao, pedidos]) => ({
        secao,
        faturamento: MeasuresService.calculateFaturamento(pedidos)
      })).sort((a, b) => b.faturamento - a.faturamento);

      // 5. Venda por Subgrupo
      const vendaPorSubgrupo = Array.from(
        pedidosComFiltros.reduce((acc, pedido) => {
          const produto = produtosMap.get(pedido.cod_prod || '');
          const subgrupo = produto?.subgrupo || 'Não informado';
          
          if (!acc.has(subgrupo)) {
            acc.set(subgrupo, []);
          }
          acc.get(subgrupo)!.push(pedido);
          
          return acc;
        }, new Map<string, FPedidos[]>())
      ).map(([subgrupo, pedidos]) => ({
        subgrupo,
        faturamento: MeasuresService.calculateFaturamento(pedidos)
      })).sort((a, b) => b.faturamento - a.faturamento);

      console.log('Dados processados:', {
        totalFaturamento,
        qtdeClientes,
        qtdeProdutos,
        lucro,
        margem,
        vendaPorFornecedor: vendaPorFornecedor.length,
        produtosPorFornecedor: produtosPorFornecedor.length,
        vendaPorCategoria: vendaPorCategoria.length,
        vendaPorSecao: vendaPorSecao.length,
        vendaPorSubgrupo: vendaPorSubgrupo.length
      });

      return {
        // Medidas principais
        totalFaturamento,
        qtdeClientes,
        qtdeProdutos,
        lucro,
        margem,
        
        // Dados para gráficos
        vendaPorFornecedor: vendaPorFornecedor.slice(0, 10),
        produtosPorFornecedor: produtosPorFornecedor.slice(0, 20),
        vendaPorCategoria: vendaPorCategoria.slice(0, 10),
        vendaPorSecao: vendaPorSecao.slice(0, 10),
        vendaPorSubgrupo: vendaPorSubgrupo.slice(0, 10)
      };
    },
    staleTime: 5 * 60 * 1000,
  });
};
