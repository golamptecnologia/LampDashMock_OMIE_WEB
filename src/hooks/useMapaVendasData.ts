
import { useQuery } from '@tanstack/react-query';
import { MockApiService } from '@/services/mockApiService';
import { MeasuresService } from '@/services/measuresService';

interface FiltrosMapaVendas {
  ano: number;
  mes?: number;
}

export const useMapaVendasData = (filtros: FiltrosMapaVendas) => {
  return useQuery({
    queryKey: ['mapa-vendas', filtros],
    queryFn: async () => {
      console.log('Carregando dados mapa vendas com filtros:', filtros);
      
      // Carregar dados das tabelas
      const [fpedidos, dclientes, dusuarios] = await Promise.all([
        MockApiService.getFPedidos(),
        MockApiService.getDClientes(),
        MockApiService.getDUsuarios()
      ]);

      console.log('Dados carregados:', {
        fpedidos: fpedidos.length,
        dclientes: dclientes.length,
        dusuarios: dusuarios.length
      });

      // Filtrar pedidos pelo período
      const pedidosFiltrados = MeasuresService.filterPedidosByPeriod(
        fpedidos,
        filtros.ano,
        filtros.mes
      );

      console.log('Pedidos filtrados por período:', pedidosFiltrados.length);

      // Filtrar apenas pedidos de clientes (não fornecedores)
      const clientesMap = new Map(dclientes.map(c => [c.codigo_cliente_omie, c]));
      const pedidosClientes = pedidosFiltrados.filter(pedido => {
        return clientesMap.has(pedido.cod_cliente || '');
      });

      console.log('Pedidos de clientes:', pedidosClientes.length);

      // 1. Venda por Vendedor (reutilizando MeasuresService)
      const vendaPorVendedor = MeasuresService.groupByVendedor(pedidosClientes, dusuarios);

      // 2. Venda por Cidade
      const vendaPorCidade = MeasuresService.groupByCityWithCoordinates(pedidosClientes, dclientes);

      // 3. Dados para o mapa (cidades com coordenadas)
      const dadosMapaCidades = vendaPorCidade.map(cidade => ({
        ...cidade,
        lat: cidade.lat || -15.7942, // Coordenadas padrão do Brasil
        lng: cidade.lng || -47.8822
      }));

      // Medidas totais
      const totalFaturamento = MeasuresService.calculateFaturamento(pedidosClientes);
      const qtdeClientes = MeasuresService.calculateQtdeClientes(pedidosClientes);
      const qtdeVendedores = new Set(pedidosClientes.map(p => p.nidvendedor).filter(Boolean)).size;

      console.log('Dados processados:', {
        totalFaturamento,
        qtdeClientes,
        qtdeVendedores,
        vendaPorVendedor: vendaPorVendedor.length,
        vendaPorCidade: vendaPorCidade.length,
        dadosMapaCidades: dadosMapaCidades.length
      });

      return {
        totalFaturamento,
        qtdeClientes,
        qtdeVendedores,
        vendaPorVendedor: vendaPorVendedor.slice(0, 10),
        vendaPorCidade: vendaPorCidade.slice(0, 10),
        dadosMapaCidades
      };
    },
    staleTime: 5 * 60 * 1000,
  });
};
