
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Settings, Upload, FileSpreadsheet, Trash2, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface MetaGeral {
  mes: number;
  ano: number;
  valor: number;
}

interface MetaVendedor {
  mes: number;
  ano: number;
  codigo_vendedor: string;
  valor: number;
}

const Configuracoes = () => {
  const [metasGerais, setMetasGerais] = useState<MetaGeral[]>([]);
  const [metasVendedores, setMetasVendedores] = useState<MetaVendedor[]>([]);
  const [arquivoMetaGeral, setArquivoMetaGeral] = useState<File | null>(null);
  const [arquivoMetaVendedor, setArquivoMetaVendedor] = useState<File | null>(null);
  const { toast } = useToast();

  const handleImportarMetaGeral = () => {
    if (!arquivoMetaGeral) {
      toast({
        title: "Erro",
        description: "Selecione um arquivo para importar",
        variant: "destructive"
      });
      return;
    }

    // Simulação de importação - em um sistema real, seria processado no backend
    const metasSimuladas: MetaGeral[] = [
      { mes: 1, ano: 2024, valor: 400000 },
      { mes: 2, ano: 2024, valor: 380000 },
      { mes: 3, ano: 2024, valor: 420000 },
      { mes: 4, ano: 2024, valor: 450000 },
      { mes: 5, ano: 2024, valor: 440000 },
      { mes: 6, ano: 2024, valor: 500000 },
      { mes: 7, ano: 2024, valor: 520000 },
      { mes: 8, ano: 2024, valor: 480000 },
      { mes: 9, ano: 2024, valor: 460000 },
      { mes: 10, ano: 2024, valor: 490000 },
      { mes: 11, ano: 2024, valor: 600000 },
      { mes: 12, ano: 2024, valor: 650000 }
    ];

    setMetasGerais(metasSimuladas);
    toast({
      title: "Sucesso",
      description: `${metasSimuladas.length} metas gerais importadas com sucesso!`
    });
  };

  const handleImportarMetaVendedor = () => {
    if (!arquivoMetaVendedor) {
      toast({
        title: "Erro",
        description: "Selecione um arquivo para importar",
        variant: "destructive"
      });
      return;
    }

    // Simulação de importação de metas por vendedor
    const metasVendedorSimuladas: MetaVendedor[] = [
      { mes: 1, ano: 2024, codigo_vendedor: '1', valor: 80000 },
      { mes: 1, ano: 2024, codigo_vendedor: '2', valor: 75000 },
      { mes: 1, ano: 2024, codigo_vendedor: '3', valor: 70000 },
      { mes: 2, ano: 2024, codigo_vendedor: '1', valor: 85000 },
      { mes: 2, ano: 2024, codigo_vendedor: '2', valor: 80000 },
      { mes: 2, ano: 2024, codigo_vendedor: '3', valor: 75000 },
    ];

    setMetasVendedores(metasVendedorSimuladas);
    toast({
      title: "Sucesso",
      description: `${metasVendedorSimuladas.length} metas de vendedores importadas com sucesso!`
    });
  };

  const limparMetasGerais = () => {
    setMetasGerais([]);
    setArquivoMetaGeral(null);
    toast({
      title: "Metas gerais removidas",
      description: "Todas as metas gerais foram removidas do sistema"
    });
  };

  const limparMetasVendedores = () => {
    setMetasVendedores([]);
    setArquivoMetaVendedor(null);
    toast({
      title: "Metas de vendedores removidas",
      description: "Todas as metas de vendedores foram removidas do sistema"
    });
  };

  const getNomeMes = (mes: number): string => {
    const meses = [
      'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    return meses[mes - 1] || '';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Configurações</h2>
        <p className="text-muted-foreground mt-2">
          Configurações gerais do sistema e importação de dados
        </p>
      </div>

      <Tabs defaultValue="metas" className="space-y-6">
        <TabsList>
          <TabsTrigger value="metas">Metas</TabsTrigger>
          <TabsTrigger value="geral">Geral</TabsTrigger>
        </TabsList>

        <TabsContent value="metas" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Importação de Metas Gerais */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileSpreadsheet className="h-5 w-5" />
                  Metas Gerais
                </CardTitle>
                <CardDescription>
                  Importar planilha com metas mensais gerais (MES, VALOR, ANO)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="arquivo-meta-geral">Arquivo da Planilha</Label>
                  <Input
                    id="arquivo-meta-geral"
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    onChange={(e) => setArquivoMetaGeral(e.target.files?.[0] || null)}
                  />
                </div>
                
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    A planilha deve conter as colunas: MES, VALOR, ANO
                  </AlertDescription>
                </Alert>

                <div className="flex gap-2">
                  <Button onClick={handleImportarMetaGeral} className="flex-1">
                    <Upload className="w-4 h-4 mr-2" />
                    Importar
                  </Button>
                  {metasGerais.length > 0 && (
                    <Button variant="destructive" onClick={limparMetasGerais}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>

                {metasGerais.length > 0 && (
                  <div className="text-sm text-green-600">
                    ✓ {metasGerais.length} metas importadas
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Importação de Metas por Vendedor */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileSpreadsheet className="h-5 w-5" />
                  Metas por Vendedor
                </CardTitle>
                <CardDescription>
                  Importar planilha com metas por vendedor (MES, CODIGO_VENDEDOR, VALOR, ANO)
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="arquivo-meta-vendedor">Arquivo da Planilha</Label>
                  <Input
                    id="arquivo-meta-vendedor"
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    onChange={(e) => setArquivoMetaVendedor(e.target.files?.[0] || null)}
                  />
                </div>
                
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    A planilha deve conter as colunas: MES, CODIGO_VENDEDOR, VALOR, ANO
                  </AlertDescription>
                </Alert>

                <div className="flex gap-2">
                  <Button onClick={handleImportarMetaVendedor} className="flex-1">
                    <Upload className="w-4 h-4 mr-2" />
                    Importar
                  </Button>
                  {metasVendedores.length > 0 && (
                    <Button variant="destructive" onClick={limparMetasVendedores}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>

                {metasVendedores.length > 0 && (
                  <div className="text-sm text-green-600">
                    ✓ {metasVendedores.length} metas de vendedores importadas
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Tabelas de Metas Importadas */}
          {metasGerais.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Metas Gerais Importadas</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Mês</TableHead>
                      <TableHead>Ano</TableHead>
                      <TableHead className="text-right">Valor da Meta</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {metasGerais.map((meta, index) => (
                      <TableRow key={index}>
                        <TableCell>{getNomeMes(meta.mes)}</TableCell>
                        <TableCell>{meta.ano}</TableCell>
                        <TableCell className="text-right">
                          R$ {meta.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}

          {metasVendedores.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Metas por Vendedor Importadas</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Mês</TableHead>
                      <TableHead>Ano</TableHead>
                      <TableHead>Código Vendedor</TableHead>
                      <TableHead className="text-right">Valor da Meta</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {metasVendedores.slice(0, 10).map((meta, index) => (
                      <TableRow key={index}>
                        <TableCell>{getNomeMes(meta.mes)}</TableCell>
                        <TableCell>{meta.ano}</TableCell>
                        <TableCell>{meta.codigo_vendedor}</TableCell>
                        <TableCell className="text-right">
                          R$ {meta.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {metasVendedores.length > 10 && (
                  <div className="text-sm text-muted-foreground mt-2">
                    Mostrando 10 de {metasVendedores.length} registros
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="geral">
          <Card>
            <CardHeader>
              <CardTitle>Configurações Gerais</CardTitle>
              <CardDescription>
                Outras configurações do sistema
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <Settings className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium">Configurações Gerais</p>
                  <p className="text-sm">Funcionalidades serão implementadas conforme necessidade</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Configuracoes;
