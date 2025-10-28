import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { BarChart3, DollarSign, Users, ShoppingCart, TrendingUp, Percent } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useVendaClienteData } from '@/hooks/useVendaClienteData';
import { useState } from 'react';

const VendaCliente = () => {
  const [filtros, setFiltros] = useState({
    ano: 2024,
    mes: 1, // Janeiro
    clienteSelecionado: undefined as string | undefined,
    fornecedorSelecionado: undefined as string | undefined,
    categoriaSelecionada: undefined as string | undefined,
    secaoSelecionada: undefined as string | undefined,
    subgrupoSelecionado: undefined as string | undefined
  });

  const { data, isLoading, error } = useVendaClienteData(filtros);

  if (isLoading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Carregando dados de venda por cliente...</p>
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

  const formatPercent = (value: number) => {
    return `${value.toFixed(2)}%`;
  };

  const handleClienteClick = (entry: any) => {
    console.log('Clique no cliente:', entry);
    const clienteNome = entry?.cliente;
    if (clienteNome) {
      setFiltros(prev => ({
        ...prev,
        clienteSelecionado: prev.clienteSelecionado === clienteNome ? undefined : clienteNome,
        fornecedorSelecionado: undefined,
        categoriaSelecionada: undefined,
        secaoSelecionada: undefined,
        subgrupoSelecionado: undefined
      }));
    }
  };

  const handleFornecedorClick = (entry: any) => {
    console.log('Clique no fornecedor:', entry);
    const fornecedorNome = entry?.fornecedor;
    if (fornecedorNome) {
      setFiltros(prev => ({
        ...prev,
        fornecedorSelecionado: prev.fornecedorSelecionado === fornecedorNome ? undefined : fornecedorNome,
        clienteSelecionado: undefined,
        categoriaSelecionada: undefined,
        secaoSelecionada: undefined,
        subgrupoSelecionado: undefined
      }));
    }
  };

  const handleCategoriaClick = (entry: any) => {
    console.log('Clique na categoria:', entry);
    const categoriaNome = entry?.categoria;
    if (categoriaNome) {
      setFiltros(prev => ({
        ...prev,
        categoriaSelecionada: prev.categoriaSelecionada === categoriaNome ? undefined : categoriaNome,
        clienteSelecionado: undefined,
        fornecedorSelecionado: undefined,
        secaoSelecionada: undefined,
        subgrupoSelecionado: undefined
      }));
    }
  };

  const handleMesClick = (entry: any) => {
    console.log('Clique no mês:', entry);
    const mesStr = entry?.mes;
    if (mesStr) {
      const [mesNum] = mesStr.split('/');
      const mes = parseInt(mesNum);
      setFiltros(prev => ({
        ...prev,
        mes: prev.mes === mes ? undefined : mes,
        clienteSelecionado: undefined,
        fornecedorSelecionado: undefined,
        categoriaSelecionada: undefined,
        secaoSelecionada: undefined,
        subgrupoSelecionado: undefined
      }));
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
          Venda Cliente
        </h2>
        <p className="text-muted-foreground mt-2">
          Análise detalhada das vendas por cliente, fornecedores e evolução mensal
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
              <SelectItem value="2025">2025</SelectItem>
              <SelectItem value="2023">2023</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Mês:</label>
          <Select value={filtros.mes?.toString()} onValueChange={(value) => 
            setFiltros(prev => ({ ...prev, mes: parseInt(value) }))
          }>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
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

        {/* Filtros Ativos */}
        {(filtros.clienteSelecionado || filtros.fornecedorSelecionado || filtros.categoriaSelecionada) && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {filtros.clienteSelecionado && (
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                Cliente: {filtros.clienteSelecionado}
              </span>
            )}
            {filtros.fornecedorSelecionado && (
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                Fornecedor: {filtros.fornecedorSelecionado}
              </span>
            )}
            {filtros.categoriaSelecionada && (
              <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded">
                Categoria: {filtros.categoriaSelecionada}
              </span>
            )}
            <button 
              onClick={() => setFiltros(prev => ({ 
                ...prev, 
                clienteSelecionado: undefined, 
                fornecedorSelecionado: undefined,
                categoriaSelecionada: undefined,
                secaoSelecionada: undefined,
                subgrupoSelecionado: undefined
              }))}
              className="text-red-600 hover:text-red-800 ml-2"
            >
              Limpar Filtros
            </button>
          </div>
        )}
      </div>

      {/* Cards de Medidas Principais */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        <Card className="border-l-4 border-l-green-500 shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Venda</CardTitle>
            <div className="p-2 bg-green-100 rounded-full">
              <DollarSign className="h-4 w-4 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{formatCurrency(data?.totalFaturamento || 0)}</div>
            <p className="text-xs text-muted-foreground">Total do período</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500 shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Qtde Clientes</CardTitle>
            <div className="p-2 bg-blue-100 rounded-full">
              <Users className="h-4 w-4 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{data?.qtdeClientes || 0}</div>
            <p className="text-xs text-muted-foreground">Clientes únicos</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500 shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ticket Médio</CardTitle>
            <div className="p-2 bg-purple-100 rounded-full">
              <BarChart3 className="h-4 w-4 text-purple-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {formatCurrency(data?.ticketMedio || 0)}
            </div>
            <p className="text-xs text-muted-foreground">Por cliente</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500 shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Meta</CardTitle>
            <div className="p-2 bg-orange-100 rounded-full">
              <TrendingUp className="h-4 w-4 text-orange-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{formatCurrency((data?.totalFaturamento || 0) * 1.2)}</div>
            <p className="text-xs text-muted-foreground">Meta simulada (+20%)</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-400 shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Qtde Produtos</CardTitle>
            <div className="p-2 bg-green-50 rounded-full">
              <ShoppingCart className="h-4 w-4 text-green-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">{formatNumber(data?.qtdeProdutos || 0)}</div>
            <p className="text-xs text-muted-foreground">Produtos vendidos</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500 shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Margem</CardTitle>
            <div className="p-2 bg-red-100 rounded-full">
              <Percent className="h-4 w-4 text-red-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{formatPercent(data?.margem || 0)}</div>
            <p className="text-xs text-muted-foreground">Margem de lucro</p>
          </CardContent>
        </Card>
      </div>

      {/* Layout Principal: Gráficos */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* 1. Venda por Cliente */}
        <Card className="shadow-lg">
          <CardHeader className="bg-gradient-to-r from-red-50 to-pink-50 rounded-t-lg">
            <CardTitle className="flex items-center gap-2">
              <div className="w-2 h-6 bg-gradient-to-b from-red-500 to-pink-500 rounded"></div>
              Venda por Cliente
            </CardTitle>
            <CardDescription>Clique no cliente para filtrar outros gráficos</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                  data={data?.vendaPorCliente || []} 
                  layout="vertical"
                  margin={{ left: 150, right: 30, top: 20, bottom: 20 }}
                >
                  <defs>
                    <linearGradient id="clienteGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="5%" stopColor="#dc2626" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#dc2626" stopOpacity={0.3}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis 
                    type="number" 
                    tickFormatter={formatCurrency}
                    domain={[0, 'dataMax']}
                    tick={{ fontSize: 12, fill: '#64748b' }}
                    axisLine={{ stroke: '#e2e8f0' }}
                  />
                  <YAxis 
                    type="category" 
                    dataKey="cliente" 
                    width={150}
                    tick={{ fontSize: 10, fill: '#64748b' }}
                    axisLine={{ stroke: '#e2e8f0' }}
                  />
                  <Tooltip 
                    formatter={(value: any) => [formatCurrency(Number(value)), 'Faturamento']}
                  />
                  <Bar 
                    dataKey="faturamento" 
                    fill="url(#clienteGradient)"
                    onClick={handleClienteClick}
                    className="cursor-pointer hover:opacity-80"
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 2. Venda por Fornecedor */}
        <Card>
          <CardHeader>
            <CardTitle>Venda por Fornecedor</CardTitle>
            <CardDescription>Fornecedores dos produtos vendidos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                  data={data?.vendaPorFornecedor || []} 
                  layout="vertical"
                  margin={{ left: 120, right: 30, top: 20, bottom: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    type="number" 
                    tickFormatter={formatCurrency}
                    domain={[0, 'dataMax']}
                  />
                  <YAxis 
                    type="category" 
                    dataKey="fornecedor" 
                    width={120}
                    tick={{ fontSize: 10 }}
                  />
                  <Tooltip 
                    formatter={(value: any) => [formatCurrency(Number(value)), 'Faturamento']}
                  />
                  <Bar 
                    dataKey="faturamento" 
                    fill="#16a34a"
                    onClick={handleFornecedorClick}
                    className="cursor-pointer hover:opacity-80"
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 3. Venda por Categoria */}
        <Card>
          <CardHeader>
            <CardTitle>Venda por Categoria</CardTitle>
            <CardDescription>Vendas por família de produtos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                  data={data?.vendaPorCategoria || []} 
                  layout="vertical"
                  margin={{ left: 100, right: 30, top: 20, bottom: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    type="number" 
                    tickFormatter={formatCurrency}
                    domain={[0, 'dataMax']}
                  />
                  <YAxis 
                    type="category" 
                    dataKey="categoria" 
                    width={100}
                    tick={{ fontSize: 10 }}
                  />
                  <Tooltip 
                    formatter={(value: any) => [formatCurrency(Number(value)), 'Faturamento']}
                  />
                  <Bar 
                    dataKey="faturamento" 
                    fill="#7c3aed"
                    onClick={handleCategoriaClick}
                    className="cursor-pointer hover:opacity-80"
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 4. Projeção Cliente ao Longo do Ano (Mês a Mês) */}
        <Card>
          <CardHeader>
            <CardTitle>Projeção Cliente ao Longo do Ano</CardTitle>
            <CardDescription>Vendas mensais de {filtros.ano}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                  data={data?.vendaMesAMes || []}
                  margin={{ left: 20, right: 30, top: 20, bottom: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="mes" 
                    tick={{ fontSize: 10 }}
                  />
                  <YAxis 
                    tickFormatter={formatCurrency}
                  />
                  <Tooltip 
                    formatter={(value: any) => [formatCurrency(Number(value)), 'Faturamento']}
                    labelFormatter={(label) => `Mês: ${label}`}
                  />
                  <Bar 
                    dataKey="faturamento" 
                    fill="#ea580c"
                    onClick={handleMesClick}
                    className="cursor-pointer hover:opacity-80"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabela de Produtos por Cliente */}
      <Card>
        <CardHeader>
          <CardTitle>Produto por Cliente</CardTitle>
          <CardDescription>Detalhamento dos produtos vendidos por cliente</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="max-h-[500px] overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Descrição</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Fornecedor</TableHead>
                  <TableHead className="text-right">Faturamento</TableHead>
                  <TableHead className="text-right">%</TableHead>
                  <TableHead className="text-right">Qtde</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.produtosPorCliente?.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell className="max-w-[300px] truncate" title={item.descricao}>
                      {item.descricao}
                    </TableCell>
                    <TableCell>{item.cliente}</TableCell>
                    <TableCell>{item.fornecedor}</TableCell>
                    <TableCell className="text-right font-medium">
                      {formatCurrency(item.faturamento)}
                    </TableCell>
                    <TableCell className="text-right">
                      <span className="font-medium text-green-600">
                        {((item.faturamento / (data?.totalFaturamento || 1)) * 100).toFixed(2)}%
                      </span>
                    </TableCell>
                    <TableCell className="text-right">{formatNumber(item.qtdeProdutos)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VendaCliente;
