
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Package, TrendingUp, AlertTriangle, DollarSign } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useEstoqueData } from '@/hooks/useEstoqueData';

const COLORS = [
  '#e11d48', // red-600
  '#dc2626', // red-600
  '#b91c1c', // red-700
  '#991b1b', // red-800
  '#7f1d1d', // red-900
  '#ef4444', // red-500
  '#f87171', // red-400
  '#fca5a5', // red-300
  '#fecaca', // red-200
  '#fee2e2'  // red-100
];

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2
  }).format(value);
};

const formatNumber = (value: number) => {
  return new Intl.NumberFormat('pt-BR').format(value);
};

const Estoque = () => {
  const { metrics, estoquePorFamilia, produtosSemEstoque, estoqueDetalhado, isLoading, hasError } = useEstoqueData();

  if (isLoading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Estoque
          </h2>
          <p className="text-muted-foreground mt-2">
            Carregando dados de estoque...
          </p>
        </div>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <p>Carregando dados...</p>
          </div>
        </div>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Estoque
          </h2>
          <p className="text-muted-foreground mt-2">
            Erro ao carregar dados de estoque
          </p>
        </div>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <AlertTriangle className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <p className="text-red-600">Erro ao carregar dados da API</p>
            <p className="text-sm text-muted-foreground mt-2">Verifique o console para mais detalhes</p>
          </div>
        </div>
      </div>
    );
  }

  // Debug: mostrar quando não há dados
  const hasData = metrics.numProdutos > 0;
  
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
          Estoque
        </h2>
        <p className="text-muted-foreground mt-2">
          Controle e análise de estoque
        </p>
        {!hasData && (
          <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mr-2" />
              <p className="text-yellow-800">
                Nenhum dado de estoque encontrado. Verifique se a API está retornando dados válidos.
              </p>
            </div>
            <p className="text-sm text-yellow-700 mt-2">
              Abra o console do navegador (F12) para ver logs detalhados de debug.
            </p>
          </div>
        )}
      </div>

      {/* Cards de Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-lg border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">QTD ESTOQUE</CardTitle>
            <Package className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {formatNumber(metrics.qtdEstoque)}
            </div>
            <p className="text-xs text-muted-foreground">
              Quantidade total em estoque
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">NUM ESTOQUE PRODUTOS</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {formatNumber(metrics.numProdutos)}
            </div>
            <p className="text-xs text-muted-foreground">
              Produtos diferentes
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">VALOR EM ESTOQUE</CardTitle>
            <DollarSign className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {formatCurrency(metrics.valorEstoque)}
            </div>
            <p className="text-xs text-muted-foreground">
              Valor total do estoque
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-red-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">PRODUTOS SEM ESTOQUE</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {formatNumber(metrics.produtosEstoqueZero)}
            </div>
            <p className="text-xs text-muted-foreground">
              Produtos zerados
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de Pizza - Estoque por Família */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="p-2 bg-green-100 rounded-full">
                <Package className="h-5 w-5 text-green-600" />
              </div>
              Estoque por Família (Valor)
            </CardTitle>
            <CardDescription>
              Distribuição do valor do estoque por família de produtos
            </CardDescription>
          </CardHeader>
          <CardContent>
            {estoquePorFamilia.length > 0 ? (
              <ChartContainer
                config={{
                  valor: {
                    label: "Valor",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={estoquePorFamilia}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ familia, percentage }) => `${familia}: ${percentage.toFixed(1)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="valor"
                    >
                      {estoquePorFamilia.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <ChartTooltip 
                      content={<ChartTooltipContent />}
                      formatter={(value: number) => [formatCurrency(value), 'Valor']}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                Nenhum dado disponível para o gráfico
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tabela de Produtos sem Estoque */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-600">
              <div className="p-2 bg-red-100 rounded-full">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              Produtos sem Estoque
            </CardTitle>
            <CardDescription>
              Produtos com estoque zerado que precisam de atenção
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="max-h-[300px] overflow-y-auto">
              {produtosSemEstoque.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Código</TableHead>
                      <TableHead>Descrição</TableHead>
                      <TableHead>Grupo</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {produtosSemEstoque.map((produto, idx) => (
                      <TableRow key={idx} className="hover:bg-red-50">
                        <TableCell className="font-mono text-sm">{produto.codigo}</TableCell>
                        <TableCell className="max-w-[200px] truncate">{produto.descricao}</TableCell>
                        <TableCell>{produto.grupo}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  Nenhum produto sem estoque encontrado
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabela Detalhada de Estoque */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <div className="p-2 bg-blue-100 rounded-full">
              <Package className="h-5 w-5 text-blue-600" />
            </div>
            Estoque por Produto
          </CardTitle>
          <CardDescription>
            Análise detalhada do estoque com valores de compra, venda e lucro
          </CardDescription>
        </CardHeader>
        <CardContent>
          {estoqueDetalhado.length > 0 ? (
            <>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Descrição</TableHead>
                      <TableHead>Grupo</TableHead>
                      <TableHead>SubGrupo</TableHead>
                      <TableHead className="text-right">Estoque Atual</TableHead>
                      <TableHead className="text-right">Estoque Compra</TableHead>
                      <TableHead className="text-right">Estoque Venda</TableHead>
                      <TableHead className="text-right">Lucro Estoque</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {estoqueDetalhado.map((item, idx) => (
                      <TableRow key={idx} className="hover:bg-muted/50">
                        <TableCell className="max-w-[250px] truncate font-medium">
                          {item.descricao}
                        </TableCell>
                        <TableCell>{item.grupo}</TableCell>
                        <TableCell>{item.subgrupo}</TableCell>
                        <TableCell className="text-right font-mono">
                          {formatNumber(item.estoqueAtual)}
                        </TableCell>
                        <TableCell className="text-right font-mono">
                          {formatCurrency(item.estoqueCompra)}
                        </TableCell>
                        <TableCell className="text-right font-mono">
                          {formatCurrency(item.estoqueVenda)}
                        </TableCell>
                        <TableCell className={`text-right font-mono ${
                          item.lucroEstoque > 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {formatCurrency(item.lucroEstoque)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              
              {/* Totais */}
              <div className="mt-4 pt-4 border-t">
                <div className="flex justify-end">
                  <div className="grid grid-cols-4 gap-8 text-sm">
                    <div className="text-right">
                      <div className="font-medium">Total Qtd:</div>
                      <div className="font-mono">
                        {formatNumber(estoqueDetalhado.reduce((sum, item) => sum + item.estoqueAtual, 0))}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">Total Compra:</div>
                      <div className="font-mono">
                        {formatCurrency(estoqueDetalhado.reduce((sum, item) => sum + item.estoqueCompra, 0))}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">Total Venda:</div>
                      <div className="font-mono">
                        {formatCurrency(estoqueDetalhado.reduce((sum, item) => sum + item.estoqueVenda, 0))}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">Total Lucro:</div>
                      <div className="font-mono text-green-600">
                        {formatCurrency(estoqueDetalhado.reduce((sum, item) => sum + item.lucroEstoque, 0))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center text-muted-foreground py-8">
              Nenhum produto com estoque encontrado
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Estoque;
