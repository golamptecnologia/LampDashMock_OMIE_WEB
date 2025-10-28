
import { 
  DCategorias, DClientes, DContasCorrentes, DDepartamentos, DFamilias, 
  DFiliais, DFornecedores, DMovEstoque, DPosicaoEstoque, DProdutoFornecedor, 
  DProdutos, DUsuarios, FContasPagar, FContasReceber, FFluxoCaixa, 
  FMovimentacao, FMovimentacaoReceber, FPedidos, GolampExecucao, SchemaMigrations 
} from './types/apiTypes';

// Dados mock para simulação
const mockDClientes: DClientes[] = [
  { codigo_cliente_omie: '1', nome_fantasia: 'Empresa ABC Ltda', cidade: 'São Paulo', cidade_ibge: 3550308, bairro: 'Centro' },
  { codigo_cliente_omie: '2', nome_fantasia: 'Comércio XYZ', cidade: 'Rio de Janeiro', cidade_ibge: 3304557, bairro: 'Copacabana' },
  { codigo_cliente_omie: '3', nome_fantasia: 'Indústria 123', cidade: 'Belo Horizonte', cidade_ibge: 3106200, bairro: 'Savassi' },
  { codigo_cliente_omie: '4', nome_fantasia: 'Distribuidora DEF', cidade: 'Porto Alegre', cidade_ibge: 4314902, bairro: 'Moinhos de Vento' },
  { codigo_cliente_omie: '5', nome_fantasia: 'Atacadista GHI', cidade: 'Salvador', cidade_ibge: 2927408, bairro: 'Pelourinho' },
  { codigo_cliente_omie: '6', nome_fantasia: 'Varejo JKL', cidade: 'Fortaleza', cidade_ibge: 2304400, bairro: 'Aldeota' },
  { codigo_cliente_omie: '7', nome_fantasia: 'Mercado MNO', cidade: 'Brasília', cidade_ibge: 5300108, bairro: 'Asa Sul' },
  { codigo_cliente_omie: '8', nome_fantasia: 'Loja PQR', cidade: 'Curitiba', cidade_ibge: 4106902, bairro: 'Batel' },
  { codigo_cliente_omie: '9', nome_fantasia: 'Atacado STU', cidade: 'Recife', cidade_ibge: 2611606, bairro: 'Boa Viagem' },
  { codigo_cliente_omie: '10', nome_fantasia: 'Distribuidora VWX', cidade: 'Manaus', cidade_ibge: 1302603, bairro: 'Centro' },
];

const mockDUsuarios: DUsuarios[] = [
  { codigo_vendedor: '1', nome_vendedor: 'João Silva' },
  { codigo_vendedor: '2', nome_vendedor: 'Maria Santos' },
  { codigo_vendedor: '3', nome_vendedor: 'Pedro Oliveira' },
  { codigo_vendedor: '4', nome_vendedor: 'Ana Costa' },
  { codigo_vendedor: '5', nome_vendedor: 'Carlos Ferreira' },
  { codigo_vendedor: '6', nome_vendedor: 'Juliana Lima' },
  { codigo_vendedor: '7', nome_vendedor: 'Roberto Alves' },
  { codigo_vendedor: '8', nome_vendedor: 'Fernanda Torres' },
];

const mockDFornecedores: DFornecedores[] = [
  { codigo_cliente_omie: '11', nome_fantasia: 'CEARA DISTRIBUIDORA' },
  { codigo_cliente_omie: '12', nome_fantasia: 'FILIAL KALIPSO EXTRE' },
  { codigo_cliente_omie: '13', nome_fantasia: 'BRACOL CASTANHAL PA' },
  { codigo_cliente_omie: '14', nome_fantasia: 'PLASTCOR CE' },
  { codigo_cliente_omie: '15', nome_fantasia: 'DELTA PLUS' },
  { codigo_cliente_omie: '16', nome_fantasia: 'Libus Filial' },
  { codigo_cliente_omie: '17', nome_fantasia: 'MARLIVAS EQUIPAMENTOS' },
  { codigo_cliente_omie: '18', nome_fantasia: 'INNPRO' },
  { codigo_cliente_omie: '19', nome_fantasia: 'SUPER SUPPLY DISTRIBUCAO' },
  { codigo_cliente_omie: '20', nome_fantasia: 'FERRAGENS NEGRAO COM L' },
];

// Dados mock para DCategorias
const mockDCategorias: DCategorias[] = [
  { codigo: '1', descricao: 'Material de Escritório', tipo: 'Despesa' },
  { codigo: '2', descricao: 'Equipamentos', tipo: 'Despesa' },
  { codigo: '3', descricao: 'Serviços', tipo: 'Despesa' },
  { codigo: '4', descricao: 'Matéria Prima', tipo: 'Despesa' },
  { codigo: '5', descricao: 'Manutenção', tipo: 'Despesa' },
  { codigo: '6', descricao: 'Marketing', tipo: 'Despesa' },
  { codigo: '7', descricao: 'Combustível', tipo: 'Despesa' },
  { codigo: '8', descricao: 'Telefonia', tipo: 'Despesa' },
  { codigo: '9', descricao: 'Software', tipo: 'Despesa' },
  { codigo: '10', descricao: 'Consultoria', tipo: 'Despesa' },
  { codigo: '11', descricao: 'Vendas de Produtos', tipo: 'Receita' },
  { codigo: '12', descricao: 'Vendas de Serviços', tipo: 'Receita' },
  { codigo: '13', descricao: 'Receitas Financeiras', tipo: 'Receita' },
  { codigo: '14', descricao: 'Outras Receitas', tipo: 'Receita' },
];

// Dados mock para FFluxoCaixa
const mockFFluxoCaixa: FFluxoCaixa[] = [
  // 2024 - Dados completos
  { id: 1, ano: 2024, mes: 1, codigo_categoria: '11', descricao_categoria: 'Vendas de Produtos', valor: 450000, data_execucao: '2024-01-31T23:59:59' },
  { id: 2, ano: 2024, mes: 1, codigo_categoria: '12', descricao_categoria: 'Vendas de Serviços', valor: 125000, data_execucao: '2024-01-31T23:59:59' },
  { id: 3, ano: 2024, mes: 1, codigo_categoria: '1', descricao_categoria: 'Material de Escritório', valor: -35000, data_execucao: '2024-01-31T23:59:59' },
  { id: 4, ano: 2024, mes: 1, codigo_categoria: '4', descricao_categoria: 'Matéria Prima', valor: -180000, data_execucao: '2024-01-31T23:59:59' },
  { id: 5, ano: 2024, mes: 1, codigo_categoria: '5', descricao_categoria: 'Manutenção', valor: -45000, data_execucao: '2024-01-31T23:59:59' },
  
  { id: 6, ano: 2024, mes: 2, codigo_categoria: '11', descricao_categoria: 'Vendas de Produtos', valor: 520000, data_execucao: '2024-02-29T23:59:59' },
  { id: 7, ano: 2024, mes: 2, codigo_categoria: '12', descricao_categoria: 'Vendas de Serviços', valor: 140000, data_execucao: '2024-02-29T23:59:59' },
  { id: 8, ano: 2024, mes: 2, codigo_categoria: '1', descricao_categoria: 'Material de Escritório', valor: -38000, data_execucao: '2024-02-29T23:59:59' },
  { id: 9, ano: 2024, mes: 2, codigo_categoria: '4', descricao_categoria: 'Matéria Prima', valor: -195000, data_execucao: '2024-02-29T23:59:59' },
  { id: 10, ano: 2024, mes: 2, codigo_categoria: '7', descricao_categoria: 'Combustível', valor: -25000, data_execucao: '2024-02-29T23:59:59' },
  
  { id: 11, ano: 2024, mes: 3, codigo_categoria: '11', descricao_categoria: 'Vendas de Produtos', valor: 485000, data_execucao: '2024-03-31T23:59:59' },
  { id: 12, ano: 2024, mes: 3, codigo_categoria: '13', descricao_categoria: 'Receitas Financeiras', valor: 35000, data_execucao: '2024-03-31T23:59:59' },
  { id: 13, ano: 2024, mes: 3, codigo_categoria: '2', descricao_categoria: 'Equipamentos', valor: -75000, data_execucao: '2024-03-31T23:59:59' },
  { id: 14, ano: 2024, mes: 3, codigo_categoria: '4', descricao_categoria: 'Matéria Prima', valor: -210000, data_execucao: '2024-03-31T23:59:59' },
  
  { id: 15, ano: 2024, mes: 4, codigo_categoria: '11', descricao_categoria: 'Vendas de Produtos', valor: 610000, data_execucao: '2024-04-30T23:59:59' },
  { id: 16, ano: 2024, mes: 4, codigo_categoria: '12', descricao_categoria: 'Vendas de Serviços', valor: 155000, data_execucao: '2024-04-30T23:59:59' },
  { id: 17, ano: 2024, mes: 4, codigo_categoria: '6', descricao_categoria: 'Marketing', valor: -85000, data_execucao: '2024-04-30T23:59:59' },
  { id: 18, ano: 2024, mes: 4, codigo_categoria: '4', descricao_categoria: 'Matéria Prima', valor: -285000, data_execucao: '2024-04-30T23:59:59' },
  
  { id: 19, ano: 2024, mes: 5, codigo_categoria: '11', descricao_categoria: 'Vendas de Produtos', valor: 580000, data_execucao: '2024-05-31T23:59:59' },
  { id: 20, ano: 2024, mes: 5, codigo_categoria: '14', descricao_categoria: 'Outras Receitas', valor: 45000, data_execucao: '2024-05-31T23:59:59' },
  { id: 21, ano: 2024, mes: 5, codigo_categoria: '3', descricao_categoria: 'Serviços', valor: -115000, data_execucao: '2024-05-31T23:59:59' },
  { id: 22, ano: 2024, mes: 5, codigo_categoria: '4', descricao_categoria: 'Matéria Prima', valor: -265000, data_execucao: '2024-05-31T23:59:59' },
  
  { id: 23, ano: 2024, mes: 6, codigo_categoria: '11', descricao_categoria: 'Vendas de Produtos', valor: 655000, data_execucao: '2024-06-30T23:59:59' },
  { id: 24, ano: 2024, mes: 6, codigo_categoria: '12', descricao_categoria: 'Vendas de Serviços', valor: 170000, data_execucao: '2024-06-30T23:59:59' },
  { id: 25, ano: 2024, mes: 6, codigo_categoria: '8', descricao_categoria: 'Telefonia', valor: -15000, data_execucao: '2024-06-30T23:59:59' },
  { id: 26, ano: 2024, mes: 6, codigo_categoria: '4', descricao_categoria: 'Matéria Prima', valor: -320000, data_execucao: '2024-06-30T23:59:59' },
  
  // 2025 - Dados parciais
  { id: 27, ano: 2025, mes: 1, codigo_categoria: '11', descricao_categoria: 'Vendas de Produtos', valor: 695000, data_execucao: '2025-01-31T23:59:59' },
  { id: 28, ano: 2025, mes: 1, codigo_categoria: '12', descricao_categoria: 'Vendas de Serviços', valor: 185000, data_execucao: '2025-01-31T23:59:59' },
  { id: 29, ano: 2025, mes: 1, codigo_categoria: '13', descricao_categoria: 'Receitas Financeiras', valor: 55000, data_execucao: '2025-01-31T23:59:59' },
  { id: 30, ano: 2025, mes: 1, codigo_categoria: '1', descricao_categoria: 'Material de Escritório', valor: -42000, data_execucao: '2025-01-31T23:59:59' },
  { id: 31, ano: 2025, mes: 1, codigo_categoria: '4', descricao_categoria: 'Matéria Prima', valor: -385000, data_execucao: '2025-01-31T23:59:59' },
  { id: 32, ano: 2025, mes: 1, codigo_categoria: '5', descricao_categoria: 'Manutenção', valor: -65000, data_execucao: '2025-01-31T23:59:59' },
  { id: 33, ano: 2025, mes: 1, codigo_categoria: '9', descricao_categoria: 'Software', valor: -48000, data_execucao: '2025-01-31T23:59:59' },
];

// Função para gerar dados de contas a pagar
const generateMockFContasPagar = (): FContasPagar[] => {
  const contasPagar: FContasPagar[] = [];
  let contaId = 1;
  
  // Gerar contas para 2024 e 2025
  for (let ano = 2024; ano <= 2025; ano++) {
    for (let mes = 1; mes <= 12; mes++) {
      // Para 2025, só gerar até o mês atual
      if (ano === 2025 && mes > new Date().getMonth() + 1) continue;
      
      // Variação mensal - mais contas no final do ano
      let numContasMes = Math.floor(Math.random() * 30 + 20); // 20-50 contas por mês
      if (mes === 11 || mes === 12) numContasMes = Math.floor(numContasMes * 1.5);
      
      for (let i = 0; i < numContasMes; i++) {
        const fornecedor = mockDFornecedores[Math.floor(Math.random() * mockDFornecedores.length)];
        const categoria = mockDCategorias[Math.floor(Math.random() * mockDCategorias.length)];
        
        // Valores variados dependendo da categoria
        let valorBase = 500;
        if (categoria.descricao?.includes('Equipamentos')) valorBase = 5000;
        else if (categoria.descricao?.includes('Software')) valorBase = 1200;
        else if (categoria.descricao?.includes('Consultoria')) valorBase = 8000;
        else if (categoria.descricao?.includes('Material')) valorBase = 300;
        
        const valor = valorBase + (Math.random() * valorBase);
        const dia = Math.floor(Math.random() * 28) + 1;
        const diaVencimento = Math.floor(Math.random() * 28) + 1;
        
        // Status variado - algumas pagas, outras pendentes
        const statusOptions = ['PAGA', 'PENDENTE', 'VENCIDA'];
        const status = statusOptions[Math.floor(Math.random() * statusOptions.length)];
        
        // Data de vencimento pode ser no passado (vencidas) ou futuro
        let dataVencimento = new Date(ano, mes - 1, diaVencimento);
        if (status === 'VENCIDA') {
          // Forçar data no passado para contas vencidas
          dataVencimento = new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
        } else if (status === 'PENDENTE') {
          // Misturar datas futuras e próximas do vencimento
          const diasParaVencer = Math.floor(Math.random() * 60) - 10; // -10 a +50 dias
          dataVencimento = new Date();
          dataVencimento.setDate(dataVencimento.getDate() + diasParaVencer);
        }
        
        contasPagar.push({
          codigo_lancamento_omie: contaId,
          data_vencimento: dataVencimento.toISOString().split('T')[0],
          data_emissao: `${ano}-${mes.toString().padStart(2, '0')}-${dia.toString().padStart(2, '0')}`,
          codigo_cliente_fornecedor: parseInt(fornecedor.codigo_cliente_omie),
          valor_documento: valor,
          codigo_categoria: categoria.codigo,
          status_titulo: status
        });
        
        contaId++;
      }
    }
  }
  
  console.log(`Geradas ${contasPagar.length} contas a pagar mock (2024-2025)`);
  return contasPagar;
};

const mockFContasPagar = generateMockFContasPagar();

const mockDProdutos: DProdutos[] = [
  // Eletrônicos - Informática
  { codigo: '1', codigo_produto: 'PROD001', descricao: 'Notebook Dell Inspiron 15', unidade: 'UN', valor_unitario: 2850.00, codigo_familia: '1', descricao_familia: 'Eletrônicos', grupo: 'Informática', subgrupo: 'Notebooks' },
  { codigo: '2', codigo_produto: 'PROD002', descricao: 'Mouse Wireless Logitech MX Master', unidade: 'UN', valor_unitario: 285.00, codigo_familia: '1', descricao_familia: 'Eletrônicos', grupo: 'Informática', subgrupo: 'Periféricos' },
  { codigo: '5', codigo_produto: 'PROD005', descricao: 'Impressora HP LaserJet Pro', unidade: 'UN', valor_unitario: 1580.00, codigo_familia: '1', descricao_familia: 'Eletrônicos', grupo: 'Informática', subgrupo: 'Impressoras' },
  { codigo: '8', codigo_produto: 'PROD008', descricao: 'Monitor LED 24 polegadas', unidade: 'UN', valor_unitario: 890.00, codigo_familia: '1', descricao_familia: 'Eletrônicos', grupo: 'Informática', subgrupo: 'Monitores' },
  { codigo: '9', codigo_produto: 'PROD009', descricao: 'Teclado Mecânico RGB', unidade: 'UN', valor_unitario: 320.00, codigo_familia: '1', descricao_familia: 'Eletrônicos', grupo: 'Informática', subgrupo: 'Periféricos' },
  
  // Eletrônicos - Celulares
  { codigo: '11', codigo_produto: 'PROD011', descricao: 'Smartphone Samsung Galaxy', unidade: 'UN', valor_unitario: 1890.00, codigo_familia: '1', descricao_familia: 'Eletrônicos', grupo: 'Celulares', subgrupo: 'Smartphones' },
  { codigo: '14', codigo_produto: 'PROD014', descricao: 'Headset Gamer HyperX', unidade: 'UN', valor_unitario: 420.00, codigo_familia: '1', descricao_familia: 'Eletrônicos', grupo: 'Celulares', subgrupo: 'Acessórios' },
  
  // Móveis - Escritório
  { codigo: '3', codigo_produto: 'PROD003', descricao: 'Cadeira Ergonômica Executiva', unidade: 'UN', valor_unitario: 750.00, codigo_familia: '2', descricao_familia: 'Móveis', grupo: 'Escritório', subgrupo: 'Cadeiras' },
  { codigo: '4', codigo_produto: 'PROD004', descricao: 'Mesa de Escritório L-Shape', unidade: 'UN', valor_unitario: 1280.00, codigo_familia: '2', descricao_familia: 'Móveis', grupo: 'Escritório', subgrupo: 'Mesas' },
  { codigo: '12', codigo_produto: 'PROD012', descricao: 'Arquivo de Aço 4 Gavetas', unidade: 'UN', valor_unitario: 680.00, codigo_familia: '2', descricao_familia: 'Móveis', grupo: 'Escritório', subgrupo: 'Arquivos' },
  { codigo: '15', codigo_produto: 'PROD015', descricao: 'Poltrona Presidente Couro', unidade: 'UN', valor_unitario: 1250.00, codigo_familia: '2', descricao_familia: 'Móveis', grupo: 'Escritório', subgrupo: 'Cadeiras' },
  
  // Móveis - Armazenamento
  { codigo: '10', codigo_produto: 'PROD010', descricao: 'Estante de Aço 5 Prateleiras', unidade: 'UN', valor_unitario: 450.00, codigo_familia: '2', descricao_familia: 'Móveis', grupo: 'Armazenamento', subgrupo: 'Estantes' },
  
  // Papelaria - Material Escolar
  { codigo: '6', codigo_produto: 'PROD006', descricao: 'Kit Canetas Bic 50 unidades', unidade: 'CX', valor_unitario: 45.50, codigo_familia: '3', descricao_familia: 'Papelaria', grupo: 'Material Escolar', subgrupo: 'Canetas' },
  { codigo: '7', codigo_produto: 'PROD007', descricao: 'Papel A4 Sulfite 500 folhas', unidade: 'PC', valor_unitario: 28.90, codigo_familia: '3', descricao_familia: 'Papelaria', grupo: 'Material Escolar', subgrupo: 'Papel' },
  { codigo: '13', codigo_produto: 'PROD013', descricao: 'Calculadora Científica HP', unidade: 'UN', valor_unitario: 125.00, codigo_familia: '3', descricao_familia: 'Papelaria', grupo: 'Material Escolar', subgrupo: 'Calculadoras' },
];

// Dados mock para DFamilias
const mockDFamilias: DFamilias[] = [
  { codigo: '1', nome_familia: 'Eletrônicos' },
  { codigo: '2', nome_familia: 'Móveis' },
  { codigo: '3', nome_familia: 'Papelaria' },
  { codigo: '4', nome_familia: 'Ferramentas' },
  { codigo: '5', nome_familia: 'Casa e Jardim' },
];

// Dados mock para DPosicaoEstoque
const mockDPosicaoEstoque: DPosicaoEstoque[] = [
  // Eletrônicos - com bons estoques
  { ccodigo: '1', cdescricao: 'Notebook Dell Inspiron 15', fisico: 15, ncmc: 2200.00, ncodprod: 1 },
  { ccodigo: '2', cdescricao: 'Mouse Wireless Logitech MX Master', fisico: 45, ncmc: 220.00, ncodprod: 2 },
  { ccodigo: '5', cdescricao: 'Impressora HP LaserJet Pro', fisico: 8, ncmc: 1200.00, ncodprod: 5 },
  { ccodigo: '8', cdescricao: 'Monitor LED 24 polegadas', fisico: 12, ncmc: 680.00, ncodprod: 8 },
  { ccodigo: '9', cdescricao: 'Teclado Mecânico RGB', fisico: 25, ncmc: 250.00, ncodprod: 9 },
  { ccodigo: '11', cdescricao: 'Smartphone Samsung Galaxy', fisico: 18, ncmc: 1450.00, ncodprod: 11 },
  { ccodigo: '14', cdescricao: 'Headset Gamer HyperX', fisico: 30, ncmc: 320.00, ncodprod: 14 },
  
  // Móveis - estoques médios
  { ccodigo: '3', cdescricao: 'Cadeira Ergonômica Executiva', fisico: 6, ncmc: 580.00, ncodprod: 3 },
  { ccodigo: '4', cdescricao: 'Mesa de Escritório L-Shape', fisico: 3, ncmc: 980.00, ncodprod: 4 },
  { ccodigo: '10', cdescricao: 'Estante de Aço 5 Prateleiras', fisico: 8, ncmc: 350.00, ncodprod: 10 },
  { ccodigo: '12', cdescricao: 'Arquivo de Aço 4 Gavetas', fisico: 4, ncmc: 520.00, ncodprod: 12 },
  { ccodigo: '15', cdescricao: 'Poltrona Presidente Couro', fisico: 2, ncmc: 950.00, ncodprod: 15 },
  
  // Papelaria - estoques altos
  { ccodigo: '6', cdescricao: 'Kit Canetas Bic 50 unidades', fisico: 120, ncmc: 35.00, ncodprod: 6 },
  { ccodigo: '7', cdescricao: 'Papel A4 Sulfite 500 folhas', fisico: 200, ncmc: 22.00, ncodprod: 7 },
  { ccodigo: '13', cdescricao: 'Calculadora Científica HP', fisico: 15, ncmc: 95.00, ncodprod: 13 },
  
  // Produtos sem estoque (estoque zero)
  { ccodigo: '16', cdescricao: 'Webcam Full HD Logitech', fisico: 0, ncmc: 180.00, ncodprod: 16 },
  { ccodigo: '17', cdescricao: 'Mesa Gamer RGB', fisico: 0, ncmc: 1200.00, ncodprod: 17 },
  { ccodigo: '18', cdescricao: 'Microfone Condensador', fisico: 0, ncmc: 250.00, ncodprod: 18 },
  { ccodigo: '19', cdescricao: 'Cadeira Gamer Pro', fisico: 0, ncmc: 800.00, ncodprod: 19 },
  { ccodigo: '20', cdescricao: 'Luminária LED Articulada', fisico: 0, ncmc: 120.00, ncodprod: 20 },
];

// Gerar dados de pedidos simulados com fornecedores
const generateMockFPedidos = (): FPedidos[] => {
  const pedidos: FPedidos[] = [];
  let pedidoId = 1;
  
  // Gerar pedidos para 2024 e 2025
  for (let ano = 2024; ano <= 2025; ano++) {
    for (let mes = 1; mes <= 12; mes++) {
      // Para 2025, só gerar até o mês atual
      if (ano === 2025 && mes > new Date().getMonth() + 1) continue;
      
      // Variação sazonal - novembro e dezembro têm mais vendas
      let multiplicador = 1;
      if (mes === 11 || mes === 12) multiplicador = 1.8;
      else if (mes === 6 || mes === 7) multiplicador = 1.3;
      else if (mes === 1 || mes === 2) multiplicador = 0.7;
      
      const numPedidosMes = Math.floor((Math.random() * 80 + 120) * multiplicador); // 120-200 pedidos base
      
      for (let i = 0; i < numPedidosMes; i++) {
        // Escolher entre cliente normal ou fornecedor (30% chance de ser fornecedor)
        const ehFornecedor = Math.random() < 0.3;
        const cliente = ehFornecedor 
          ? mockDFornecedores[Math.floor(Math.random() * mockDFornecedores.length)]
          : mockDClientes[Math.floor(Math.random() * mockDClientes.length)];
        
        const produto = mockDProdutos[Math.floor(Math.random() * mockDProdutos.length)];
        const vendedor = mockDUsuarios[Math.floor(Math.random() * mockDUsuarios.length)];
        
        // Quantidade varia conforme o tipo de produto
        let qtdeMin = 1, qtdeMax = 5;
        if (produto.descricao_familia === 'Papelaria') {
          qtdeMin = 5;
          qtdeMax = 50;
        } else if (produto.descricao_familia === 'Móveis') {
          qtdeMin = 1;
          qtdeMax = 3;
        }
        
        const qtde = Math.floor(Math.random() * (qtdeMax - qtdeMin + 1)) + qtdeMin;
        const dia = Math.floor(Math.random() * 28) + 1;
        
        // Adicionar algum desconto ocasional
        const valorDesconto = Math.random() < 0.2 ? (produto.valor_unitario || 0) * 0.05 * qtde : 0;
        const valorUnitarioFinal = (produto.valor_unitario || 0) - (valorDesconto / qtde);
        
        pedidos.push({
          cchave_nfe: `NFE${pedidoId.toString().padStart(6, '0')}`,
          nid_item_pedido: pedidoId,
          cod_empresa: '1',
          data_emissao: `${ano}-${mes.toString().padStart(2, '0')}-${dia.toString().padStart(2, '0')}`,
          cod_nf: `NF${pedidoId}`,
          cod_pedido: `PED${pedidoId}`,
          cod_prod: produto.codigo,
          descricao: produto.descricao,
          qtde: qtde,
          valor_unitario: produto.valor_unitario,
          valor_desconto: valorDesconto,
          valor_total: qtde * valorUnitarioFinal,
          cod_cliente: cliente.codigo_cliente_omie,
          oppedido: `OP${pedidoId}`,
          nidvendedor: vendedor.codigo_vendedor,
          ccancelado: 'N',
          cdevparcial: 'N',
          cdevolvido: 'N'
        });
        
        pedidoId++;
      }
    }
  }
  
  console.log(`Gerados ${pedidos.length} pedidos mock para simulação (2024-2025) incluindo fornecedores`);
  return pedidos;
};

const mockFPedidos = generateMockFPedidos();

// Gerar dados mock para FContasReceber
const generateMockFContasReceber = (): FContasReceber[] => {
  const contasReceber: FContasReceber[] = [];
  let codigoLancamento = 1000;

  const tiposDocumento = ['DUP', 'REC', 'CHQ', 'BOL', 'PIX', 'TED', 'DOC'];
  const statusTitulos = ['RECEBIDO', 'EM_ABERTO', 'VENCIDO', 'CANCELADO'];
  
  // Gerar contas para 2024 e 2025
  for (let ano = 2024; ano <= 2025; ano++) {
    for (let mes = 1; mes <= 12; mes++) {
      // Para 2025, só gerar até o mês atual
      if (ano === 2025 && mes > new Date().getMonth() + 1) continue;
      
      const numContasMes = Math.floor(Math.random() * 50 + 30); // 30-80 contas por mês
      
      for (let i = 0; i < numContasMes; i++) {
        const cliente = mockDClientes[Math.floor(Math.random() * mockDClientes.length)];
        const categoria = mockDCategorias[Math.floor(Math.random() * mockDCategorias.length)];
        const tipoDocumento = tiposDocumento[Math.floor(Math.random() * tiposDocumento.length)];
        
        const dia = Math.floor(Math.random() * 28) + 1;
        const dataEmissao = `${ano}-${mes.toString().padStart(2, '0')}-${dia.toString().padStart(2, '0')}`;
        
        // Data de vencimento 30-90 dias após emissão
        const diasVencimento = Math.floor(Math.random() * 60) + 30;
        const dataVencimento = new Date(dataEmissao);
        dataVencimento.setDate(dataVencimento.getDate() + diasVencimento);
        
        // Determinar status baseado na data
        let status = 'EM_ABERTO';
        const hoje = new Date();
        if (dataVencimento < hoje) {
          // 70% chance de estar recebido se venceu
          status = Math.random() < 0.7 ? 'RECEBIDO' : 'VENCIDO';
        } else {
          // Para títulos não vencidos, 40% chance de estar recebido
          status = Math.random() < 0.4 ? 'RECEBIDO' : 'EM_ABERTO';
        }
        
        const valor = Math.floor(Math.random() * 50000) + 1000; // R$ 1.000 a R$ 50.000
        
        contasReceber.push({
          codigo_categoria: categoria.codigo,
          percentual: Math.random() * 100,
          valor: valor,
          codigo_cliente_fornecedor: Number(cliente.codigo_cliente_omie),
          codigo_lancamento_integracao: `INT${codigoLancamento}`,
          codigo_lancamento_omie: codigoLancamento,
          codigo_tipo_documento: tipoDocumento,
          data_emissao: dataEmissao,
          data_previsao: dataEmissao,
          data_registro: dataEmissao,
          data_vencimento: dataVencimento.toISOString().split('T')[0],
          id_conta_corrente: Math.floor(Math.random() * 5) + 1,
          id_origem: 'OMIE',
          numero_documento: `DOC${codigoLancamento}`,
          numero_documento_fiscal: `${Math.floor(Math.random() * 999999) + 100000}`,
          numero_parcela: Math.random() < 0.3 ? `${Math.floor(Math.random() * 12) + 1}/12` : '1/1',
          status_titulo: status,
          tipo_agrupamento: 'VENDAS',
          valor_documento: valor,
          boleto_gerado: Math.random() < 0.6 ? 'S' : 'N',
          data_emissao_boleto: Math.random() < 0.6 ? dataEmissao : undefined,
          usuario_inclusao: 'SISTEMA',
          usuario_alteracao: status === 'RECEBIDO' ? 'SISTEMA' : undefined,
          data_inclusao: dataEmissao,
          data_alteracao: status === 'RECEBIDO' ? dataEmissao : undefined,
          hora_inclusao: '09:00:00',
          hora_alteracao: status === 'RECEBIDO' ? '14:30:00' : undefined
        });
        
        codigoLancamento++;
      }
    }
  }
  
  console.log(`Geradas ${contasReceber.length} contas a receber mock para simulação (2024-2025)`);
  return contasReceber;
};

const mockFContasReceber = generateMockFContasReceber();

// Classe mock do ApiService
export class MockApiService {
  // Simular delay de rede
  private static async delay(ms: number = 300): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Métodos para DClientes
  static async getDClientes(): Promise<DClientes[]> {
    await this.delay();
    return mockDClientes;
  }

  // Métodos para DUsuarios
  static async getDUsuarios(): Promise<DUsuarios[]> {
    await this.delay();
    return mockDUsuarios;
  }

  // Métodos para DProdutos
  static async getDProdutos(): Promise<DProdutos[]> {
    await this.delay();
    return mockDProdutos;
  }

  // Métodos para FPedidos
  static async getFPedidos(): Promise<FPedidos[]> {
    await this.delay();
    return mockFPedidos;
  }

  // Método para DFornecedores
  static async getDFornecedores(): Promise<DFornecedores[]> {
    await this.delay();
    return mockDFornecedores;
  }

  // Métodos básicos para outras tabelas (retornando arrays vazios por enquanto)
  static async getDCategorias(): Promise<DCategorias[]> {
    await this.delay();
    return mockDCategorias;
  }

  static async getDContasCorrentes(): Promise<DContasCorrentes[]> {
    await this.delay();
    return [];
  }

  static async getDDepartamentos(): Promise<DDepartamentos[]> {
    await this.delay();
    return [];
  }

  static async getDFamilias(): Promise<DFamilias[]> {
    await this.delay();
    return mockDFamilias;
  }

  static async getDFiliais(): Promise<DFiliais[]> {
    await this.delay();
    return [{ codigo_empresa: '1', nome_fantasia: 'Matriz' }];
  }

  static async getDMovEstoque(): Promise<DMovEstoque[]> {
    await this.delay();
    return [];
  }

  static async getDPosicaoEstoque(): Promise<DPosicaoEstoque[]> {
    await this.delay();
    return mockDPosicaoEstoque;
  }

  static async getDProdutoFornecedor(): Promise<DProdutoFornecedor[]> {
    await this.delay();
    return [];
  }

  static async getFContasPagar(): Promise<FContasPagar[]> {
    await this.delay();
    return mockFContasPagar;
  }

  static async getFContasReceber(): Promise<FContasReceber[]> {
    console.log('Using mock data for FContasReceber');
    await this.delay();
    return mockFContasReceber;
  }

  static async getFFluxoCaixa(): Promise<FFluxoCaixa[]> {
    await this.delay();
    return mockFFluxoCaixa;
  }

  static async getFMovimentacao(): Promise<FMovimentacao[]> {
    await this.delay();
    return [];
  }

  static async getFMovimentacaoReceber(): Promise<FMovimentacaoReceber[]> {
    await this.delay();
    return [];
  }

  static async getGolampExecucao(): Promise<GolampExecucao[]> {
    await this.delay();
    return [];
  }

  static async getSchemaMigrations(): Promise<SchemaMigrations[]> {
    await this.delay();
    return [];
  }
}
