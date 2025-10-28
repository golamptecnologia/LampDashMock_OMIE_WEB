
import { useQuery } from '@tanstack/react-query';
import { MockApiService } from '@/services/mockApiService';
import { MeasuresService } from '@/services/measuresService';

interface VisaoGeralFilters {
  ano?: number;
  mes?: number;
  filial?: string;
}

export const useVisaoGeralData = (filters: VisaoGeralFilters = {}) => {
  return useQuery({
    queryKey: ['visao-geral', filters],
    queryFn: async () => {
      console.log('Carregando dados da Visão Geral...');
      
      // Buscar dados das tabelas necessárias usando dados mock
      const [fpedidos, dclientes, dusuarios, dprodutos] = await Promise.all([
        MockApiService.getFPedidos(),
        MockApiService.getDClientes(),
        MockApiService.getDUsuarios(),
        MockApiService.getDProdutos()
      ]);

      console.log('Dados carregados:', { 
        fpedidos: fpedidos.length, 
        dclientes: dclientes.length,
        dusuarios: dusuarios.length,
        dprodutos: dprodutos.length
      });

      // Aplicar filtros
      const pedidosFiltrados = MeasuresService.filterPedidosByPeriod(
        fpedidos, 
        filters.ano, 
        filters.mes, 
        filters.filial
      );

      console.log('Pedidos após filtros:', pedidosFiltrados.length);

      // Calcular medidas principais
      const faturamentoTotal = MeasuresService.calculateFaturamento(pedidosFiltrados);
      const qtdeProdutos = MeasuresService.calculateQtdeProdutos(pedidosFiltrados);
      const qtdeClientes = MeasuresService.calculateQtdeClientes(pedidosFiltrados);
      const ticketMedio = MeasuresService.calculateTicketMedio(faturamentoTotal, qtdeClientes);

      // Dados para gráficos
      const faturamentoPorMes = MeasuresService.groupByMonth(pedidosFiltrados);
      const vendaPorProduto = MeasuresService.groupByProduct(pedidosFiltrados, faturamentoTotal);
      const vendaPorCidade = MeasuresService.groupByCity(pedidosFiltrados, dclientes);
      const vendaPorVendedor = MeasuresService.groupByVendedor(pedidosFiltrados, dusuarios);

      // Criar mapa de famílias (assumindo que temos família nos produtos)
      const produtosMap = new Map(dprodutos.map(p => [p.codigo, p]));
      const vendaPorFamilia = pedidosFiltrados.reduce((acc, pedido) => {
        const produto = produtosMap.get(pedido.cod_prod || '');
        const familia = produto?.descricao_familia || 'Não informado';
        
        if (!acc[familia]) {
          acc[familia] = [];
        }
        acc[familia].push(pedido);
        
        return acc;
      }, {} as Record<string, typeof pedidosFiltrados>);

      const vendaPorFamiliaFormatted = Object.entries(vendaPorFamilia).map(([familia, pedidos]) => ({
        familia,
        faturamento: MeasuresService.calculateFaturamento(pedidos)
      })).sort((a, b) => b.faturamento - a.faturamento);

      console.log('Dados processados com sucesso');

      return {
        // Medidas principais (para os cards no topo)
        medidas: {
          faturamento: faturamentoTotal,
          qtdeProdutos,
          qtdeClientes,
          ticketMedio
        },
        
        // Dados para gráficos
        graficos: {
          faturamentoPorMes,
          vendaPorProduto,
          vendaPorCidade,
          vendaPorFamilia: vendaPorFamiliaFormatted,
          vendaPorVendedor
        },
        
        // Totais para filtros
        totais: {
          totalPedidos: pedidosFiltrados.length,
          faturamentoTotal
        }
      };
    },
    staleTime: 2 * 60 * 1000, // 2 minutos
  });
};
