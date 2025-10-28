
import { useQuery } from '@tanstack/react-query';
import { MockApiService } from '@/services/mockApiService';
import { FPedidos, DProdutos, DClientes } from '@/services/apiService';
import { MeasuresService } from '@/services/measuresService';

interface FiltrosVendaCliente {
  ano: number;
  mes?: number;
  clienteSelecionado?: string;
  fornecedorSelecionado?: string;
  categoriaSelecionada?: string;
  secaoSelecionada?: string;
  subgrupoSelecionado?: string;
}

export const useVendaClienteData = (filtros: FiltrosVendaCliente) => {
  return useQuery({
    queryKey: ['venda-cliente', filtros],
    queryFn: async () => {
      console.log('Carregando dados venda cliente com filtros:', filtros);
      
      // Carregar dados das tabelas usando MockApiService
      const [fpedidos, dprodutos, dclientes, dfornecedores] = await Promise.all([
        MockApiService.getFPedidos(),
        MockApiService.getDProdutos(),
        MockApiService.getDClientes(),
        MockApiService.getDFornecedores()
      ]);

      console.log('Dados carregados:', {
        fpedidos: fpedidos.length,
        dprodutos: dprodutos.length,
        dclientes: dclientes.length,
        dfornecedores: dfornecedores.length
      });

      // Criar mapas para lookup
      const produtosMap = new Map(dprodutos.map(p => [p.codigo, p]));
      const clientesMap = new Map(dclientes.map(c => [c.codigo_cliente_omie, c]));
      const fornecedoresMap = new Map(dfornecedores.map(f => [f.codigo_cliente_omie, f]));

      // Filtrar pedidos pelo período
      const pedidosFiltrados = MeasuresService.filterPedidosByPeriod(
        fpedidos,
        filtros.ano,
        filtros.mes
      );

      console.log('Pedidos filtrados por período:', pedidosFiltrados.length);

      // Filtrar apenas pedidos de clientes (não fornecedores)
      const pedidosClientes = pedidosFiltrados.filter(pedido => {
        const cliente = clientesMap.get(pedido.cod_cliente || '');
        return cliente !== undefined;
      });

      console.log('Pedidos de clientes:', pedidosClientes.length);

      // Aplicar filtros adicionais
      const pedidosComFiltros = pedidosClientes.filter(pedido => {
        const produto = produtosMap.get(pedido.cod_prod || '');
        
        if (filtros.clienteSelecionado) {
          const cliente = clientesMap.get(pedido.cod_cliente || '');
          if (cliente?.nome_fantasia !== filtros.clienteSelecionado) {
            return false;
          }
        }
        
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
      const ticketMedio = MeasuresService.calculateTicketMedio(totalFaturamento, qtdeClientes);

      // 1. Venda por Cliente
      const vendaPorCliente = Array.from(
        pedidosComFiltros.reduce((acc, pedido) => {
          const cliente = clientesMap.get(pedido.cod_cliente || '');
          const nomeCliente = cliente?.nome_fantasia || 'Não informado';
          
          if (!acc.has(nomeCliente)) {
            acc.set(nomeCliente, []);
          }
          acc.get(nomeCliente)!.push(pedido);
          
          return acc;
        }, new Map<string, FPedidos[]>())
      ).map(([cliente, pedidos]) => ({
        cliente,
        faturamento: MeasuresService.calculateFaturamento(pedidos),
        qtdeProdutos: MeasuresService.calculateQtdeProdutos(pedidos),
        qtdeClientes: MeasuresService.calculateQtdeClientes(pedidos)
      })).sort((a, b) => b.faturamento - a.faturamento);

      // 2. Venda por Fornecedor (para mostrar de quais fornecedores os clientes compram)
      const vendaPorFornecedor = Array.from(
        pedidosComFiltros.reduce((acc, pedido) => {
          // Para esta análise, vamos usar o fornecedor do produto (se disponível)
          // Por simplicidade, vamos simular baseado na categoria
          const produto = produtosMap.get(pedido.cod_prod || '');
          const fornecedor = produto?.descricao_familia || 'Não informado';
          
          if (!acc.has(fornecedor)) {
            acc.set(fornecedor, []);
          }
          acc.get(fornecedor)!.push(pedido);
          
          return acc;
        }, new Map<string, FPedidos[]>())
      ).map(([fornecedor, pedidos]) => ({
        fornecedor,
        faturamento: MeasuresService.calculateFaturamento(pedidos)
      })).sort((a, b) => b.faturamento - a.faturamento);

      // 3. Produtos por Cliente (tabela detalhada)
      const produtosPorCliente = pedidosComFiltros.map(pedido => {
        const produto = produtosMap.get(pedido.cod_prod || '');
        const cliente = clientesMap.get(pedido.cod_cliente || '');
        const faturamento = (pedido.qtde || 0) * (pedido.valor_unitario || 0);
        const custo = (pedido.qtde || 0) * ((pedido.valor_unitario || 0) * 0.7);
        const lucroItem = faturamento - custo;
        const margemItem = faturamento > 0 ? (lucroItem / faturamento) * 100 : 0;
        
        return {
          codigo: produto?.codigo_produto || pedido.cod_prod || '',
          descricao: produto?.descricao || 'Não informado',
          cliente: cliente?.nome_fantasia || 'Não informado',
          fornecedor: produto?.descricao_familia || 'Não informado',
          faturamento,
          qtdeProdutos: pedido.qtde || 0,
          qtdeClientes: 1,
          lucro: lucroItem,
          margem: margemItem
        };
      }).sort((a, b) => b.faturamento - a.faturamento);

      // 4. Venda por Categoria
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

      // 5. Venda Mês a Mês (todos os pedidos do ano, agrupados por mês)
      const pedidosAno = MeasuresService.filterPedidosByPeriod(fpedidos, filtros.ano);
      const vendaMesAMes = MeasuresService.groupByMonth(pedidosAno);

      console.log('Dados processados:', {
        totalFaturamento,
        qtdeClientes,
        qtdeProdutos,
        lucro,
        margem,
        ticketMedio,
        vendaPorCliente: vendaPorCliente.length,
        vendaPorFornecedor: vendaPorFornecedor.length,
        produtosPorCliente: produtosPorCliente.length,
        vendaPorCategoria: vendaPorCategoria.length,
        vendaMesAMes: vendaMesAMes.length
      });

      return {
        // Medidas principais
        totalFaturamento,
        qtdeClientes,
        qtdeProdutos,
        lucro,
        margem,
        ticketMedio,
        
        // Dados para gráficos
        vendaPorCliente: vendaPorCliente.slice(0, 10),
        vendaPorFornecedor: vendaPorFornecedor.slice(0, 10),
        produtosPorCliente: produtosPorCliente.slice(0, 20),
        vendaPorCategoria: vendaPorCategoria.slice(0, 10),
        vendaMesAMes: vendaMesAMes
      };
    },
    staleTime: 5 * 60 * 1000,
  });
};
