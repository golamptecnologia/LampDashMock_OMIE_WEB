
// Interfaces para as tabelas (EXPORTADAS)
export interface DCategorias {
  codigo: string;
  conta_despesa?: string;
  descricao?: string;
  tipo?: 'Receita' | 'Despesa';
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
