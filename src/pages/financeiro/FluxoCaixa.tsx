
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { BarChart3, DollarSign, TrendingUp, TrendingDown, Plus, Minus, ChevronDown, ChevronRight } from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, Area, AreaChart, Cell } from 'recharts';
import { useFluxoCaixaData } from '@/hooks/useFluxoCaixaData';
import { MockApiService } from '@/services/mockApiService';

const FluxoCaixa = () => {
  const [filtros, setFiltros] = useState({
    ano: new Date().getFullYear(),
    filial: 'todas' as string
  });

  const [filiais, setFiliais] = useState<any[]>([]);
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

  const { 
    metricas,
    dadosPorMes,
    dadosDetalhados,
    isLoading 
  } = useFluxoCaixaData(filtros);

  // Carregar filiais
  React.useEffect(() => {
    const loadFiliais = async () => {
      try {
        const filiaisData = await MockApiService.getDFiliais();
        setFiliais(filiaisData);
      } catch (error) {
        console.error('Erro ao carregar filiais:', error);
      }
    };
    loadFiliais();
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2
    }).format(value);
  };

  const toggleRowExpansion = (rowKey: string) => {
    setExpandedRows(prev => {
      const newSet = new Set(prev);
      if (newSet.has(rowKey)) {
        newSet.delete(rowKey);
      } else {
        newSet.add(rowKey);
      }
      return newSet;
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Fluxo de Caixa
          </h2>
        </div>
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Carregando dados...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
          Fluxo de Caixa
        </h2>
        <p className="text-muted-foreground mt-2">
          Análise do fluxo de caixa da empresa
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
          <label className="text-sm font-medium">Filial:</label>
          <Select value={filtros.filial} onValueChange={(value) => 
            setFiltros(prev => ({ ...prev, filial: value }))
          }>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todas">Todas as Filiais</SelectItem>
              {filiais.map((filial) => (
                <SelectItem key={filial.codigo_empresa} value={filial.codigo_empresa}>
                  {filial.nome_fantasia}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Cards de Métricas */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-emerald-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
            <TrendingUp className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">
              {formatCurrency(metricas.receita)}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Despesa Total</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {formatCurrency(metricas.despesa)}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resultado Fluxo</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${metricas.resultadoFluxoCaixa >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
              {formatCurrency(metricas.resultadoFluxoCaixa)}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Saldo Acumulado</CardTitle>
            <BarChart3 className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${metricas.saldoAcumulado >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
              {formatCurrency(metricas.saldoAcumulado)}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Gráfico Resultado Fluxo de Caixa por Mês */}
        <Card className="shadow-lg">
          <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-t-lg">
            <CardTitle className="flex items-center gap-2">
              <div className="w-2 h-6 bg-gradient-to-b from-emerald-500 to-teal-500 rounded"></div>
              Resultado Fluxo Caixa por Mês
            </CardTitle>
            <CardDescription>
              Resultado positivo (verde) ou negativo (vermelho) por mês
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                  data={dadosPorMes} 
                  layout="horizontal"
                  margin={{ left: 60, right: 20, top: 20, bottom: 20 }}
                >
                  <defs>
                    <linearGradient id="positiveGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="5%" stopColor="#16a34a" stopOpacity={0.9}/>
                      <stop offset="95%" stopColor="#22c55e" stopOpacity={0.7}/>
                    </linearGradient>
                    <linearGradient id="negativeGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="5%" stopColor="#dc2626" stopOpacity={0.9}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0.7}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis 
                    type="number"
                    domain={['dataMin', 'dataMax']}
                    tickFormatter={(value) => formatCurrency(value)}
                    tick={{ fontSize: 12, fill: '#64748b' }}
                    axisLine={{ stroke: '#e2e8f0' }}
                  />
                  <YAxis 
                    type="category"
                    dataKey="mes" 
                    tick={{ fontSize: 12, fill: '#64748b' }}
                    axisLine={{ stroke: '#e2e8f0' }}
                    width={50}
                  />
                  <ChartTooltip 
                    formatter={(value) => [formatCurrency(Number(value)), 'Resultado']}
                  />
                  <Bar 
                    dataKey="resultadoFluxoCaixa" 
                    name="Resultado Fluxo Caixa"
                  >
                    {dadosPorMes.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.resultadoFluxoCaixa >= 0 ? "#22c55e" : "#ef4444"} 
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Gráfico Saldo Acumulado */}
        <Card className="shadow-lg">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-lg">
            <CardTitle className="flex items-center gap-2">
              <div className="w-2 h-6 bg-gradient-to-b from-blue-500 to-indigo-500 rounded"></div>
              Saldo Acumulado por Mês
            </CardTitle>
            <CardDescription>
              Evolução do saldo acumulado ao longo do ano
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dadosPorMes} margin={{ left: 20, right: 20, top: 20, bottom: 20 }}>
                  <defs>
                    <linearGradient id="saldoGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="mes" 
                    tick={{ fontSize: 12, fill: '#64748b' }}
                    axisLine={{ stroke: '#e2e8f0' }}
                  />
                  <YAxis 
                    tickFormatter={(value) => formatCurrency(value)}
                    tick={{ fontSize: 12, fill: '#64748b' }}
                    axisLine={{ stroke: '#e2e8f0' }}
                  />
                  <ChartTooltip 
                    formatter={(value) => [formatCurrency(Number(value)), 'Saldo Acumulado']}
                  />
                  <Area
                    type="monotone"
                    dataKey="saldoAcumulado"
                    stroke="#3b82f6"
                    fillOpacity={1}
                    fill="url(#saldoGradient)"
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabela Detalhada com Expansão */}
      <Card className="shadow-lg">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-t-lg">
          <CardTitle className="flex items-center gap-2">
            <div className="w-2 h-6 bg-gradient-to-b from-purple-500 to-pink-500 rounded"></div>
            Receitas e Despesas por Categoria
          </CardTitle>
          <CardDescription>
            Detalhamento por categoria com subcategorias expansíveis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Categoria</TableHead>
                  <TableHead className="text-right">Valor</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dadosDetalhados.map((item, index) => (
                  <React.Fragment key={index}>
                    <TableRow className={`cursor-pointer ${index % 2 === 0 ? 'bg-muted/50' : 'bg-white'}`}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {item.subcategorias && item.subcategorias.length > 0 && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => toggleRowExpansion(`${item.categoria}-${index}`)}
                              className="p-0 h-auto"
                            >
                              {expandedRows.has(`${item.categoria}-${index}`) ? (
                                <ChevronDown className="h-4 w-4" />
                              ) : (
                                <ChevronRight className="h-4 w-4" />
                              )}
                            </Button>
                          )}
                          <span className="font-medium">{item.categoria}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <span className={`font-bold ${
                          item.tipo === 'Receita' ? 'text-emerald-600' : 
                          item.tipo === 'Despesa' ? 'text-red-600' : 
                          item.valor >= 0 ? 'text-emerald-600' : 'text-red-600'
                        }`}>
                          {formatCurrency(item.valor)}
                        </span>
                      </TableCell>
                    </TableRow>
                    
                    {/* Subcategorias expansíveis */}
                    {expandedRows.has(`${item.categoria}-${index}`) && item.subcategorias && (
                      item.subcategorias.map((sub, subIndex) => (
                        <TableRow key={`${index}-${subIndex}`} className="bg-muted/30">
                          <TableCell className="pl-12">
                            <span className="text-sm text-muted-foreground">{sub.descricao}</span>
                          </TableCell>
                          <TableCell className="text-right">
                            <span className={`text-sm ${
                              item.tipo === 'Receita' ? 'text-emerald-500' : 'text-red-500'
                            }`}>
                              {formatCurrency(sub.valor)}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </React.Fragment>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FluxoCaixa;
