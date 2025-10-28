
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Plus, Users, Shield, Settings } from 'lucide-react';
import { GerenciadorUsuarios } from '@/components/usuarios/GerenciadorUsuarios';
import { GerenciadorPermissoes } from '@/components/usuarios/GerenciadorPermissoes';
import { CriarUsuarioDialog } from '@/components/usuarios/CriarUsuarioDialog';

const Usuarios = () => {
  const [dialogAberto, setDialogAberto] = useState(false);
  const [usuarioSelecionado, setUsuarioSelecionado] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Gestão de Usuários</h1>
          <p className="text-muted-foreground">
            Gerencie usuários e suas permissões de acesso ao sistema
          </p>
        </div>
        <Button onClick={() => setDialogAberto(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Novo Usuário
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Usuários</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">3 ativos hoje</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Administradores</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Acesso total</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Permissões Ativas</CardTitle>
            <Settings className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45</div>
            <p className="text-xs text-muted-foreground">Em 8 módulos</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="usuarios" className="space-y-4">
        <TabsList>
          <TabsTrigger value="usuarios">Usuários</TabsTrigger>
          <TabsTrigger value="permissoes">Permissões</TabsTrigger>
        </TabsList>
        
        <TabsContent value="usuarios" className="space-y-4">
          <GerenciadorUsuarios 
            onSelecionarUsuario={setUsuarioSelecionado}
            usuarioSelecionado={usuarioSelecionado}
          />
        </TabsContent>
        
        <TabsContent value="permissoes" className="space-y-4">
          <GerenciadorPermissoes usuarioSelecionado={usuarioSelecionado} />
        </TabsContent>
      </Tabs>

      <CriarUsuarioDialog 
        aberto={dialogAberto}
        onAbertoChange={setDialogAberto}
      />
    </div>
  );
};

export default Usuarios;
