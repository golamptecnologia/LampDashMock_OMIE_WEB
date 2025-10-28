
import { api } from '../core/apiClient';
import { 
  DCategorias, DClientes, DContasCorrentes, DDepartamentos, 
  DFamilias, DFiliais, DFornecedores, DMovEstoque, 
  DPosicaoEstoque, DProdutoFornecedor, DProdutos, DUsuarios 
} from '../types/apiTypes';

export class DimensionService {
  // Métodos para DCategorias
  static async getDCategorias(): Promise<DCategorias[]> {
    const response = await api.get('/dcategorias');
    return response.data;
  }

  static async createDCategoria(data: Omit<DCategorias, 'codigo'>): Promise<DCategorias> {
    const response = await api.post('/dcategorias', data);
    return response.data;
  }

  static async updateDCategoria(codigo: string, data: Partial<DCategorias>): Promise<DCategorias> {
    const response = await api.put(`/dcategorias/${codigo}`, data);
    return response.data;
  }

  static async deleteDCategoria(codigo: string): Promise<void> {
    await api.delete(`/dcategorias/${codigo}`);
  }

  // Métodos para DClientes
  static async getDClientes(): Promise<DClientes[]> {
    const response = await api.get('/dclientes');
    return response.data;
  }

  static async createDCliente(data: Omit<DClientes, 'codigo_cliente_omie'>): Promise<DClientes> {
    const response = await api.post('/dclientes', data);
    return response.data;
  }

  static async updateDCliente(codigo: string, data: Partial<DClientes>): Promise<DClientes> {
    const response = await api.put(`/dclientes/${codigo}`, data);
    return response.data;
  }

  static async deleteDCliente(codigo: string): Promise<void> {
    await api.delete(`/dclientes/${codigo}`);
  }

  // Métodos para DContasCorrentes
  static async getDContasCorrentes(): Promise<DContasCorrentes[]> {
    const response = await api.get('/dcontas-correntes');
    return response.data;
  }

  static async createDContaCorrente(data: Omit<DContasCorrentes, 'ncodcc'>): Promise<DContasCorrentes> {
    const response = await api.post('/dcontas-correntes', data);
    return response.data;
  }

  static async updateDContaCorrente(id: number, data: Partial<DContasCorrentes>): Promise<DContasCorrentes> {
    const response = await api.put(`/dcontas-correntes/${id}`, data);
    return response.data;
  }

  static async deleteDContaCorrente(id: number): Promise<void> {
    await api.delete(`/dcontas-correntes/${id}`);
  }

  // Métodos para DDepartamentos
  static async getDDepartamentos(): Promise<DDepartamentos[]> {
    const response = await api.get('/ddepartamentos');
    return response.data;
  }

  static async createDDepartamento(data: Omit<DDepartamentos, 'codigo'>): Promise<DDepartamentos> {
    const response = await api.post('/ddepartamentos', data);
    return response.data;
  }

  static async updateDDepartamento(codigo: string, data: Partial<DDepartamentos>): Promise<DDepartamentos> {
    const response = await api.put(`/ddepartamentos/${codigo}`, data);
    return response.data;
  }

  static async deleteDDepartamento(codigo: string): Promise<void> {
    await api.delete(`/ddepartamentos/${codigo}`);
  }

  // Métodos para DFamilias
  static async getDFamilias(): Promise<DFamilias[]> {
    const response = await api.get('/dfamilias');
    return response.data;
  }

  static async createDFamilia(data: Omit<DFamilias, 'codigo'>): Promise<DFamilias> {
    const response = await api.post('/dfamilias', data);
    return response.data;
  }

  static async updateDFamilia(codigo: string, data: Partial<DFamilias>): Promise<DFamilias> {
    const response = await api.put(`/dfamilias/${codigo}`, data);
    return response.data;
  }

  static async deleteDFamilia(codigo: string): Promise<void> {
    await api.delete(`/dfamilias/${codigo}`);
  }

  // Métodos para DFiliais
  static async getDFiliais(): Promise<DFiliais[]> {
    const response = await api.get('/dfiliais');
    return response.data;
  }

  static async createDFilial(data: Omit<DFiliais, 'codigo_empresa'>): Promise<DFiliais> {
    const response = await api.post('/dfiliais', data);
    return response.data;
  }

  static async updateDFilial(codigo: string, data: Partial<DFiliais>): Promise<DFiliais> {
    const response = await api.put(`/dfiliais/${codigo}`, data);
    return response.data;
  }

  static async deleteDFilial(codigo: string): Promise<void> {
    await api.delete(`/dfiliais/${codigo}`);
  }

  // Métodos para DFornecedores
  static async getDFornecedores(): Promise<DFornecedores[]> {
    const response = await api.get('/dfornecedores');
    return response.data;
  }

  static async createDFornecedor(data: Omit<DFornecedores, 'codigo_cliente_omie'>): Promise<DFornecedores> {
    const response = await api.post('/dfornecedores', data);
    return response.data;
  }

  static async updateDFornecedor(codigo: string, data: Partial<DFornecedores>): Promise<DFornecedores> {
    const response = await api.put(`/dfornecedores/${codigo}`, data);
    return response.data;
  }

  static async deleteDFornecedor(codigo: string): Promise<void> {
    await api.delete(`/dfornecedores/${codigo}`);
  }

  // Métodos para DMovEstoque
  static async getDMovEstoque(): Promise<DMovEstoque[]> {
    const response = await api.get('/dmov-estoque');
    return response.data;
  }

  static async createDMovEstoque(data: Omit<DMovEstoque, 'cod_prod'>): Promise<DMovEstoque> {
    const response = await api.post('/dmov-estoque', data);
    return response.data;
  }

  static async updateDMovEstoque(id: number, data: Partial<DMovEstoque>): Promise<DMovEstoque> {
    const response = await api.put(`/dmov-estoque/${id}`, data);
    return response.data;
  }

  static async deleteDMovEstoque(id: number): Promise<void> {
    await api.delete(`/dmov-estoque/${id}`);
  }

  // Métodos para DPosicaoEstoque
  static async getDPosicaoEstoque(): Promise<DPosicaoEstoque[]> {
    const response = await api.get('/dposicao-estoque');
    return response.data;
  }

  static async createDPosicaoEstoque(data: Omit<DPosicaoEstoque, 'ncodprod'>): Promise<DPosicaoEstoque> {
    const response = await api.post('/dposicao-estoque', data);
    return response.data;
  }

  static async updateDPosicaoEstoque(id: number, data: Partial<DPosicaoEstoque>): Promise<DPosicaoEstoque> {
    const response = await api.put(`/dposicao-estoque/${id}`, data);
    return response.data;
  }

  static async deleteDPosicaoEstoque(id: number): Promise<void> {
    await api.delete(`/dposicao-estoque/${id}`);
  }

  // Métodos para DProdutoFornecedor
  static async getDProdutoFornecedor(): Promise<DProdutoFornecedor[]> {
    const response = await api.get('/dproduto-fornecedor');
    return response.data;
  }

  static async createDProdutoFornecedor(data: DProdutoFornecedor): Promise<DProdutoFornecedor> {
    const response = await api.post('/dproduto-fornecedor', data);
    return response.data;
  }

  static async updateDProdutoFornecedor(ncodprod: string, ncodforn: string, data: Partial<DProdutoFornecedor>): Promise<DProdutoFornecedor> {
    const response = await api.put(`/dproduto-fornecedor/${ncodprod}/${ncodforn}`, data);
    return response.data;
  }

  static async deleteDProdutoFornecedor(ncodprod: string, ncodforn: string): Promise<void> {
    await api.delete(`/dproduto-fornecedor/${ncodprod}/${ncodforn}`);
  }

  // Métodos para DProdutos
  static async getDProdutos(): Promise<DProdutos[]> {
    const response = await api.get('/dprodutos');
    return response.data;
  }

  static async createDProduto(data: Omit<DProdutos, 'codigo'>): Promise<DProdutos> {
    const response = await api.post('/dprodutos', data);
    return response.data;
  }

  static async updateDProduto(codigo: string, data: Partial<DProdutos>): Promise<DProdutos> {
    const response = await api.put(`/dprodutos/${codigo}`, data);
    return response.data;
  }

  static async deleteDProduto(codigo: string): Promise<void> {
    await api.delete(`/dprodutos/${codigo}`);
  }

  // Métodos para DUsuarios
  static async getDUsuarios(): Promise<DUsuarios[]> {
    const response = await api.get('/dusuarios');
    return response.data;
  }

  static async createDUsuario(data: Omit<DUsuarios, 'codigo_vendedor'>): Promise<DUsuarios> {
    const response = await api.post('/dusuarios', data);
    return response.data;
  }

  static async updateDUsuario(codigo: string, data: Partial<DUsuarios>): Promise<DUsuarios> {
    const response = await api.put(`/dusuarios/${codigo}`, data);
    return response.data;
  }

  static async deleteDUsuario(codigo: string): Promise<void> {
    await api.delete(`/dusuarios/${codigo}`);
  }
}
