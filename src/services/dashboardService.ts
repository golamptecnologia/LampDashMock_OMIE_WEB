
import { ApiService } from './apiService';

export class DashboardService {
  // Serviços para o módulo Comercial
  static async getVendaDiaVendedor(dataInicio?: string, dataFim?: string) {
    try {
      const dados = await ApiService.getVendasPorVendedor(dataInicio, dataFim);
      return {
        success: true,
        data: dados
      };
    } catch (error) {
      console.error('Erro ao buscar vendas por vendedor:', error);
      return {
        success: false,
        error: 'Erro ao carregar dados de vendas por vendedor'
      };
    }
  }

  static async getVendaFornecedor() {
    try {
      const dados = await ApiService.getVendasPorFornecedor();
      return {
        success: true,
        data: dados
      };
    } catch (error) {
      console.error('Erro ao buscar vendas por fornecedor:', error);
      return {
        success: false,
        error: 'Erro ao carregar dados de vendas por fornecedor'
      };
    }
  }

  static async getVendaCliente() {
    try {
      const dados = await ApiService.getVendasPorCliente();
      return {
        success: true,
        data: dados
      };
    } catch (error) {
      console.error('Erro ao buscar vendas por cliente:', error);
      return {
        success: false,
        error: 'Erro ao carregar dados de vendas por cliente'
      };
    }
  }

  // Serviços para o módulo Logística
  static async getEstoque() {
    try {
      const estoque = await ApiService.getDPosicaoEstoque();
      const estoqueBaixo = await ApiService.getDPosicaoEstoqueBaixo();

      return {
        success: true,
        data: {
          estoque_geral: estoque,
          estoque_baixo: estoqueBaixo,
          total_produtos: estoque.length,
          valor_total_estoque: estoque.reduce((acc, item) => acc + ((item.fisico || 0) * (item.npreco_unitario || 0)), 0)
        }
      };
    } catch (error) {
      console.error('Erro ao buscar dados de estoque:', error);
      return {
        success: false,
        error: 'Erro ao carregar dados de estoque'
      };
    }
  }

  static async getSugestaoCompras() {
    try {
      const estoqueBaixo = await ApiService.getDPosicaoEstoqueBaixo();
      
      const sugestoes = estoqueBaixo.map(item => ({
        ...item,
        quantidade_sugerida: Math.floor(Math.random() * 100) + 50,
        fornecedor_sugerido: `Fornecedor ${Math.floor(Math.random() * 3) + 1}`,
        prioridade: item.fisico && item.fisico < 20 ? 'Alta' : 'Média'
      }));

      return {
        success: true,
        data: sugestoes
      };
    } catch (error) {
      console.error('Erro ao buscar sugestões de compra:', error);
      return {
        success: false,
        error: 'Erro ao carregar sugestões de compra'
      };
    }
  }

  // Serviços para o módulo Financeiro
  static async getContasPagar() {
    try {
      const contasPagar = await ApiService.getFContasPagar();
      
      const resumo = {
        total_aberto: contasPagar
          .filter(conta => conta.status_titulo === 'Aberto')
          .reduce((acc, conta) => acc + (conta.valor_documento || 0), 0),
        total_pago: contasPagar
          .filter(conta => conta.status_titulo === 'Pago')
          .reduce((acc, conta) => acc + (conta.valor_documento || 0), 0),
        quantidade_aberto: contasPagar.filter(conta => conta.status_titulo === 'Aberto').length,
        quantidade_pago: contasPagar.filter(conta => conta.status_titulo === 'Pago').length
      };

      return {
        success: true,
        data: {
          contas: contasPagar,
          resumo
        }
      };
    } catch (error) {
      console.error('Erro ao buscar contas a pagar:', error);
      return {
        success: false,
        error: 'Erro ao carregar contas a pagar'
      };
    }
  }

  static async getContasReceber() {
    try {
      const contasReceber = await ApiService.getFContasReceber();
      
      const resumo = {
        total_aberto: contasReceber
          .filter(conta => conta.status_titulo === 'Aberto')
          .reduce((acc, conta) => acc + (conta.valor_documento || 0), 0),
        total_recebido: contasReceber
          .filter(conta => conta.status_titulo === 'Pago')
          .reduce((acc, conta) => acc + (conta.valor_documento || 0), 0),
        quantidade_aberto: contasReceber.filter(conta => conta.status_titulo === 'Aberto').length,
        quantidade_recebido: contasReceber.filter(conta => conta.status_titulo === 'Pago').length
      };

      return {
        success: true,
        data: {
          contas: contasReceber,
          resumo
        }
      };
    } catch (error) {
      console.error('Erro ao buscar contas a receber:', error);
      return {
        success: false,
        error: 'Erro ao carregar contas a receber'
      };
    }
  }

  static async getFluxoCaixa() {
    try {
      const fluxoCaixa = await ApiService.getFFluxoCaixa();
      
      // Agrupar por ano/mês
      const fluxoMensal = fluxoCaixa.reduce((acc, item) => {
        const chave = `${item.ano}-${String(item.mes).padStart(2, '0')}`;
        if (!acc[chave]) {
          acc[chave] = { receitas: 0, despesas: 0 };
        }
        
        if ((item.valor || 0) > 0) {
          acc[chave].receitas += item.valor || 0;
        } else {
          acc[chave].despesas += Math.abs(item.valor || 0);
        }
        
        return acc;
      }, {} as Record<string, { receitas: number; despesas: number }>);

      const dadosFormatados = Object.entries(fluxoMensal).map(([periodo, dados]) => ({
        periodo,
        receitas: dados.receitas,
        despesas: dados.despesas,
        saldo: dados.receitas - dados.despesas
      }));

      return {
        success: true,
        data: dadosFormatados
      };
    } catch (error) {
      console.error('Erro ao buscar fluxo de caixa:', error);
      return {
        success: false,
        error: 'Erro ao carregar fluxo de caixa'
      };
    }
  }

  static async getDRE() {
    try {
      const resumoFinanceiro = await ApiService.getResumoFinanceiro();
      
      return {
        success: true,
        data: resumoFinanceiro
      };
    } catch (error) {
      console.error('Erro ao buscar DRE:', error);
      return {
        success: false,
        error: 'Erro ao carregar DRE'
      };
    }
  }

  // Métodos específicos para acessar tabelas diretamente
  static async getDClientes() {
    try {
      const clientes = await ApiService.getDClientes();
      return {
        success: true,
        data: clientes
      };
    } catch (error) {
      console.error('Erro ao buscar clientes:', error);
      return {
        success: false,
        error: 'Erro ao carregar clientes'
      };
    }
  }

  static async getDProdutos() {
    try {
      const produtos = await ApiService.getDProdutos();
      return {
        success: true,
        data: produtos
      };
    } catch (error) {
      console.error('Erro ao buscar produtos:', error);
      return {
        success: false,
        error: 'Erro ao carregar produtos'
      };
    }
  }

  static async getFPedidos() {
    try {
      const pedidos = await ApiService.getFPedidos();
      return {
        success: true,
        data: pedidos
      };
    } catch (error) {
      console.error('Erro ao buscar pedidos:', error);
      return {
        success: false,
        error: 'Erro ao carregar pedidos'
      };
    }
  }

  static async getDFornecedores() {
    try {
      const fornecedores = await ApiService.getDFornecedores();
      return {
        success: true,
        data: fornecedores
      };
    } catch (error) {
      console.error('Erro ao buscar fornecedores:', error);
      return {
        success: false,
        error: 'Erro ao carregar fornecedores'
      };
    }
  }

  static async getDUsuarios() {
    try {
      const usuarios = await ApiService.getDUsuarios();
      return {
        success: true,
        data: usuarios
      };
    } catch (error) {
      console.error('Erro ao buscar usuários:', error);
      return {
        success: false,
        error: 'Erro ao carregar usuários'
      };
    }
  }

  // Método para obter dados gerais do dashboard
  static async getDashboardData() {
    try {
      const dados = await ApiService.getDashboardData();
      return {
        success: true,
        data: dados
      };
    } catch (error) {
      console.error('Erro ao buscar dados do dashboard:', error);
      return {
        success: false,
        error: 'Erro ao carregar dados do dashboard'
      };
    }
  }
}
