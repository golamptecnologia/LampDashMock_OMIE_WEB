
import { useState, useEffect } from 'react';

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  tipo: 'admin' | 'gerente' | 'colaborador' | 'vendedor';
  ativo: boolean;
  permissoes: string[];
  criadoEm: string;
  ultimoAcesso?: string;
}

// Mock de dados para demonstração
const usuariosMock: Usuario[] = [
  {
    id: '1',
    nome: 'João Silva',
    email: 'joao@empresa.com',
    tipo: 'admin',
    ativo: true,
    permissoes: ['comercial', 'logistica', 'financeiro', 'usuarios', 'configuracoes'],
    criadoEm: '2024-01-15',
    ultimoAcesso: '2024-07-09'
  },
  {
    id: '2',
    nome: 'Maria Santos',
    email: 'maria@empresa.com',
    tipo: 'gerente',
    ativo: true,
    permissoes: ['comercial', 'logistica', 'financeiro'],
    criadoEm: '2024-02-01',
    ultimoAcesso: '2024-07-08'
  },
  {
    id: '3',
    nome: 'Pedro Costa',
    email: 'pedro@empresa.com',
    tipo: 'vendedor',
    ativo: true,
    permissoes: ['comercial'],
    criadoEm: '2024-03-10',
    ultimoAcesso: '2024-07-09'
  },
  {
    id: '4',
    nome: 'Ana Oliveira',
    email: 'ana@empresa.com',
    tipo: 'colaborador',
    ativo: false,
    permissoes: ['logistica'],
    criadoEm: '2024-01-20',
    ultimoAcesso: '2024-06-15'
  }
];

export const useUsuarios = () => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simular carregamento dos dados
    setTimeout(() => {
      setUsuarios(usuariosMock);
      setLoading(false);
    }, 1000);
  }, []);

  const criarUsuario = async (dadosUsuario: Omit<Usuario, 'id' | 'criadoEm'>) => {
    const novoUsuario: Usuario = {
      ...dadosUsuario,
      id: Math.random().toString(36).substr(2, 9),
      criadoEm: new Date().toISOString().split('T')[0]
    };
    
    setUsuarios(prev => [...prev, novoUsuario]);
    return novoUsuario;
  };

  const atualizarUsuario = async (id: string, dadosUsuario: Partial<Usuario>) => {
    setUsuarios(prev => 
      prev.map(usuario => 
        usuario.id === id ? { ...usuario, ...dadosUsuario } : usuario
      )
    );
  };

  const excluirUsuario = async (id: string) => {
    setUsuarios(prev => prev.filter(usuario => usuario.id !== id));
  };

  const atualizarPermissoes = async (id: string, permissoes: string[]) => {
    setUsuarios(prev => 
      prev.map(usuario => 
        usuario.id === id ? { ...usuario, permissoes } : usuario
      )
    );
  };

  return {
    usuarios,
    loading,
    criarUsuario,
    atualizarUsuario,
    excluirUsuario,
    atualizarPermissoes
  };
};
