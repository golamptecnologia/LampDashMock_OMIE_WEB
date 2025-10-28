
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BarChart3, TrendingUp, Users, DollarSign, Package, ShoppingCart } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useVisaoGeralData } from '@/hooks/useVisaoGeralData';
import { useState } from 'react';

const Dashboard = () => {
  const [filtros, setFiltros] = useState({
    ano: 2024, // Mudando para 2024 onde temos dados completos
    mes: undefined as number | undefined,
    filial: undefined as string | undefined
  });

  const { data, isLoading, error } = useVisaoGeralData(filtros);

  if (isLoading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Carregando dados da visão geral...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <p className="text-red-500">Erro ao carregar dados: {error.message}</p>
          </div>
        </div>
      </div>
    );
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('pt-BR').format(value);
  };

  const pieColors = ['#dc2626', '#ea580c', '#d97706', '#65a30d', '#16a34a', '#0891b2', '#2563eb', '#7c3aed'];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard - Visão Geral</h2>
        <p className="text-muted-foreground mt-2">
          Acompanhe os principais indicadores do seu negócio em tempo real
        </p>
      </div>

      {/* Filtros */}
      <div className="flex gap-4 mb-6">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Ano:</label>
          <Select value={filtros.ano?.toString()} onValueChange={(value) => 
            setFiltros(prev => ({ ...prev, ano: parseInt(value) }))
          }>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2023">2023</SelectItem>
              <SelectItem value="2022">2022</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Mês:</label>
          <Select value={filtros.mes?.toString() || "todos"} onValueChange={(value) => 
            setFiltros(prev => ({ ...prev, mes: value === "todos" ? undefined : parseInt(value) }))
          }>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Todos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos</SelectItem>
              <SelectItem value="1">Janeiro</SelectItem>
              <SelectItem value="2">Fevereiro</SelectItem>
              <SelectItem value="3">Março</SelectItem>
              <SelectItem value="4">Abril</SelectItem>
              <SelectItem value="5">Maio</SelectItem>
              <SelectItem value="6">Junho</SelectItem>
              <SelectItem value="7">Julho</SelectItem>
              <SelectItem value="8">Agosto</SelectItem>
              <SelectItem value="9">Setembro</SelectItem>
              <SelectItem value="10">Outubro</SelectItem>
              <SelectItem value="11">Novembro</SelectItem>
              <SelectItem value="12">Dezembro</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Cards de Medidas Principais */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Faturamento</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(data?.medidas.faturamento || 0)}</div>
            <p className="text-xs text-muted-foreground">Total do período</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Qtde Produtos</CardTitle>
            <Package className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(data?.medidas.qtdeProdutos || 0)}</div>
            <p className="text-xs text-muted-foreground">Produtos vendidos</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Qtde Clientes</CardTitle>
            <Users className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(data?.medidas.qtdeClientes || 0)}</div>
            <p className="text-xs text-muted-foreground">Clientes únicos</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ticket Médio NF</CardTitle>
            <TrendingUp className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(data?.medidas.ticketMedio || 0)}</div>
            <p className="text-xs text-muted-foreground">Valor médio por cliente</p>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos Principais */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Gráfico: Mês x Faturamento */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Faturamento por Mês</CardTitle>
            <CardDescription>Evolução do faturamento ao longo do tempo</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data?.graficos.faturamentoPorMes || []}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="mes" />
                  <YAxis tickFormatter={(value) => formatCurrency(value)} />
                  <Tooltip formatter={(value) => [formatCurrency(Number(value)), 'Faturamento']} />
                  <Bar dataKey="faturamento" fill="#dc2626" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Gráfico: Venda por Família */}
        <Card>
          <CardHeader>
            <CardTitle>Venda por Família</CardTitle>
            <CardDescription>Distribuição por família de produtos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data?.graficos.vendaPorFamilia || []}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="faturamento"
                    label={({ familia, percent }) => `${familia} ${(percent * 100).toFixed(0)}%`}
                  >
                    {data?.graficos.vendaPorFamilia?.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [formatCurrency(Number(value)), 'Faturamento']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Gráfico: Vendas por UF/Cidade */}
        <Card>
          <CardHeader>
            <CardTitle>Vendas por Cidade</CardTitle>
            <CardDescription>Faturamento por localização</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data?.graficos.vendaPorCidade?.slice(0, 8) || []} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" tickFormatter={(value) => formatCurrency(value)} />
                  <YAxis type="category" dataKey="cidade" width={100} />
                  <Tooltip formatter={(value) => [formatCurrency(Number(value)), 'Faturamento']} />
                  <Bar dataKey="faturamento" fill="#2563eb" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabelas */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Tabela: Venda por Produto */}
        <Card>
          <CardHeader>
            <CardTitle>Venda por Produto</CardTitle>
            <CardDescription>Top produtos por faturamento</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px]">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Descrição</TableHead>
                    <TableHead className="text-right">Faturamento</TableHead>
                    <TableHead className="text-right">%</TableHead>
                    <TableHead className="text-right">Qtd</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data?.graficos.vendaPorProduto?.map((produto, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">
                        <div className="max-w-[200px] truncate" title={produto.descricao}>
                          {produto.descricao}
                        </div>
                      </TableCell>
                      <TableCell className="text-right text-green-600 font-medium">
                        {formatCurrency(produto.faturamento)}
                      </TableCell>
                      <TableCell className="text-right">
                        {produto.percentual.toFixed(2)}%
                      </TableCell>
                      <TableCell className="text-right">
                        {formatNumber(produto.qtdeProdutos)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Tabela: Vendas por Vendedor */}
        <Card>
          <CardHeader>
            <CardTitle>Vendas por Vendedor</CardTitle>
            <CardDescription>Performance dos vendedores</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px]">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome Vendedor</TableHead>
                    <TableHead className="text-right">Faturamento</TableHead>
                    <TableHead className="text-right">Qtde Clientes</TableHead>
                    <TableHead className="text-right">Qtde NF</TableHead>
                    <TableHead className="text-right">Qtde Produtos</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data?.graficos.vendaPorVendedor?.map((vendedor, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">
                        <div className="max-w-[150px] truncate" title={vendedor.nomeVendedor}>
                          {vendedor.nomeVendedor}
                        </div>
                      </TableCell>
                      <TableCell className="text-right text-green-600 font-medium">
                        {formatCurrency(vendedor.faturamento)}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatNumber(vendedor.qtdeClientes)}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatNumber(vendedor.qtdeNF)}
                      </TableCell>
                      <TableCell className="text-right">
                        {formatNumber(vendedor.qtdeProdutos)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
