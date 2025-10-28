// Serviço de medidas reutilizáveis (como no Power BI)
import { FPedidos, DUsuarios, DClientes } from './apiService';

export class MeasuresService {
  // MEDIDA: FATURAMENTO = fPEDIDOS[qtde] * fPEDIDOS[valor_unitario]
  static calculateFaturamento(fpedidos: FPedidos[]): number {
    return fpedidos.reduce((total, pedido) => {
      const qtde = pedido.qtde || 0;
      const valorUnitario = pedido.valor_unitario || 0;
      return total + (qtde * valorUnitario);
    }, 0);
  }

  // MEDIDA: QUANTIDADE DE PRODUTOS = SUM(fPEDIDOS[qtde])
  static calculateQtdeProdutos(fpedidos: FPedidos[]): number {
    return fpedidos.reduce((total, pedido) => total + (pedido.qtde || 0), 0);
  }

  // MEDIDA: QUANTIDADE DE CLIENTES = DISTINCTCOUNT(fPEDIDOS[cod_cliente])
  static calculateQtdeClientes(fpedidos: FPedidos[]): number {
    const clientesUnicos = new Set(fpedidos.map(p => p.cod_cliente).filter(Boolean));
    return clientesUnicos.size;
  }

  // MEDIDA: QUANTIDADE DE NF = DISTINCTCOUNT(fPEDIDOS[cod_nf])
  static calculateQtdeNF(fpedidos: FPedidos[]): number {
    const nfUnicas = new Set(fpedidos.map(p => p.cod_nf).filter(Boolean));
    return nfUnicas.size;
  }

  // MEDIDA: QUANTIDADE DE PRODUTOS DISTINTOS = DISTINCTCOUNT(fPEDIDOS[cod_prod])
  static calculateQtdeProdutosDist(fpedidos: FPedidos[]): number {
    const produtosUnicos = new Set(fpedidos.map(p => p.cod_prod).filter(Boolean));
    return produtosUnicos.size;
  }

  // MEDIDA: PERCENTUAL (baseado no faturamento total)
  static calculatePercentual(faturamentoParcial: number, faturamentoTotal: number): number {
    return faturamentoTotal > 0 ? (faturamentoParcial / faturamentoTotal) * 100 : 0;
  }

  // MEDIDA: TICKET MÉDIO = FATURAMENTO / QTD_CLIENTES
  static calculateTicketMedio(faturamento: number, qtdeClientes: number): number {
    return qtdeClientes > 0 ? faturamento / qtdeClientes : 0;
  }

  // Função para filtrar pedidos por período
  static filterPedidosByPeriod(fpedidos: FPedidos[], ano?: number, mes?: number, filial?: string): FPedidos[] {
    console.log('Filtrando pedidos:', { ano, mes, filial, totalPedidos: fpedidos.length });
    
    const pedidosFiltrados = fpedidos.filter(pedido => {
      if (!pedido.data_emissao) {
        console.log('Pedido sem data_emissao:', pedido);
        return false;
      }
      
      // Converter string para Date
      const dataEmissao = new Date(pedido.data_emissao);
      const anoEmissao = dataEmissao.getFullYear();
      const mesEmissao = dataEmissao.getMonth() + 1;
      
      // Filtro por ano
      if (ano && anoEmissao !== ano) {
        return false;
      }
      
      // Filtro por mês (só aplica se mes for definido)
      if (mes !== undefined && mesEmissao !== mes) {
        return false;
      }
      
      // Filtro por filial
      if (filial && pedido.cod_empresa !== filial) {
        return false;
      }
      
      return true;
    });
    
    console.log('Pedidos após filtro:', pedidosFiltrados.length);
    return pedidosFiltrados;
  }

  // Função para agrupar dados por mês
  static groupByMonth(fpedidos: FPedidos[]): { mes: string; faturamento: number }[] {
    const gruposPorMes = fpedidos.reduce((acc, pedido) => {
      if (!pedido.data_emissao) return acc;
      
      const data = new Date(pedido.data_emissao);
      const mesAno = `${String(data.getMonth() + 1).padStart(2, '0')}/${data.getFullYear()}`;
      
      if (!acc[mesAno]) {
        acc[mesAno] = [];
      }
      acc[mesAno].push(pedido);
      
      return acc;
    }, {} as Record<string, FPedidos[]>);

    return Object.entries(gruposPorMes).map(([mes, pedidos]) => ({
      mes,
      faturamento: this.calculateFaturamento(pedidos)
    })).sort((a, b) => a.mes.localeCompare(b.mes));
  }

  // Função para agrupar dados por produto
  static groupByProduct(fpedidos: FPedidos[], faturamentoTotal: number): any[] {
    const gruposPorProduto = fpedidos.reduce((acc, pedido) => {
      const descricao = pedido.descricao || 'Sem descrição';
      
      if (!acc[descricao]) {
        acc[descricao] = [];
      }
      acc[descricao].push(pedido);
      
      return acc;
    }, {} as Record<string, FPedidos[]>);

    return Object.entries(gruposPorProduto).map(([descricao, pedidos]) => {
      const faturamento = this.calculateFaturamento(pedidos);
      return {
        descricao,
        faturamento,
        percentual: this.calculatePercentual(faturamento, faturamentoTotal),
        qtdeProdutos: this.calculateQtdeProdutos(pedidos),
        qtdeClientes: this.calculateQtdeClientes(pedidos)
      };
    }).sort((a, b) => b.faturamento - a.faturamento);
  }

  // Função para agrupar dados por cidade (assumindo que temos cidade no cliente)
  static groupByCity(fpedidos: FPedidos[], dclientes: DClientes[]): any[] {
    const clientesMap = new Map(dclientes.map(c => [c.codigo_cliente_omie, c]));
    
    const gruposPorCidade = fpedidos.reduce((acc, pedido) => {
      const cliente = clientesMap.get(pedido.cod_cliente || '');
      const cidade = cliente?.cidade || 'Não informado';
      
      if (!acc[cidade]) {
        acc[cidade] = [];
      }
      acc[cidade].push(pedido);
      
      return acc;
    }, {} as Record<string, FPedidos[]>);

    return Object.entries(gruposPorCidade).map(([cidade, pedidos]) => ({
      cidade,
      faturamento: this.calculateFaturamento(pedidos)
    })).sort((a, b) => b.faturamento - a.faturamento);
  }

  // Função para agrupar dados por cidade com coordenadas para o mapa
  static groupByCityWithCoordinates(fpedidos: FPedidos[], dclientes: DClientes[]): any[] {
    const clientesMap = new Map(dclientes.map(c => [c.codigo_cliente_omie, c]));
    
    // Coordenadas das principais cidades brasileiras
    const coordenadasCidades: Record<string, { lat: number; lng: number }> = {
      'São Paulo': { lat: -23.5505, lng: -46.6333 },
      'Rio de Janeiro': { lat: -22.9068, lng: -43.1729 },
      'Belo Horizonte': { lat: -19.9167, lng: -43.9345 },
      'Porto Alegre': { lat: -30.0346, lng: -51.2177 },
      'Salvador': { lat: -12.9714, lng: -38.5014 },
      'Fortaleza': { lat: -3.7319, lng: -38.5267 },
      'Brasília': { lat: -15.8267, lng: -47.9218 },
      'Curitiba': { lat: -25.4284, lng: -49.2733 },
      'Recife': { lat: -8.0476, lng: -34.8770 },
      'Manaus': { lat: -3.1190, lng: -60.0217 }
    };
    
    const gruposPorCidade = fpedidos.reduce((acc, pedido) => {
      const cliente = clientesMap.get(pedido.cod_cliente || '');
      const cidade = cliente?.cidade || 'Não informado';
      
      if (!acc[cidade]) {
        acc[cidade] = [];
      }
      acc[cidade].push(pedido);
      
      return acc;
    }, {} as Record<string, FPedidos[]>);

    return Object.entries(gruposPorCidade).map(([cidade, pedidos]) => ({
      cidade,
      faturamento: this.calculateFaturamento(pedidos),
      qtdeClientes: this.calculateQtdeClientes(pedidos),
      qtdePedidos: pedidos.length,
      lat: coordenadasCidades[cidade]?.lat,
      lng: coordenadasCidades[cidade]?.lng
    })).sort((a, b) => b.faturamento - a.faturamento);
  }

  // Função para agrupar dados por vendedor
  static groupByVendedor(fpedidos: FPedidos[], dusuarios: DUsuarios[]): any[] {
    const vendedoresMap = new Map(dusuarios.map(v => [v.codigo_vendedor, v]));
    
    const gruposPorVendedor = fpedidos.reduce((acc, pedido) => {
      const codigoVendedor = pedido.nidvendedor || '';
      const vendedor = vendedoresMap.get(codigoVendedor);
      const nomeVendedor = vendedor?.nome_vendedor || 'Não informado';
      
      if (!acc[nomeVendedor]) {
        acc[nomeVendedor] = [];
      }
      acc[nomeVendedor].push(pedido);
      
      return acc;
    }, {} as Record<string, FPedidos[]>);

    return Object.entries(gruposPorVendedor).map(([nomeVendedor, pedidos]) => ({
      nomeVendedor,
      faturamento: this.calculateFaturamento(pedidos),
      qtdeClientes: this.calculateQtdeClientes(pedidos),
      qtdeNF: this.calculateQtdeNF(pedidos),
      qtdeProdutos: this.calculateQtdeProdutosDist(pedidos)
    })).sort((a, b) => b.faturamento - a.faturamento);
  }
}
