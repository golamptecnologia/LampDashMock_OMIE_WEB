import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { BarChart3, PieChart, TrendingUp, Package } from 'lucide-react';
import { useCurvaABCData } from '@/hooks/useCurvaABCData';
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

const CurvaABC = () => {
  const { curvaABCData, metricsABC, isLoading } = useCurvaABCData();

  if (isLoading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            Curva ABC
          </h2>
          <p className="text-muted-foreground mt-2">Carregando análise ABC...</p>
        </div>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
        </div>
      </div>
    );
  }

  const pieData = [
    { name: 'Produto A', value: metricsABC.produtoA.faturamento, count: metricsABC.produtoA.count, color: '#22c55e' },
    { name: 'Produto B', value: metricsABC.produtoB.faturamento, count: metricsABC.produtoB.count, color: '#f59e0b' },
    { name: 'Produto C', value: metricsABC.produtoC.faturamento, count: metricsABC.produtoC.count, color: '#ef4444' }
  ];

  const barData = [
    { name: 'A', faturamento: metricsABC.produtoA.faturamento, produtos: metricsABC.produtoA.count },
    { name: 'B', faturamento: metricsABC.produtoB.faturamento, produtos: metricsABC.produtoB.count },
    { name: 'C', faturamento: metricsABC.produtoC.faturamento, produtos: metricsABC.produtoC.count }
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const getBadgeVariant = (classificacao: string) => {
    switch (classificacao) {
      case 'Produto A': return 'default';
      case 'Produto B': return 'secondary';
      case 'Produto C': return 'destructive';
      default: return 'outline';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
          Curva ABC
        </h2>
        <p className="text-muted-foreground mt-2">
          Análise ABC de produtos por faturamento
        </p>
      </div>

      {/* Cards de Métricas */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Produto A</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {metricsABC.produtoA.count}
            </div>
            <p className="text-xs text-muted-foreground">
              {formatCurrency(metricsABC.produtoA.faturamento)} ({metricsABC.produtoA.percentual.toFixed(1)}%)
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Produto B</CardTitle>
            <BarChart3 className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {metricsABC.produtoB.count}
            </div>
            <p className="text-xs text-muted-foreground">
              {formatCurrency(metricsABC.produtoB.faturamento)} ({metricsABC.produtoB.percentual.toFixed(1)}%)
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Produto C</CardTitle>
            <Package className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {metricsABC.produtoC.count}
            </div>
            <p className="text-xs text-muted-foreground">
              {formatCurrency(metricsABC.produtoC.faturamento)} ({metricsABC.produtoC.percentual.toFixed(1)}%)
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total</CardTitle>
            <PieChart className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {metricsABC.total.count}
            </div>
            <p className="text-xs text-muted-foreground">
              {formatCurrency(metricsABC.total.faturamento)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Distribuição ABC - Faturamento</CardTitle>
            <CardDescription>
              Participação de cada categoria no faturamento total
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number, name: string, props: any) => [
                      formatCurrency(value), 
                      `${name} (${props.payload.count} produtos)`
                    ]}
                  />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Faturamento por Categoria ABC</CardTitle>
            <CardDescription>
              Comparativo de faturamento entre as categorias
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis tickFormatter={(value) => `R$ ${(value / 1000).toFixed(0)}k`} />
                  <Tooltip 
                    formatter={(value: number, name: string) => [
                      formatCurrency(value), 
                      name === 'faturamento' ? 'Faturamento' : 'Produtos'
                    ]}
                  />
                  <Bar dataKey="faturamento" fill="#f97316" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabela Detalhada */}
      <Card>
        <CardHeader>
          <CardTitle>Análise Detalhada da Curva ABC</CardTitle>
          <CardDescription>
            Lista completa de produtos com classificação ABC e percentual acumulado
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="max-h-[600px] overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Produto</TableHead>
                  <TableHead className="text-right">Faturamento</TableHead>
                  <TableHead className="text-right">% Individual</TableHead>
                  <TableHead className="text-right">% Acumulado</TableHead>
                  <TableHead className="text-center">Classificação ABC</TableHead>
                  <TableHead className="text-right">Qtde Vendida</TableHead>
                  <TableHead className="text-right">Clientes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {curvaABCData.slice(0, 50).map((produto, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium max-w-xs">
                      <div className="truncate" title={produto.descricao}>
                        {produto.descricao}
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      {formatCurrency(produto.faturamento)}
                    </TableCell>
                    <TableCell className="text-right">
                      {produto.percentual.toFixed(2)}%
                    </TableCell>
                    <TableCell className="text-right">
                      {produto.percentualAcumulado.toFixed(2)}%
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant={getBadgeVariant(produto.classificacaoABC)}>
                        {produto.classificacaoABC}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {produto.qtdeProdutos}
                    </TableCell>
                    <TableCell className="text-right">
                      {produto.qtdeClientes}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          {curvaABCData.length > 50 && (
            <p className="text-sm text-muted-foreground mt-4 text-center">
              Mostrando os primeiros 50 produtos de {curvaABCData.length} total
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default CurvaABC;
