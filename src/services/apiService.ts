
import { DimensionService } from './dimension/dimensionService';
import { FactService } from './fact/factService';
import { SystemService } from './system/systemService';
import { ReportService } from './reports/reportService';

// Re-export all types
export * from './types/apiTypes';

// Classe principal do serviço de API que combina todos os serviços
export class ApiService {
  // Dimension table methods
  static getDCategorias = DimensionService.getDCategorias;
  static createDCategoria = DimensionService.createDCategoria;
  static updateDCategoria = DimensionService.updateDCategoria;
  static deleteDCategoria = DimensionService.deleteDCategoria;

  static getDClientes = DimensionService.getDClientes;
  static createDCliente = DimensionService.createDCliente;
  static updateDCliente = DimensionService.updateDCliente;
  static deleteDCliente = DimensionService.deleteDCliente;

  static getDContasCorrentes = DimensionService.getDContasCorrentes;
  static createDContaCorrente = DimensionService.createDContaCorrente;
  static updateDContaCorrente = DimensionService.updateDContaCorrente;
  static deleteDContaCorrente = DimensionService.deleteDContaCorrente;

  static getDDepartamentos = DimensionService.getDDepartamentos;
  static createDDepartamento = DimensionService.createDDepartamento;
  static updateDDepartamento = DimensionService.updateDDepartamento;
  static deleteDDepartamento = DimensionService.deleteDDepartamento;

  static getDFamilias = DimensionService.getDFamilias;
  static createDFamilia = DimensionService.createDFamilia;
  static updateDFamilia = DimensionService.updateDFamilia;
  static deleteDFamilia = DimensionService.deleteDFamilia;

  static getDFiliais = DimensionService.getDFiliais;
  static createDFilial = DimensionService.createDFilial;
  static updateDFilial = DimensionService.updateDFilial;
  static deleteDFilial = DimensionService.deleteDFilial;

  static getDFornecedores = DimensionService.getDFornecedores;
  static createDFornecedor = DimensionService.createDFornecedor;
  static updateDFornecedor = DimensionService.updateDFornecedor;
  static deleteDFornecedor = DimensionService.deleteDFornecedor;

  static getDMovEstoque = DimensionService.getDMovEstoque;
  static createDMovEstoque = DimensionService.createDMovEstoque;
  static updateDMovEstoque = DimensionService.updateDMovEstoque;
  static deleteDMovEstoque = DimensionService.deleteDMovEstoque;

  static getDPosicaoEstoque = DimensionService.getDPosicaoEstoque;
  static createDPosicaoEstoque = DimensionService.createDPosicaoEstoque;
  static updateDPosicaoEstoque = DimensionService.updateDPosicaoEstoque;
  static deleteDPosicaoEstoque = DimensionService.deleteDPosicaoEstoque;

  static getDProdutoFornecedor = DimensionService.getDProdutoFornecedor;
  static createDProdutoFornecedor = DimensionService.createDProdutoFornecedor;
  static updateDProdutoFornecedor = DimensionService.updateDProdutoFornecedor;
  static deleteDProdutoFornecedor = DimensionService.deleteDProdutoFornecedor;

  static getDProdutos = DimensionService.getDProdutos;
  static createDProduto = DimensionService.createDProduto;
  static updateDProduto = DimensionService.updateDProduto;
  static deleteDProduto = DimensionService.deleteDProduto;

  static getDUsuarios = DimensionService.getDUsuarios;
  static createDUsuario = DimensionService.createDUsuario;
  static updateDUsuario = DimensionService.updateDUsuario;
  static deleteDUsuario = DimensionService.deleteDUsuario;

  // Fact table methods
  static getFContasPagar = FactService.getFContasPagar;
  static createFContaPagar = FactService.createFContaPagar;
  static updateFContaPagar = FactService.updateFContaPagar;
  static deleteFContaPagar = FactService.deleteFContaPagar;

  static getFContasReceber = FactService.getFContasReceber;
  static createFContaReceber = FactService.createFContaReceber;
  static updateFContaReceber = FactService.updateFContaReceber;
  static deleteFContaReceber = FactService.deleteFContaReceber;

  static getFFluxoCaixa = FactService.getFFluxoCaixa;
  static createFFluxoCaixa = FactService.createFFluxoCaixa;
  static updateFFluxoCaixa = FactService.updateFFluxoCaixa;
  static deleteFFluxoCaixa = FactService.deleteFFluxoCaixa;

  static getFMovimentacao = FactService.getFMovimentacao;
  static createFMovimentacao = FactService.createFMovimentacao;
  static updateFMovimentacao = FactService.updateFMovimentacao;
  static deleteFMovimentacao = FactService.deleteFMovimentacao;

  static getFMovimentacaoReceber = FactService.getFMovimentacaoReceber;
  static createFMovimentacaoReceber = FactService.createFMovimentacaoReceber;
  static updateFMovimentacaoReceber = FactService.updateFMovimentacaoReceber;
  static deleteFMovimentacaoReceber = FactService.deleteFMovimentacaoReceber;

  static getFPedidos = FactService.getFPedidos;
  static createFPedido = FactService.createFPedido;
  static updateFPedido = FactService.updateFPedido;
  static deleteFPedido = FactService.deleteFPedido;

  // System methods
  static getGolampExecucao = SystemService.getGolampExecucao;
  static createGolampExecucao = SystemService.createGolampExecucao;
  static updateGolampExecucao = SystemService.updateGolampExecucao;
  static deleteGolampExecucao = SystemService.deleteGolampExecucao;

  static getSchemaMigrations = SystemService.getSchemaMigrations;

  // Report and filter methods
  static getDClientesByCity = ReportService.getDClientesByCity;
  static getDProdutosByFamilia = ReportService.getDProdutosByFamilia;
  static getFPedidosByCliente = ReportService.getFPedidosByCliente;
  static getFPedidosByVendedor = ReportService.getFPedidosByVendedor;
  static getFPedidosByPeriod = ReportService.getFPedidosByPeriod;
  static getDPosicaoEstoqueBaixo = ReportService.getDPosicaoEstoqueBaixo;
  static getVendasPorVendedor = ReportService.getVendasPorVendedor;
  static getVendasPorCliente = ReportService.getVendasPorCliente;
  static getVendasPorFornecedor = ReportService.getVendasPorFornecedor;
  static getResumoFinanceiro = ReportService.getResumoFinanceiro;
  static getDashboardData = ReportService.getDashboardData;
}

export default ApiService;
