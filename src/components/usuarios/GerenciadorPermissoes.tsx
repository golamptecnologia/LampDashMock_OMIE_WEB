import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { BarChart3, Package, DollarSign, Users, Settings, Save } from 'lucide-react';
import { useUsuarios } from '@/hooks/useUsuarios';
import { toast } from '@/hooks/use-toast';

interface GerenciadorPermissoesProps {
  usuarioSelecionado: string | null;
}

const modulosDisponiveis = [
  { id: 'comercial', nome: 'Comercial', icon: BarChart3, cor: 'bg-blue-100 text-blue-800' },
  { id: 'logistica', nome: 'Logística', icon: Package, cor: 'bg-green-100 text-green-800' },
  { id: 'financeiro', nome: 'Financeiro', icon: DollarSign, cor: 'bg-yellow-100 text-yellow-800' },
  { id: 'usuarios', nome: 'Usuários', icon: Users, cor: 'bg-purple-100 text-purple-800' },
  { id: 'configuracoes', nome: 'Configurações', icon: Settings, cor: 'bg-gray-100 text-gray-800' },
];

const paginasPorModulo = {
  comercial: [
    'Venda Dia Vendedor',
    'Venda Fornecedor', 
    'Venda Cliente',
    'Mapa de Vendas',
    'Real x Meta',
    'Venda Por Período'
  ],
  logistica: [
    'Estoque',
    'Sugestão de Compras',
    'Curva ABC'
  ],
  financeiro: [
    'Contas a Pagar',
    'Contas a Receber',
    'Fluxo de Caixa',
    'DRE'
  ],
  usuarios: [
    'Gestão de Usuários'
  ],
  configuracoes: [
    'Configurações Gerais'
  ]
};

export const GerenciadorPermissoes = ({ usuarioSelecionado }: GerenciadorPermissoesProps) => {
  const { usuarios, atualizarPermissoes } = useUsuarios();
  const [permissoesTemp, setPermissoesTemp] = useState<string[]>([]);
  const [alteracoesPendentes, setAlteracoesPendentes] = useState(false);

  const usuario = usuarios.find(u => u.id === usuarioSelecionado);

  useEffect(() => {
    if (usuario) {
      setPermissoesTemp(usuario.permissoes);
      setAlteracoesPendentes(false);
    }
  }, [usuario]);

  const onDragEnd = (result: any) => {
    if (!result.destination) return;

    const sourceDroppableId = result.source.droppableId;
    const destinationDroppableId = result.destination.droppableId;
    const draggedItemId = result.draggableId;

    if (sourceDroppableId === 'disponiveis' && destinationDroppableId === 'permissoes') {
      // Adicionar permissão
      if (!permissoesTemp.includes(draggedItemId)) {
        setPermissoesTemp([...permissoesTemp, draggedItemId]);
        setAlteracoesPendentes(true);
      }
    } else if (sourceDroppableId === 'permissoes' && destinationDroppableId === 'disponiveis') {
      // Remover permissão
      setPermissoesTemp(permissoesTemp.filter(p => p !== draggedItemId));
      setAlteracoesPendentes(true);
    }
  };

  const salvarPermissoes = async () => {
    if (!usuario) return;
    
    try {
      await atualizarPermissoes(usuario.id, permissoesTemp);
      setAlteracoesPendentes(false);
      toast({
        title: "Permissões atualizadas",
        description: "As permissões do usuário foram salvas com sucesso.",
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível salvar as permissões.",
        variant: "destructive",
      });
    }
  };

  if (!usuario) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Selecione um usuário para gerenciar suas permissões</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Permissões de {usuario.nome}</h3>
          <p className="text-sm text-muted-foreground">
            Arraste e solte módulos para gerenciar permissões
          </p>
        </div>
        {alteracoesPendentes && (
          <Button onClick={salvarPermissoes} className="gap-2">
            <Save className="h-4 w-4" />
            Salvar Alterações
          </Button>
        )}
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Módulos Disponíveis</CardTitle>
            </CardHeader>
            <CardContent>
              <Droppable droppableId="disponiveis">
                {(provided) => (
                  <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-2 min-h-[200px]">
                    {modulosDisponiveis
                      .filter(modulo => !permissoesTemp.includes(modulo.id))
                      .map((modulo, index) => (
                        <Draggable key={modulo.id} draggableId={modulo.id} index={index}>
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className="p-3 border rounded-lg cursor-move hover:bg-muted/50 transition-colors"
                            >
                              <div className="flex items-center space-x-3">
                                <modulo.icon className="h-5 w-5" />
                                <div className="flex-1">
                                  <h4 className="font-medium">{modulo.nome}</h4>
                                  <p className="text-xs text-muted-foreground">
                                    {paginasPorModulo[modulo.id as keyof typeof paginasPorModulo].length} páginas
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Permissões Ativas</CardTitle>
            </CardHeader>
            <CardContent>
              <Droppable droppableId="permissoes">
                {(provided) => (
                  <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-2 min-h-[200px]">
                    {modulosDisponiveis
                      .filter(modulo => permissoesTemp.includes(modulo.id))
                      .map((modulo, index) => (
                        <Draggable key={modulo.id} draggableId={modulo.id} index={index}>
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className="p-3 border rounded-lg cursor-move hover:bg-muted/50 transition-colors bg-primary/5"
                            >
                              <div className="flex items-center space-x-3">
                                <modulo.icon className="h-5 w-5" />
                                <div className="flex-1">
                                  <h4 className="font-medium">{modulo.nome}</h4>
                                  <div className="flex flex-wrap gap-1 mt-1">
                                    {paginasPorModulo[modulo.id as keyof typeof paginasPorModulo].map(pagina => (
                                      <Badge key={pagina} variant="secondary" className="text-xs">
                                        {pagina}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </CardContent>
          </Card>
        </div>
      </DragDropContext>
    </div>
  );
};
