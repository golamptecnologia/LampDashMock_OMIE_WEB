
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Edit, Trash2, MoreHorizontal, Search, UserCheck, UserX } from 'lucide-react';
import { useUsuarios, Usuario } from '@/hooks/useUsuarios';
import { EditarUsuarioDialog } from './EditarUsuarioDialog';
import { ExcluirUsuarioDialog } from './ExcluirUsuarioDialog';

interface GerenciadorUsuariosProps {
  onSelecionarUsuario: (usuarioId: string | null) => void;
  usuarioSelecionado: string | null;
}

export const GerenciadorUsuarios = ({ onSelecionarUsuario, usuarioSelecionado }: GerenciadorUsuariosProps) => {
  const [filtro, setFiltro] = useState('');
  const [editarDialogAberto, setEditarDialogAberto] = useState(false);
  const [excluirDialogAberto, setExcluirDialogAberto] = useState(false);
  const [usuarioParaEditar, setUsuarioParaEditar] = useState<Usuario | null>(null);
  const [usuarioParaExcluir, setUsuarioParaExcluir] = useState<Usuario | null>(null);
  const { usuarios, loading, atualizarUsuario } = useUsuarios();

  const usuariosFiltrados = usuarios.filter(usuario => 
    usuario.nome.toLowerCase().includes(filtro.toLowerCase()) ||
    usuario.email.toLowerCase().includes(filtro.toLowerCase())
  );

  const getTipoColor = (tipo: string) => {
    switch (tipo) {
      case 'admin': return 'bg-red-100 text-red-800';
      case 'gerente': return 'bg-blue-100 text-blue-800';
      case 'colaborador': return 'bg-green-100 text-green-800';
      case 'vendedor': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleEditarUsuario = (usuario: Usuario) => {
    setUsuarioParaEditar(usuario);
    setEditarDialogAberto(true);
  };

  const handleExcluirUsuario = (usuario: Usuario) => {
    setUsuarioParaExcluir(usuario);
    setExcluirDialogAberto(true);
  };

  const handleToggleAtivo = async (usuario: Usuario) => {
    try {
      await atualizarUsuario(usuario.id, { ativo: !usuario.ativo });
    } catch (error) {
      console.error('Erro ao atualizar status do usuário:', error);
    }
  };

  if (loading) {
    return <div>Carregando usuários...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <div className="relative flex-1">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar usuários..."
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            className="pl-8"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {usuariosFiltrados.map((usuario) => (
          <Card 
            key={usuario.id}
            className={`cursor-pointer transition-all hover:shadow-md ${
              usuarioSelecionado === usuario.id ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => onSelecionarUsuario(
              usuarioSelecionado === usuario.id ? null : usuario.id
            )}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="flex items-center space-x-3">
                <Avatar>
                  <AvatarFallback>
                    {usuario.nome.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-sm">{usuario.nome}</CardTitle>
                  <p className="text-xs text-muted-foreground">{usuario.email}</p>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                  <Button variant="ghost" className="h-8 w-8 p-0">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => handleEditarUsuario(usuario)}>
                    <Edit className="h-4 w-4 mr-2" />
                    Editar
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleToggleAtivo(usuario)}>
                    {usuario.ativo ? (
                      <>
                        <UserX className="h-4 w-4 mr-2" />
                        Desativar
                      </>
                    ) : (
                      <>
                        <UserCheck className="h-4 w-4 mr-2" />
                        Ativar
                      </>
                    )}
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    className="text-destructive"
                    onClick={() => handleExcluirUsuario(usuario)}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Excluir
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <Badge className={getTipoColor(usuario.tipo)}>
                  {usuario.tipo}
                </Badge>
                <div className="flex items-center space-x-1">
                  <div className={`h-2 w-2 rounded-full ${
                    usuario.ativo ? 'bg-green-500' : 'bg-gray-400'
                  }`} />
                  <span className="text-xs text-muted-foreground">
                    {usuario.ativo ? 'Ativo' : 'Inativo'}
                  </span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {usuario.permissoes.length} permissões ativas
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <EditarUsuarioDialog 
        aberto={editarDialogAberto}
        onAbertoChange={setEditarDialogAberto}
        usuario={usuarioParaEditar}
      />

      <ExcluirUsuarioDialog 
        aberto={excluirDialogAberto}
        onAbertoChange={setExcluirDialogAberto}
        usuario={usuarioParaExcluir}
      />
    </div>
  );
};
