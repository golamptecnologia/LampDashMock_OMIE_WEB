
import { useQuery } from '@tanstack/react-query';
import { MockApiService } from '@/services/mockApiService';
import { MeasuresService } from '@/services/measuresService';
import { useMemo } from 'react';

interface FiltrosVendaDiaVendedor {
  ano: number;
  mes: number;
  vendedorSelecionado?: string;
  diaSelecionado?: number;
}

export const useVendaDiaVendedorData = (filtros: FiltrosVendaDiaVendedor) => {
  const { data: fpedidos, isLoading: loadingPedidos } = useQuery({
    queryKey: ['fpedidos'],
    queryFn: () => MockApiService.getFPedidos(),
    staleTime: 5 * 60 * 1000,
  });

  const { data: dclientes, isLoading: loadingClientes } = useQuery({
    queryKey: ['dclientes'],
    queryFn: () => MockApiService.getDClientes(),
    staleTime: 5 * 60 * 1000,
  });

  const { data: dusuarios, isLoading: loadingUsuarios } = useQuery({
    queryKey: ['dusuarios'],
    queryFn: () => MockApiService.getDUsuarios(),
    staleTime: 5 * 60 * 1000,
  });

  const { data: dfornecedores, isLoading: loadingFornecedores } = useQuery({
    queryKey: ['dfornecedores'],
    queryFn: () => MockApiService.getDFornecedores(),
    staleTime: 5 * 60 * 1000,
  });

  const processedData = useMemo(() => {
    if (!fpedidos || !dclientes || !dusuarios || !dfornecedores) {
      return null;
    }

    console.log('Processando dados Venda Dia Vendedor:', { 
      filtros, 
      totalPedidos: fpedidos.length 
    });

    // Filtrar pedidos por ano e mês
    const pedidosFiltrados = MeasuresService.filterPedidosByPeriod(
      fpedidos, 
      filtros.ano, 
      filtros.mes
    );

    console.log('Pedidos após filtro período:', pedidosFiltrados.length);

    // 1. Venda por Vendedor (sempre usar todos os pedidos do período para o gráfico principal)
    const vendaPorVendedor = MeasuresService.groupByVendedor(pedidosFiltrados, dusuarios)
      .sort((a, b) => b.faturamento - a.faturamento);

    console.log('Venda por vendedor:', vendaPorVendedor);

    // 2. Aplicar filtros específicos para outros gráficos
    let pedidosParaOutrosGraficos = pedidosFiltrados;

    // Aplicar filtro de vendedor se selecionado
    if (filtros.vendedorSelecionado) {
      const vendedorCodigo = dusuarios.find(u => u.nome_vendedor === filtros.vendedorSelecionado)?.codigo_vendedor;
      if (vendedorCodigo) {
        pedidosParaOutrosGraficos = pedidosParaOutrosGraficos.filter(p => p.nidvendedor === vendedorCodigo);
      }
    }

    // Aplicar filtro de dia se selecionado
    if (filtros.diaSelecionado) {
      pedidosParaOutrosGraficos = pedidosParaOutrosGraficos.filter(p => {
        if (!p.data_emissao) return false;
        const dia = new Date(p.data_emissao).getDate();
        return dia === filtros.diaSelecionado;
      });
    }

    // 3. Calendário de vendas - usar pedidos filtrados por vendedor se houver
    const pedidosParaCalendario = filtros.vendedorSelecionado 
      ? pedidosParaOutrosGraficos 
      : pedidosFiltrados;

    const vendaPorDia = pedidosParaCalendario.reduce((acc, pedido) => {
      if (!pedido.data_emissao) return acc;
      
      const dia = new Date(pedido.data_emissao).getDate();
      if (!acc[dia]) {
        acc[dia] = [];
      }
      acc[dia].push(pedido);
      
      return acc;
    }, {} as Record<number, typeof fpedidos>);

    const calendarioVendas = Object.entries(vendaPorDia).map(([dia, pedidos]) => ({
      dia: parseInt(dia),
      faturamento: MeasuresService.calculateFaturamento(pedidos),
      qtdePedidos: pedidos.length
    }));

    // 4. Venda por Fornecedor - usar dfornecedores como base
    const vendaPorFornecedor = pedidosParaOutrosGraficos.reduce((acc, pedido) => {
      // Mapear alguns pedidos para fornecedores
      const fornecedorIndex = Math.floor(Math.random() * dfornecedores.length);
      const fornecedor = dfornecedores[fornecedorIndex];
      const nomeFornecedor = fornecedor.nome_fantasia;
      
      if (!acc[nomeFornecedor]) {
        acc[nomeFornecedor] = [];
      }
      acc[nomeFornecedor].push(pedido);
      
      return acc;
    }, {} as Record<string, typeof fpedidos>);

    const dadosFornecedor = Object.entries(vendaPorFornecedor)
      .map(([fornecedor, pedidos]) => ({
        fornecedor,
        faturamento: MeasuresService.calculateFaturamento(pedidos)
      }))
      .filter(item => item.faturamento > 0)
      .sort((a, b) => b.faturamento - a.faturamento)
      .slice(0, 8);

    console.log('Venda por fornecedor:', dadosFornecedor);

    // 5. Venda Mês a Mês (sempre usar ano completo)
    const pedidosAno = MeasuresService.filterPedidosByPeriod(fpedidos, filtros.ano);
    const vendaMesAMes = MeasuresService.groupByMonth(pedidosAno);

    return {
      vendaPorVendedor,
      calendarioVendas,
      vendaPorFornecedor: dadosFornecedor,
      vendaMesAMes,
      totalFaturamento: MeasuresService.calculateFaturamento(pedidosParaOutrosGraficos),
      qtdeVendedores: vendaPorVendedor.length,
      qtdePedidos: pedidosParaOutrosGraficos.length
    };

  }, [fpedidos, dclientes, dusuarios, dfornecedores, filtros]);

  return {
    data: processedData,
    isLoading: loadingPedidos || loadingClientes || loadingUsuarios || loadingFornecedores,
    error: null
  };
};
