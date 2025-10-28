import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { BarChart3, DollarSign, Users, ShoppingCart, TrendingUp, Percent } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useVendaFornecedorData } from '@/hooks/useVendaFornecedorData';
import { useState } from 'react';

const VendaFornecedor = () => {
  const [filtros, setFiltros] = useState({
    ano: 2024,
    mes: 1, // Janeiro
    fornecedorSelecionado: undefined as string | undefined,
    categoriaSelecionada: undefined as string | undefined,
    secaoSelecionada: undefined as string | undefined,
    subgrupoSelecionado: undefined as string | undefined
  });

  const { data, isLoading, error } = useVendaFornecedorData(filtros);

  if (isLoading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Carregando dados de venda por fornecedor...</p>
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

  const handleFornecedorClick = (entry: any) => {
    console.log('Clique no fornecedor:', entry);
    const fornecedorNome = entry?.fornecedor;
    if (fornecedorNome) {
      setFiltros(prev => ({
        ...prev,
        fornecedorSelecionado: prev.fornecedorSelecionado === fornecedorNome ? undefined : fornecedorNome,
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
        fornecedorSelecionado: undefined,
        secaoSelecionada: undefined,
        subgrupoSelecionado: undefined
      }));
    }
  };

  const handleSecaoClick = (entry: any) => {
    console.log('Clique na seção:', entry);
    const secaoNome = entry?.secao;
    if (secaoNome) {
      setFiltros(prev => ({
        ...prev,
        secaoSelecionada: prev.secaoSelecionada === secaoNome ? undefined : secaoNome,
        fornecedorSelecionado: undefined,
        categoriaSelecionada: undefined,
        subgrupoSelecionado: undefined
      }));
    }
  };

  const handleSubgrupoClick = (entry: any) => {
    console.log('Clique no subgrupo:', entry);
    const subgrupoNome = entry?.subgrupo;
    if (subgrupoNome) {
      setFiltros(prev => ({
        ...prev,
        subgrupoSelecionado: prev.subgrupoSelecionado === subgrupoNome ? undefined : subgrupoNome,
        fornecedorSelecionado: undefined,
        categoriaSelecionada: undefined,
        secaoSelecionada: undefined
      }));
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Venda Fornecedor
        </h2>
        <p className="text-muted-foreground mt-2">
          Análise detalhada das vendas por fornecedor, produtos e categorias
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
        {(filtros.fornecedorSelecionado || filtros.categoriaSelecionada || filtros.secaoSelecionada || filtros.subgrupoSelecionado) && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {filtros.fornecedorSelecionado && (
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                Fornecedor: {filtros.fornecedorSelecionado}
              </span>
            )}
            {filtros.categoriaSelecionada && (
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                Categoria: {filtros.categoriaSelecionada}
              </span>
            )}
            {filtros.secaoSelecionada && (
              <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded">
                Seção: {filtros.secaoSelecionada}
              </span>
            )}
            {filtros.subgrupoSelecionado && (
              <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded">
                Subgrupo: {filtros.subgrupoSelecionado}
              </span>
            )}
            <button 
              onClick={() => setFiltros(prev => ({ 
                ...prev, 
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
            <CardTitle className="text-sm font-medium">Faturamento</CardTitle>
            <div className="p-2 bg-green-100 rounded-full">
              <DollarSign className="h-4 w-4 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{formatCurrency(data?.totalFaturamento || 0)}</div>
            <p className="text-xs text-muted-foreground">Total do período</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Qtde Clientes</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data?.qtdeClientes || 0}</div>
            <p className="text-xs text-muted-foreground">Clientes únicos</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ticket Médio</CardTitle>
            <BarChart3 className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency((data?.totalFaturamento || 0) / (data?.qtdeClientes || 1))}
            </div>
            <p className="text-xs text-muted-foreground">Por cliente</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Qtde Produtos</CardTitle>
            <ShoppingCart className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(data?.qtdeProdutos || 0)}</div>
            <p className="text-xs text-muted-foreground">Produtos vendidos</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lucro</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(data?.lucro || 0)}</div>
            <p className="text-xs text-muted-foreground">Lucro bruto</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Margem</CardTitle>
            <Percent className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatPercent(data?.margem || 0)}</div>
            <p className="text-xs text-muted-foreground">Margem de lucro</p>
          </CardContent>
        </Card>
      </div>

      {/* Layout Principal: Gráficos de Vendas */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* 1. Venda por Fornecedor */}
        <Card className="shadow-lg">
          <CardHeader className="bg-gradient-to-r from-red-50 to-pink-50 rounded-t-lg">
            <CardTitle className="flex items-center gap-2">
              <div className="w-2 h-6 bg-gradient-to-b from-red-500 to-pink-500 rounded"></div>
              Venda por Fornecedor
            </CardTitle>
            <CardDescription>Clique no fornecedor para filtrar outros gráficos</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                  data={data?.vendaPorFornecedor || []} 
                  layout="vertical"
                  margin={{ left: 120, right: 30, top: 20, bottom: 20 }}
                >
                  <defs>
                    <linearGradient id="fornecedorMainGradient" x1="0" y1="0" x2="1" y2="0">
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
                    dataKey="fornecedor" 
                    width={120}
                    tick={{ fontSize: 10, fill: '#64748b' }}
                    axisLine={{ stroke: '#e2e8f0' }}
                  />
                  <Tooltip 
                    formatter={(value: any) => [formatCurrency(Number(value)), 'Faturamento']}
                  />
                  <Bar 
                    dataKey="faturamento" 
                    fill="url(#fornecedorMainGradient)"
                    onClick={handleFornecedorClick}
                    className="cursor-pointer hover:opacity-80"
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 2. Venda por Categoria */}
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
                    fill="#16a34a"
                    onClick={handleCategoriaClick}
                    className="cursor-pointer hover:opacity-80"
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 3. Venda por Seção */}
        <Card>
          <CardHeader>
            <CardTitle>Venda por Seção</CardTitle>
            <CardDescription>Vendas por grupo de produtos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                  data={data?.vendaPorSecao || []} 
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
                    dataKey="secao" 
                    width={100}
                    tick={{ fontSize: 10 }}
                  />
                  <Tooltip 
                    formatter={(value: any) => [formatCurrency(Number(value)), 'Faturamento']}
                  />
                  <Bar 
                    dataKey="faturamento" 
                    fill="#7c3aed"
                    onClick={handleSecaoClick}
                    className="cursor-pointer hover:opacity-80"
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 4. Venda por Subgrupo */}
        <Card>
          <CardHeader>
            <CardTitle>Venda por Subgrupo</CardTitle>
            <CardDescription>Vendas por subgrupo de produtos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                  data={data?.vendaPorSubgrupo || []} 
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
                    dataKey="subgrupo" 
                    width={100}
                    tick={{ fontSize: 10 }}
                  />
                  <Tooltip 
                    formatter={(value: any) => [formatCurrency(Number(value)), 'Faturamento']}
                  />
                  <Bar 
                    dataKey="faturamento" 
                    fill="#ea580c"
                    onClick={handleSubgrupoClick}
                    className="cursor-pointer hover:opacity-80"
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabela de Produtos por Fornecedor */}
      <Card>
        <CardHeader>
          <CardTitle>Produtos por Fornecedor</CardTitle>
          <CardDescription>Detalhamento dos produtos vendidos por fornecedor</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="max-h-[500px] overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Código</TableHead>
                  <TableHead>Descrição</TableHead>
                  <TableHead>Fornecedor</TableHead>
                  <TableHead className="text-right">Faturamento</TableHead>
                  <TableHead className="text-right">Qtde Produtos</TableHead>
                  <TableHead className="text-right">Qtde Clientes</TableHead>
                  <TableHead className="text-right">Lucro</TableHead>
                  <TableHead className="text-right">Margem</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.produtosPorFornecedor?.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-mono text-sm">{item.codigo}</TableCell>
                    <TableCell className="max-w-[300px] truncate" title={item.descricao}>
                      {item.descricao}
                    </TableCell>
                    <TableCell>{item.fornecedor}</TableCell>
                    <TableCell className="text-right font-medium">
                      {formatCurrency(item.faturamento)}
                    </TableCell>
                    <TableCell className="text-right">{formatNumber(item.qtdeProdutos)}</TableCell>
                    <TableCell className="text-right">{item.qtdeClientes}</TableCell>
                    <TableCell className="text-right font-medium">
                      {formatCurrency(item.lucro)}
                    </TableCell>
                    <TableCell className="text-right">
                      <span className={`font-medium ${item.margem >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {formatPercent(item.margem)}
                      </span>
                    </TableCell>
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

export default VendaFornecedor;
