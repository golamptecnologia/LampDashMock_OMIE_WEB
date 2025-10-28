
import { useQuery } from '@tanstack/react-query';
import { MockApiService } from '@/services/mockApiService';
import { MeasuresService } from '@/services/measuresService';

interface FiltrosVendaPeriodo {
  ano?: number;
  mes?: number;
  filial?: string;
  analisarPor?: string;
  classificarPor?: {
    cliente: boolean;
    vendedor: boolean;
    produto: boolean;
  };
}

interface VendaPeriodoData {
  totalFaturamento: number;
  qtdeClientes: number;
  ticketMedio: number;
  meta: number;
  dadosTabela: any[];
}

export const useVendaPeriodoData = (filtros: FiltrosVendaPeriodo) => {
  return useQuery({
    queryKey: ['venda-periodo', filtros],
    queryFn: async (): Promise<VendaPeriodoData> => {
      console.log('Carregando dados Venda por Período com filtros:', filtros);
      
      const [fpedidos, dclientes, dusuarios, dprodutos] = await Promise.all([
        MockApiService.getFPedidos(),
        MockApiService.getDClientes(),
        MockApiService.getDUsuarios(),
        MockApiService.getDProdutos()
      ]);

      // Filtrar pedidos pelo período
      const pedidosFiltrados = MeasuresService.filterPedidosByPeriod(
        fpedidos, 
        filtros.ano, 
        filtros.mes, 
        filtros.filial
      );

      // Calcular métricas principais
      const totalFaturamento = MeasuresService.calculateFaturamento(pedidosFiltrados);
      const qtdeClientes = MeasuresService.calculateQtdeClientes(pedidosFiltrados);
      const ticketMedio = MeasuresService.calculateTicketMedio(totalFaturamento, qtdeClientes);
      const meta = totalFaturamento * 1.2; // Meta 20% acima do realizado

      // Criar mapas de referência
      const clientesMap = new Map(dclientes.map(c => [c.codigo_cliente_omie, c]));
      const vendedoresMap = new Map(dusuarios.map(v => [v.codigo_vendedor, v]));
      const produtosMap = new Map(dprodutos.map(p => [p.codigo, p]));

      // Meses do ano para garantir que todos apareçam
      const mesesDoAno = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

      // Função para inicializar faturamento por mês
      const inicializarFaturamentoPorMes = () => {
        const faturamento: Record<string, number> = {};
        mesesDoAno.forEach(mes => {
          faturamento[mes] = 0;
        });
        return faturamento;
      };

      // Função para construir hierarquia baseada nas seleções
      const construirHierarquia = () => {
        const classificacoes = [];
        if (filtros.classificarPor?.cliente) classificacoes.push('cliente');
        if (filtros.classificarPor?.vendedor) classificacoes.push('vendedor');
        if (filtros.classificarPor?.produto) classificacoes.push('produto');

        if (classificacoes.length === 0) {
          classificacoes.push('cliente'); // Default
        }

        console.log('Construindo hierarquia para:', classificacoes);

        // Organizar dados em estrutura hierárquica
        const estruturaHierarquica = new Map();

        pedidosFiltrados.forEach(pedido => {
          const cliente = clientesMap.get(pedido.cod_cliente || '');
          const vendedor = vendedoresMap.get(pedido.nidvendedor || '');
          const produto = produtosMap.get(pedido.cod_prod || '');

          const nomes = {
            cliente: cliente?.nome_fantasia || 'Cliente não encontrado',
            vendedor: vendedor?.nome_vendedor || 'Vendedor não encontrado',
            produto: produto?.descricao || pedido.descricao || 'Produto não encontrado'
          };

          const ids = {
            cliente: pedido.cod_cliente || 'sem-cliente',
            vendedor: pedido.nidvendedor || 'sem-vendedor',
            produto: pedido.cod_prod || 'sem-produto'
          };

          // Construir chave hierárquica
          let currentLevel = estruturaHierarquica;
          let currentPath = '';

          classificacoes.forEach((tipo, index) => {
            const id = ids[tipo as keyof typeof ids];
            const nome = nomes[tipo as keyof typeof nomes];
            currentPath += (currentPath ? '|' : '') + id;

            if (!currentLevel.has(id)) {
              currentLevel.set(id, {
                id: currentPath,
                nome,
                tipo,
                pedidos: [],
                children: new Map(),
                faturamentoPorMes: inicializarFaturamentoPorMes(),
                total: 0
              });
            }

            const item = currentLevel.get(id);
            item.pedidos.push(pedido);

            // Calcular faturamento por mês
            const data = new Date(pedido.data_emissao || '');
            const mesIndex = data.getMonth(); // 0-11
            const mesNome = mesesDoAno[mesIndex];
            const valor = (pedido.qtde || 0) * (pedido.valor_unitario || 0);

            console.log(`Pedido: ${pedido.cod_cliente}-${pedido.cod_prod}, Data: ${pedido.data_emissao}, Mês: ${mesNome}, Valor: ${valor}`);

            item.faturamentoPorMes[mesNome] += valor;
            item.total += valor;

            // Mover para próximo nível se não for o último
            if (index < classificacoes.length - 1) {
              currentLevel = item.children;
            }
          });
        });

        // Converter Map para Array e adicionar children
        const converterParaArray = (nivel: Map<any, any>): any[] => {
          return Array.from(nivel.values()).map(item => ({
            ...item,
            children: item.children.size > 0 ? converterParaArray(item.children) : undefined,
            subtitulo: item.tipo === 'cliente' ? 
              (vendedoresMap.get(item.pedidos[0]?.nidvendedor || '')?.nome_vendedor || '') : 
              item.tipo === 'vendedor' ? 
              (clientesMap.get(item.pedidos[0]?.cod_cliente || '')?.nome_fantasia || '') : 
              ''
          })).sort((a, b) => b.total - a.total);
        };

        return converterParaArray(estruturaHierarquica);
      };

      const dadosTabela = construirHierarquia();
      console.log('Dados da tabela construídos:', dadosTabela);

      return {
        totalFaturamento,
        qtdeClientes,
        ticketMedio,
        meta,
        dadosTabela
      };
    }
  });
};
