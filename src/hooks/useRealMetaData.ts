
import { useQuery } from '@tanstack/react-query';
import { MockApiService } from '@/services/mockApiService';
import { MeasuresService } from '@/services/measuresService';

interface FiltrosRealMeta {
  ano: number;
  mes?: number;
}

interface MetaGeral {
  mes: number;
  ano: number;
  valor: number;
}

interface MetaVendedor {
  mes: number;
  ano: number;
  codigo_vendedor: string;
  valor: number;
}

export const useRealMetaData = (filtros: FiltrosRealMeta) => {
  return useQuery({
    queryKey: ['real-meta', filtros],
    queryFn: async () => {
      console.log('Carregando dados Real x Meta com filtros:', filtros);
      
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

      // Dados realizados por mês
      const dadosRealizadosMes = MeasuresService.groupByMonth(pedidosClientes);
      
      // Dados realizados por vendedor
      const dadosRealizadosVendedor = MeasuresService.groupByVendedor(pedidosClientes, dusuarios);

      // Metas simuladas (até ser implementada a importação)
      const metasGerais: MetaGeral[] = [
        { mes: 1, ano: 2024, valor: 400000 },
        { mes: 2, ano: 2024, valor: 380000 },
        { mes: 3, ano: 2024, valor: 420000 },
        { mes: 4, ano: 2024, valor: 450000 },
        { mes: 5, ano: 2024, valor: 440000 },
        { mes: 6, ano: 2024, valor: 500000 },
        { mes: 7, ano: 2024, valor: 520000 },
        { mes: 8, ano: 2024, valor: 480000 },
        { mes: 9, ano: 2024, valor: 460000 },
        { mes: 10, ano: 2024, valor: 490000 },
        { mes: 11, ano: 2024, valor: 600000 },
        { mes: 12, ano: 2024, valor: 650000 }
      ];

      const metasVendedores: MetaVendedor[] = dusuarios.flatMap(vendedor => 
        Array.from({length: 12}, (_, i) => ({
          mes: i + 1,
          ano: 2024,
          codigo_vendedor: vendedor.codigo_vendedor || '',
          valor: Math.floor(Math.random() * 100000 + 50000) // Meta aleatória entre 50k-150k
        }))
      );

      // Combinar dados realizados vs metas por mês
      const realVsMetaMes = dadosRealizadosMes.map(realizado => {
        const [mes, ano] = realizado.mes.split('/').map(Number);
        const meta = metasGerais.find(m => m.mes === mes && m.ano === ano);
        
        return {
          periodo: realizado.mes,
          realizado: realizado.faturamento,
          meta: meta?.valor || 0,
          percentualAtingido: meta?.valor ? (realizado.faturamento / meta.valor) * 100 : 0,
          atingiuMeta: meta?.valor ? realizado.faturamento >= meta.valor : false
        };
      });

      // Combinar dados realizados vs metas por vendedor
      const realVsMetaVendedor = dadosRealizadosVendedor.map(realizado => {
        const metaVendedor = metasVendedores.find(m => 
          m.codigo_vendedor === dusuarios.find(u => u.nome_vendedor === realizado.nomeVendedor)?.codigo_vendedor &&
          m.mes === (filtros.mes || new Date().getMonth() + 1) &&
          m.ano === filtros.ano
        );

        return {
          nomeVendedor: realizado.nomeVendedor,
          realizado: realizado.faturamento,
          meta: metaVendedor?.valor || 0,
          percentualAtingido: metaVendedor?.valor ? (realizado.faturamento / metaVendedor.valor) * 100 : 0,
          atingiuMeta: metaVendedor?.valor ? realizado.faturamento >= metaVendedor.valor : false,
          qtdeClientes: realizado.qtdeClientes,
          qtdeNF: realizado.qtdeNF
        };
      });

      // Totais gerais
      const totalRealizado = MeasuresService.calculateFaturamento(pedidosClientes);
      const totalMeta = metasGerais.reduce((acc, meta) => acc + meta.valor, 0);
      const faltaAtingir = Math.max(0, totalMeta - totalRealizado);
      const metaAtingida = totalRealizado >= totalMeta;

      console.log('Dados Real x Meta processados:', {
        totalRealizado,
        totalMeta,
        faltaAtingir,
        metaAtingida,
        realVsMetaMes: realVsMetaMes.length,
        realVsMetaVendedor: realVsMetaVendedor.length
      });

      return {
        totalRealizado,
        totalMeta,
        faltaAtingir,
        metaAtingida,
        realVsMetaMes,
        realVsMetaVendedor
      };
    },
    staleTime: 5 * 60 * 1000,
  });
};
