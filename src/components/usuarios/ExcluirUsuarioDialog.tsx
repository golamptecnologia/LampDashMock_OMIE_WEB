
import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useUsuarios, Usuario } from '@/hooks/useUsuarios';
import { toast } from '@/hooks/use-toast';

interface ExcluirUsuarioDialogProps {
  aberto: boolean;
  onAbertoChange: (aberto: boolean) => void;
  usuario: Usuario | null;
}

export const ExcluirUsuarioDialog = ({ aberto, onAbertoChange, usuario }: ExcluirUsuarioDialogProps) => {
  const [loading, setLoading] = useState(false);
  const { excluirUsuario } = useUsuarios();

  const handleExcluir = async () => {
    if (!usuario) return;
    
    setLoading(true);

    try {
      await excluirUsuario(usuario.id);
      
      toast({
        title: "Usuário excluído",
        description: "O usuário foi removido do sistema com sucesso.",
      });
      
      onAbertoChange(false);
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível excluir o usuário.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AlertDialog open={aberto} onOpenChange={onAbertoChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir Usuário</AlertDialogTitle>
          <AlertDialogDescription>
            Tem certeza que deseja excluir o usuário <strong>{usuario?.nome}</strong>?
            Esta ação não pode ser desfeita e todas as permissões do usuário serão perdidas.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={loading}>Cancelar</AlertDialogCancel>
          <AlertDialogAction 
            onClick={handleExcluir}
            disabled={loading}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {loading ? 'Excluindo...' : 'Excluir'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
