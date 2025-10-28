
// Simulação completa do banco PostgreSQL para desenvolvimento
export interface DCategorias {
  codigo: string;
  conta_despesa?: string;
  descricao?: string;
}

export interface DClientes {
  codigo_cliente_integracao?: string;
  codigo_cliente_omie: string;
  nome_fantasia?: string;
  tags?: string;
  cidade?: string;
  cidade_ibge?: number;
  bairro?: string;
}

export interface DContasCorrentes {
  ncodcc: number;
  descricao?: string;
  tipo?: string;
  tipo_conta_corrente?: string;
  codigo_banco?: string;
  codigo_agencia?: string;
  numero_conta_corrente?: string;
  pix_sn?: string;
  saldo_data?: string;
  saldo_inicial?: number;
  per_multa?: number;
  per_juros?: number;
  observacao?: string;
  user_inc?: string;
  data_inc?: string;
  hora_inc?: string;
  user_alt?: string;
  data_alt?: string;
  hora_alt?: string;
  importado_api?: string;
  inativo?: string;
}

export interface DDepartamentos {
  codigo: string;
  descricao?: string;
  estrutura?: string;
  inativo?: string;
}

export interface DFamilias {
  cod_familia?: string;
  codigo: string;
  nome_familia?: string;
}

export interface DFiliais {
  codigo_empresa: string;
  nome_fantasia?: string;
}

export interface DFornecedores {
  codigo_cliente_integracao?: string;
  codigo_cliente_omie: string;
  nome_fantasia?: string;
  cidade?: string;
  cidade_ibge?: number;
  bairro?: string;
}

export interface DMovEstoque {
  cod_prod: number;
  cod_int_prod?: string;
  codigo?: string;
  descricao?: string;
  data_ultima_entrada?: string;
  quantidade_entrada?: number;
}

export interface DPosicaoEstoque {
  ncodprod: number;
  codigo_local_estoque?: string;
  ccodint?: string;
  ccodigo?: string;
  cdescricao?: string;
  fisico?: number;
  npreco_unitario?: number;
  ncmc?: number;
}

export interface DProdutoFornecedor {
  ncodprod: string;
  ccodigo?: string;
  cdescricaoproduto?: string;
  ncodforn: string;
  cnomefantasia?: string;
}

export interface DProdutos {
  codigo: string;
  codigo_produto?: string;
  descricao?: string;
  unidade?: string;
  valor_unitario?: number;
  codigo_familia?: string;
  descricao_familia?: string;
  codigo_grupo?: number;
  grupo?: string;
  codigo_subgrupo?: number;
  subgrupo?: string;
  tipo_caracteristica?: string;
}

export interface DUsuarios {
  codigo_vendedor: string;
  nome_vendedor?: string;
}

export interface FContasPagar {
  codigo_categoria?: string;
  percentual?: number;
  valor?: number;
  codigo_cliente_fornecedor?: number;
  codigo_lancamento_integracao?: string;
  codigo_lancamento_omie: number;
  codigo_tipo_documento?: string;
  data_emissao?: string;
  data_entrada?: string;
  data_previsao?: string;
  data_vencimento?: string;
  id_conta_corrente?: number;
  id_origem?: string;
  retem_cofins?: string;
  retem_csll?: string;
  retem_inss?: string;
  retem_ir?: string;
  retem_iss?: string;
  retem_pis?: string;
  status_titulo?: string;
  valor_documento?: number;
  data_inclusao?: string;
  hora_inclusao?: string;
  usuario_inclusao?: string;
  data_alteracao?: string;
  hora_alteracao?: string;
}

export interface FContasReceber {
  codigo_categoria?: string;
  percentual?: number;
  valor?: number;
  codigo_cliente_fornecedor?: number;
  codigo_lancamento_integracao?: string;
  codigo_lancamento_omie: number;
  codigo_tipo_documento?: string;
  data_emissao?: string;
  data_previsao?: string;
  data_registro?: string;
  data_vencimento?: string;
  id_conta_corrente?: number;
  id_origem?: string;
  numero_documento?: string;
  numero_documento_fiscal?: string;
  numero_parcela?: string;
  status_titulo?: string;
  tipo_agrupamento?: string;
  valor_documento?: number;
  boleto_gerado?: string;
  data_emissao_boleto?: string;
  usuario_inclusao?: string;
  usuario_alteracao?: string;
  data_inclusao?: string;
  data_alteracao?: string;
  hora_inclusao?: string;
  hora_alteracao?: string;
}

export interface FFluxoCaixa {
  id: number;
  ano?: number;
  mes?: number;
  codigo_categoria?: string;
  descricao_categoria?: string;
  valor?: number;
  data_execucao?: string;
}

export interface FMovimentacao {
  cod_cliente?: number;
  cnpj_cliente?: string;
  categoria?: string;
  grupo?: string;
  natureza?: string;
  doc_fiscal?: string;
  parcela?: string;
  titulo?: string;
  status?: string;
  tipo?: string;
  data_emissao?: string;
  data_pagamento?: string;
  data_previsao?: string;
  data_vencimento?: string;
  data_registro?: string;
  conta_corrente?: number;
  cod_titulo: number;
  valor_titulo?: number;
  val_pago?: number;
  val_liquido?: number;
  val_aberto?: number;
  multa?: number;
  juros?: number;
  desconto?: number;
  tipo_detalhes?: string;
  fornecedor_nome?: string;
}

export interface FMovimentacaoReceber {
  cod_cliente?: number;
  cnpj_cliente?: string;
  categoria?: string;
  grupo?: string;
  natureza?: string;
  doc_fiscal?: string;
  parcela?: string;
  titulo?: string;
  status?: string;
  tipo?: string;
  data_emissao?: string;
  data_pagamento?: string;
  data_previsao?: string;
  data_vencimento?: string;
  data_registro?: string;
  conta_corrente?: number;
  cod_titulo: number;
  valor_titulo?: number;
  val_pago?: number;
  val_liquido?: number;
  val_aberto?: number;
  multa?: number;
  juros?: number;
  desconto?: number;
}

export interface FPedidos {
  cchave_nfe: string;
  nid_item_pedido: number;
  cod_empresa?: string;
  data_emissao?: string;
  cod_nf?: string;
  cod_pedido?: string;
  cod_prod?: string;
  descricao?: string;
  qtde?: number;
  valor_unitario?: number;
  valor_desconto?: number;
  valor_total?: number;
  cod_cliente?: string;
  oppedido?: string;
  nidvendedor?: string;
  ccancelado?: string;
  cdevparcial?: string;
  cdevolvido?: string;
}

export interface GolampExecucao {
  id: number;
  dcategorias?: number;
  dclientes?: number;
  dcontas_correntes?: number;
  fcontas_pagar?: number;
  fcontas_receber?: number;
  ddepartamentos?: number;
  dposicao_estoque?: number;
  dfiliais?: number;
  dfamilias?: number;
  dfornecedores?: number;
  dmov_estoque?: number;
  fmovimentacao_receber?: number;
  fpedidos?: number;
  dprodutos?: number;
  dproduto_fornecedor?: number;
  dusuarios?: number;
  ffluxo_caixa?: number;
  start?: string;
  finish?: string;
}

export interface SchemaMigrations {
  version: number;
  dirty: boolean;
}

// Dados simulados mais robustos
export const mockData = {
  dcategorias: [
    { codigo: "001", conta_despesa: "Despesas Administrativas", descricao: "Despesas gerais da administração" },
    { codigo: "002", conta_despesa: "Despesas Comerciais", descricao: "Despesas relacionadas a vendas" },
    { codigo: "003", conta_despesa: "Despesas Financeiras", descricao: "Juros e taxas financeiras" },
    { codigo: "004", conta_despesa: "Despesas Operacionais", descricao: "Despesas operacionais diversas" },
    { codigo: "005", conta_despesa: "Impostos e Taxas", descricao: "Impostos e taxas governamentais" },
    { codigo: "006", conta_despesa: "Aluguel", descricao: "Despesas com aluguel" },
    { codigo: "007", conta_despesa: "Energia Elétrica", descricao: "Conta de energia elétrica" },
    { codigo: "008", conta_despesa: "Telefone", descricao: "Despesas com telefone" }
  ] as DCategorias[],

  dclientes: [
    { codigo_cliente_omie: "1001", nome_fantasia: "Empresa ABC Ltda", cidade: "São Paulo", bairro: "Centro", cidade_ibge: 3550308, tags: "cliente,varejo" },
    { codigo_cliente_omie: "1002", nome_fantasia: "Comércio XYZ", cidade: "Rio de Janeiro", bairro: "Copacabana", cidade_ibge: 3304557, tags: "cliente,atacado" },
    { codigo_cliente_omie: "1003", nome_fantasia: "Indústria 123", cidade: "Belo Horizonte", bairro: "Savassi", cidade_ibge: 3106200, tags: "industria" },
    { codigo_cliente_omie: "1004", nome_fantasia: "Serviços DEF", cidade: "Porto Alegre", bairro: "Moinhos de Vento", cidade_ibge: 4314902, tags: "servicos" },
    { codigo_cliente_omie: "1005", nome_fantasia: "Loja GHI", cidade: "Curitiba", bairro: "Batel", cidade_ibge: 4106902, tags: "varejo,loja" },
    { codigo_cliente_omie: "1006", nome_fantasia: "Distribuidora JKL", cidade: "Salvador", bairro: "Pituba", cidade_ibge: 2927408, tags: "distribuidor" },
    { codigo_cliente_omie: "1007", nome_fantasia: "Construtora MNO", cidade: "Fortaleza", bairro: "Aldeota", cidade_ibge: 2304400, tags: "construcao" },
    { codigo_cliente_omie: "1008", nome_fantasia: "Supermercado PQR", cidade: "Recife", bairro: "Boa Viagem", cidade_ibge: 2611606, tags: "supermercado" }
  ] as DClientes[],

  dcontas_correntes: [
    { ncodcc: 1, descricao: "Conta Principal Bradesco", tipo: "Corrente", codigo_banco: "237", codigo_agencia: "1234", numero_conta_corrente: "12345-6", saldo_inicial: 50000, pix_sn: "S" },
    { ncodcc: 2, descricao: "Conta Poupança Itaú", tipo: "Poupança", codigo_banco: "341", codigo_agencia: "5678", numero_conta_corrente: "67890-1", saldo_inicial: 25000, pix_sn: "N" },
    { ncodcc: 3, descricao: "Conta Investimento Santander", tipo: "Aplicação", codigo_banco: "033", codigo_agencia: "9876", numero_conta_corrente: "54321-0", saldo_inicial: 100000, pix_sn: "S" },
    { ncodcc: 4, descricao: "Conta Corrente Banco do Brasil", tipo: "Corrente", codigo_banco: "001", codigo_agencia: "1111", numero_conta_corrente: "22222-3", saldo_inicial: 75000, pix_sn: "S" }
  ] as DContasCorrentes[],

  ddepartamentos: [
    { codigo: "ADM", descricao: "Administração", estrutura: "001", inativo: "N" },
    { codigo: "VEN", descricao: "Vendas", estrutura: "002", inativo: "N" },
    { codigo: "EST", descricao: "Estoque", estrutura: "003", inativo: "N" },
    { codigo: "FIN", descricao: "Financeiro", estrutura: "004", inativo: "N" },
    { codigo: "COM", descricao: "Compras", estrutura: "005", inativo: "N" },
    { codigo: "RH", descricao: "Recursos Humanos", estrutura: "006", inativo: "N" }
  ] as DDepartamentos[],

  dfamilias: [
    { codigo: "001", cod_familia: "ELE", nome_familia: "Eletrônicos" },
    { codigo: "002", cod_familia: "VES", nome_familia: "Vestuário" },
    { codigo: "003", cod_familia: "ALI", nome_familia: "Alimentação" },
    { codigo: "004", cod_familia: "LIV", nome_familia: "Livros" },
    { codigo: "005", cod_familia: "CAR", nome_familia: "Carros e Motos" },
    { codigo: "006", cod_familia: "CAS", nome_familia: "Casa e Jardim" }
  ] as DFamilias[],

  dfiliais: [
    { codigo_empresa: "001", nome_fantasia: "Matriz São Paulo" },
    { codigo_empresa: "002", nome_fantasia: "Filial Rio de Janeiro" },
    { codigo_empresa: "003", nome_fantasia: "Filial Belo Horizonte" },
    { codigo_empresa: "004", nome_fantasia: "Filial Porto Alegre" }
  ] as DFiliais[],

  dfornecedores: [
    { codigo_cliente_omie: "2001", nome_fantasia: "Fornecedor Alpha Ltda", cidade: "São Paulo", bairro: "Industrial", cidade_ibge: 3550308 },
    { codigo_cliente_omie: "2002", nome_fantasia: "Fornecedor Beta S.A.", cidade: "Santos", bairro: "Porto", cidade_ibge: 3548500 },
    { codigo_cliente_omie: "2003", nome_fantasia: "Fornecedor Gamma", cidade: "Campinas", bairro: "Centro", cidade_ibge: 3509502 },
    { codigo_cliente_omie: "2004", nome_fantasia: "Distribuidora Delta", cidade: "Guarulhos", bairro: "Industrial", cidade_ibge: 3518800 },
    { codigo_cliente_omie: "2005", nome_fantasia: "Importadora Epsilon", cidade: "Osasco", bairro: "Centro", cidade_ibge: 3534401 }
  ] as DFornecedores[],

  dmov_estoque: [
    { cod_prod: 1001, cod_int_prod: "INT001", codigo: "PROD001", descricao: "Smartphone Samsung Galaxy", data_ultima_entrada: "2024-01-15", quantidade_entrada: 100 },
    { cod_prod: 1002, cod_int_prod: "INT002", codigo: "PROD002", descricao: "Notebook Dell Inspiron", data_ultima_entrada: "2024-01-10", quantidade_entrada: 50 },
    { cod_prod: 1003, cod_int_prod: "INT003", codigo: "PROD003", descricao: "Mouse Logitech", data_ultima_entrada: "2024-01-20", quantidade_entrada: 200 },
    { cod_prod: 1004, cod_int_prod: "INT004", codigo: "PROD004", descricao: "Teclado Mecânico", data_ultima_entrada: "2024-01-18", quantidade_entrada: 75 }
  ] as DMovEstoque[],

  dposicao_estoque: [
    { ncodprod: 1001, codigo_local_estoque: "EST001", ccodint: "INT001", ccodigo: "PROD001", cdescricao: "Smartphone Samsung Galaxy", fisico: 150, npreco_unitario: 899.99, ncmc: 750.00 },
    { ncodprod: 1002, codigo_local_estoque: "EST001", ccodint: "INT002", ccodigo: "PROD002", cdescricao: "Notebook Dell Inspiron", fisico: 80, npreco_unitario: 2499.90, ncmc: 2100.00 },
    { ncodprod: 1003, codigo_local_estoque: "EST001", ccodint: "INT003", ccodigo: "PROD003", cdescricao: "Mouse Logitech", fisico: 300, npreco_unitario: 89.90, ncmc: 65.00 },
    { ncodprod: 1004, codigo_local_estoque: "EST001", ccodint: "INT004", ccodigo: "PROD004", cdescricao: "Teclado Mecânico", fisico: 120, npreco_unitario: 299.90, ncmc: 220.00 },
    { ncodprod: 1005, codigo_local_estoque: "EST001", ccodint: "INT005", ccodigo: "PROD005", cdescricao: "Monitor 24 polegadas", fisico: 25, npreco_unitario: 599.90, ncmc: 450.00 }
  ] as DPosicaoEstoque[],

  dproduto_fornecedor: [
    { ncodprod: "1001", ccodigo: "PROD001", cdescricaoproduto: "Smartphone Samsung Galaxy", ncodforn: "2001", cnomefantasia: "Fornecedor Alpha Ltda" },
    { ncodprod: "1002", ccodigo: "PROD002", cdescricaoproduto: "Notebook Dell Inspiron", ncodforn: "2002", cnomefantasia: "Fornecedor Beta S.A." },
    { ncodprod: "1003", ccodigo: "PROD003", cdescricaoproduto: "Mouse Logitech", ncodforn: "2003", cnomefantasia: "Fornecedor Gamma" },
    { ncodprod: "1004", ccodigo: "PROD004", cdescricaoproduto: "Teclado Mecânico", ncodforn: "2001", cnomefantasia: "Fornecedor Alpha Ltda" },
    { ncodprod: "1005", ccodigo: "PROD005", cdescricaoproduto: "Monitor 24 polegadas", ncodforn: "2004", cnomefantasia: "Distribuidora Delta" }
  ] as DProdutoFornecedor[],

  dprodutos: [
    { codigo: "PROD001", codigo_produto: "001", descricao: "Smartphone Samsung Galaxy", unidade: "UN", valor_unitario: 899.99, codigo_familia: "001", descricao_familia: "Eletrônicos", codigo_grupo: 1, grupo: "Smartphones", codigo_subgrupo: 101, subgrupo: "Android" },
    { codigo: "PROD002", codigo_produto: "002", descricao: "Notebook Dell Inspiron", unidade: "UN", valor_unitario: 2499.90, codigo_familia: "001", descricao_familia: "Eletrônicos", codigo_grupo: 2, grupo: "Notebooks", codigo_subgrupo: 201, subgrupo: "Dell" },
    { codigo: "PROD003", codigo_produto: "003", descricao: "Mouse Logitech", unidade: "UN", valor_unitario: 89.90, codigo_familia: "001", descricao_familia: "Eletrônicos", codigo_grupo: 3, grupo: "Periféricos", codigo_subgrupo: 301, subgrupo: "Mouse" },
    { codigo: "PROD004", codigo_produto: "004", descricao: "Teclado Mecânico", unidade: "UN", valor_unitario: 299.90, codigo_familia: "001", descricao_familia: "Eletrônicos", codigo_grupo: 3, grupo: "Periféricos", codigo_subgrupo: 302, subgrupo: "Teclado" },
    { codigo: "PROD005", codigo_produto: "005", descricao: "Monitor 24 polegadas", unidade: "UN", valor_unitario: 599.90, codigo_familia: "001", descricao_familia: "Eletrônicos", codigo_grupo: 4, grupo: "Monitores", codigo_subgrupo: 401, subgrupo: "24 polegadas" }
  ] as DProdutos[],

  dusuarios: [
    { codigo_vendedor: "VEN001", nome_vendedor: "João Silva Santos" },
    { codigo_vendedor: "VEN002", nome_vendedor: "Maria Santos Oliveira" },
    { codigo_vendedor: "VEN003", nome_vendedor: "Pedro Oliveira Costa" },
    { codigo_vendedor: "VEN004", nome_vendedor: "Ana Costa Lima" },
    { codigo_vendedor: "VEN005", nome_vendedor: "Carlos Lima Pereira" }
  ] as DUsuarios[],

  fcontas_pagar: [
    { codigo_lancamento_omie: 1001, valor_documento: 1500.00, data_emissao: "2024-01-15", data_vencimento: "2024-02-15", status_titulo: "Aberto", codigo_categoria: "001", codigo_cliente_fornecedor: 2001 },
    { codigo_lancamento_omie: 1002, valor_documento: 2300.50, data_emissao: "2024-01-20", data_vencimento: "2024-02-20", status_titulo: "Pago", codigo_categoria: "002", codigo_cliente_fornecedor: 2002 },
    { codigo_lancamento_omie: 1003, valor_documento: 875.25, data_emissao: "2024-01-25", data_vencimento: "2024-02-25", status_titulo: "Aberto", codigo_categoria: "003", codigo_cliente_fornecedor: 2003 },
    { codigo_lancamento_omie: 1004, valor_documento: 3200.00, data_emissao: "2024-02-01", data_vencimento: "2024-03-01", status_titulo: "Aberto", codigo_categoria: "001", codigo_cliente_fornecedor: 2001 },
    { codigo_lancamento_omie: 1005, valor_documento: 1850.75, data_emissao: "2024-02-05", data_vencimento: "2024-03-05", status_titulo: "Pago", codigo_categoria: "004", codigo_cliente_fornecedor: 2004 }
  ] as FContasPagar[],

  fcontas_receber: [
    { codigo_lancamento_omie: 2001, valor_documento: 3500.00, data_emissao: "2024-01-10", data_vencimento: "2024-02-10", status_titulo: "Aberto", codigo_categoria: "001", codigo_cliente_fornecedor: 1001 },
    { codigo_lancamento_omie: 2002, valor_documento: 1890.75, data_emissao: "2024-01-15", data_vencimento: "2024-02-15", status_titulo: "Pago", codigo_categoria: "002", codigo_cliente_fornecedor: 1002 },
    { codigo_lancamento_omie: 2003, valor_documento: 2750.00, data_emissao: "2024-01-18", data_vencimento: "2024-02-18", status_titulo: "Aberto", codigo_categoria: "003", codigo_cliente_fornecedor: 1003 },
    { codigo_lancamento_omie: 2004, valor_documento: 4200.50, data_emissao: "2024-02-01", data_vencimento: "2024-03-01", status_titulo: "Aberto", codigo_categoria: "001", codigo_cliente_fornecedor: 1004 },
    { codigo_lancamento_omie: 2005, valor_documento: 1575.25, data_emissao: "2024-02-05", data_vencimento: "2024-03-05", status_titulo: "Pago", codigo_categoria: "004", codigo_cliente_fornecedor: 1005 }
  ] as FContasReceber[],

  ffluxo_caixa: [
    { id: 1, ano: 2024, mes: 1, codigo_categoria: "001", descricao_categoria: "Receitas de Vendas", valor: 150000.00, data_execucao: "2024-01-31T23:59:59" },
    { id: 2, ano: 2024, mes: 1, codigo_categoria: "002", descricao_categoria: "Despesas Operacionais", valor: -85000.00, data_execucao: "2024-01-31T23:59:59" },
    { id: 3, ano: 2024, mes: 2, codigo_categoria: "001", descricao_categoria: "Receitas de Vendas", valor: 175000.00, data_execucao: "2024-02-29T23:59:59" },
    { id: 4, ano: 2024, mes: 2, codigo_categoria: "002", descricao_categoria: "Despesas Operacionais", valor: -92000.00, data_execucao: "2024-02-29T23:59:59" },
    { id: 5, ano: 2024, mes: 3, codigo_categoria: "001", descricao_categoria: "Receitas de Vendas", valor: 165000.00, data_execucao: "2024-03-31T23:59:59" },
    { id: 6, ano: 2024, mes: 3, codigo_categoria: "002", descricao_categoria: "Despesas Operacionais", valor: -88000.00, data_execucao: "2024-03-31T23:59:59" }
  ] as FFluxoCaixa[],

  fmovimentacao: [
    { cod_titulo: 1, cod_cliente: 1001, cnpj_cliente: "12.345.678/0001-90", valor_titulo: 1500.00, data_emissao: "2024-01-15", status: "Pago", tipo: "Pagar", categoria: "Fornecedor", fornecedor_nome: "Fornecedor Alpha Ltda" },
    { cod_titulo: 2, cod_cliente: 1002, cnpj_cliente: "98.765.432/0001-10", valor_titulo: 2300.50, data_emissao: "2024-01-20", status: "Aberto", tipo: "Pagar", categoria: "Fornecedor", fornecedor_nome: "Fornecedor Beta S.A." },
    { cod_titulo: 3, cod_cliente: 1003, cnpj_cliente: "11.222.333/0001-44", valor_titulo: 875.25, data_emissao: "2024-01-25", status: "Aberto", tipo: "Pagar", categoria: "Despesa", fornecedor_nome: "Fornecedor Gamma" }
  ] as FMovimentacao[],

  fmovimentacao_receber: [
    { cod_titulo: 1, cod_cliente: 1001, cnpj_cliente: "12.345.678/0001-90", valor_titulo: 3500.00, data_emissao: "2024-01-10", status: "Aberto", tipo: "Receber", categoria: "Cliente" },
    { cod_titulo: 2, cod_cliente: 1002, cnpj_cliente: "98.765.432/0001-10", valor_titulo: 1890.75, data_emissao: "2024-01-15", status: "Pago", tipo: "Receber", categoria: "Cliente" },
    { cod_titulo: 3, cod_cliente: 1003, cnpj_cliente: "11.222.333/0001-44", valor_titulo: 2750.00, data_emissao: "2024-01-18", status: "Aberto", tipo: "Receber", categoria: "Cliente" }
  ] as FMovimentacaoReceber[],

  fpedidos: [
    { cchave_nfe: "NFE001-2024-001", nid_item_pedido: 1, cod_empresa: "001", data_emissao: "2024-01-15", cod_nf: "001", cod_pedido: "PED001", cod_prod: "PROD001", descricao: "Smartphone Samsung Galaxy", qtde: 2, valor_unitario: 899.99, valor_desconto: 50.00, valor_total: 1749.98, cod_cliente: "1001", nidvendedor: "VEN001", ccancelado: "N", cdevparcial: "N", cdevolvido: "N" },
    { cchave_nfe: "NFE002-2024-002", nid_item_pedido: 2, cod_empresa: "001", data_emissao: "2024-01-16", cod_nf: "002", cod_pedido: "PED002", cod_prod: "PROD002", descricao: "Notebook Dell Inspiron", qtde: 1, valor_unitario: 2499.90, valor_desconto: 200.00, valor_total: 2299.90, cod_cliente: "1002", nidvendedor: "VEN002", ccancelado: "N", cdevparcial: "N", cdevolvido: "N" },
    { cchave_nfe: "NFE003-2024-003", nid_item_pedido: 3, cod_empresa: "001", data_emissao: "2024-01-17", cod_nf: "003", cod_pedido: "PED003", cod_prod: "PROD003", descricao: "Mouse Logitech", qtde: 5, valor_unitario: 89.90, valor_desconto: 25.00, valor_total: 424.50, cod_cliente: "1003", nidvendedor: "VEN001", ccancelado: "N", cdevparcial: "N", cdevolvido: "N" },
    { cchave_nfe: "NFE004-2024-004", nid_item_pedido: 4, cod_empresa: "002", data_emissao: "2024-01-18", cod_nf: "004", cod_pedido: "PED004", cod_prod: "PROD004", descricao: "Teclado Mecânico", qtde: 3, valor_unitario: 299.90, valor_desconto: 0.00, valor_total: 899.70, cod_cliente: "1004", nidvendedor: "VEN003", ccancelado: "N", cdevparcial: "N", cdevolvido: "N" }
  ] as FPedidos[],

  golamp_execucao: [
    { id: 1, dcategorias: 8, dclientes: 8, dcontas_correntes: 4, fcontas_pagar: 5, fcontas_receber: 5, ddepartamentos: 6, dposicao_estoque: 5, dfiliais: 4, dfamilias: 6, dfornecedores: 5, dmov_estoque: 4, fmovimentacao_receber: 3, fpedidos: 4, dprodutos: 5, dproduto_fornecedor: 5, dusuarios: 5, ffluxo_caixa: 6, start: "2024-01-01T00:00:00", finish: "2024-01-01T00:05:32" }
  ] as GolampExecucao[],

  schema_migrations: [
    { version: 1, dirty: false },
    { version: 2, dirty: false },
    { version: 3, dirty: false }
  ] as SchemaMigrations[]
};

// Simulação de conexão com banco
export class MockDatabase {
  static async query<T>(sql: string, params?: any[]): Promise<T[]> {
    // Simula delay de rede
    await new Promise(resolve => setTimeout(resolve, 100));
    
    console.log(`Executando query: ${sql}`, params);
    
    return [] as T[];
  }

  static async getTableData<T>(tableName: keyof typeof mockData): Promise<T[]> {
    // Simula delay de rede
    await new Promise(resolve => setTimeout(resolve, 100));
    
    console.log(`Buscando dados da tabela: ${tableName}`);
    
    return mockData[tableName] as T[];
  }

  // Métodos específicos para cada entidade
  static async getDCategorias(): Promise<DCategorias[]> {
    return this.getTableData('dcategorias');
  }

  static async getDClientes(): Promise<DClientes[]> {
    return this.getTableData('dclientes');
  }

  static async getDContasCorrentes(): Promise<DContasCorrentes[]> {
    return this.getTableData('dcontas_correntes');
  }

  static async getDDepartamentos(): Promise<DDepartamentos[]> {
    return this.getTableData('ddepartamentos');
  }

  static async getDFamilias(): Promise<DFamilias[]> {
    return this.getTableData('dfamilias');
  }

  static async getDFiliais(): Promise<DFiliais[]> {
    return this.getTableData('dfiliais');
  }

  static async getDFornecedores(): Promise<DFornecedores[]> {
    return this.getTableData('dfornecedores');
  }

  static async getDMovEstoque(): Promise<DMovEstoque[]> {
    return this.getTableData('dmov_estoque');
  }

  static async getDPosicaoEstoque(): Promise<DPosicaoEstoque[]> {
    return this.getTableData('dposicao_estoque');
  }

  static async getDProdutoFornecedor(): Promise<DProdutoFornecedor[]> {
    return this.getTableData('dproduto_fornecedor');
  }

  static async getDProdutos(): Promise<DProdutos[]> {
    return this.getTableData('dprodutos');
  }

  static async getDUsuarios(): Promise<DUsuarios[]> {
    return this.getTableData('dusuarios');
  }

  static async getFContasPagar(): Promise<FContasPagar[]> {
    return this.getTableData('fcontas_pagar');
  }

  static async getFContasReceber(): Promise<FContasReceber[]> {
    return this.getTableData('fcontas_receber');
  }

  static async getFFluxoCaixa(): Promise<FFluxoCaixa[]> {
    return this.getTableData('ffluxo_caixa');
  }

  static async getFMovimentacao(): Promise<FMovimentacao[]> {
    return this.getTableData('fmovimentacao');
  }

  static async getFMovimentacaoReceber(): Promise<FMovimentacaoReceber[]> {
    return this.getTableData('fmovimentacao_receber');
  }

  static async getFPedidos(): Promise<FPedidos[]> {
    return this.getTableData('fpedidos');
  }

  static async getGolampExecucao(): Promise<GolampExecucao[]> {
    return this.getTableData('golamp_execucao');
  }

  static async getSchemaMigrations(): Promise<SchemaMigrations[]> {
    return this.getTableData('schema_migrations');
  }

  // Métodos de análise para dashboards
  static async getVendasPorVendedor(dataInicio?: string, dataFim?: string) {
    const pedidos = await this.getFPedidos();
    const usuarios = await this.getDUsuarios();
    
    let pedidosFiltrados = pedidos;
    
    if (dataInicio || dataFim) {
      pedidosFiltrados = pedidos.filter(pedido => {
        if (!pedido.data_emissao) return true;
        const dataEmissao = new Date(pedido.data_emissao);
        const inicio = dataInicio ? new Date(dataInicio) : new Date('1900-01-01');
        const fim = dataFim ? new Date(dataFim) : new Date('2100-12-31');
        return dataEmissao >= inicio && dataEmissao <= fim;
      });
    }
    
    const vendasPorVendedor = pedidosFiltrados.reduce((acc, pedido) => {
      const vendedor = pedido.nidvendedor || 'Sem Vendedor';
      if (!acc[vendedor]) {
        acc[vendedor] = { total: 0, quantidade: 0 };
      }
      acc[vendedor].total += pedido.valor_total || 0;
      acc[vendedor].quantidade += 1;
      return acc;
    }, {} as Record<string, { total: number; quantidade: number }>);

    return Object.entries(vendasPorVendedor).map(([codigo, dados]) => {
      const usuario = usuarios.find(u => u.codigo_vendedor === codigo);
      return {
        codigo_vendedor: codigo,
        nome_vendedor: usuario?.nome_vendedor || 'Nome não encontrado',
        total_vendas: dados.total,
        quantidade_vendas: dados.quantidade
      };
    });
  }

  static async getFluxoCaixaMensal() {
    const fluxoCaixa = await this.getFFluxoCaixa();
    
    return fluxoCaixa.reduce((acc, item) => {
      const chave = `${item.ano}-${String(item.mes).padStart(2, '0')}`;
      if (!acc[chave]) {
        acc[chave] = { receitas: 0, despesas: 0 };
      }
      
      if (item.valor && item.valor > 0) {
        acc[chave].receitas += item.valor;
      } else if (item.valor && item.valor < 0) {
        acc[chave].despesas += Math.abs(item.valor);
      }
      
      return acc;
    }, {} as Record<string, { receitas: number; despesas: number }>);
  }

  static async getEstoqueBaixo(limite: number = 50) {
    const estoque = await this.getDPosicaoEstoque();
    
    return estoque.filter(item => (item.fisico || 0) < limite).map(item => ({
      codigo: item.ccodigo,
      descricao: item.cdescricao,
      quantidade_atual: item.fisico,
      preco_unitario: item.npreco_unitario
    }));
  }
}
