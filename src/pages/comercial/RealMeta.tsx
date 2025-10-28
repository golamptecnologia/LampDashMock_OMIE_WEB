import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart } from 'recharts';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Target, CheckCircle, XCircle } from 'lucide-react';
import { useRealMetaData } from '@/hooks/useRealMetaData';

const RealMeta = () => {
  const [anoSelecionado, setAnoSelecionado] = useState<number>(2024);
  const [mesSelecionado, setMesSelecionado] = useState<number | undefined>(undefined);

  const { data: dadosRealMeta, isLoading, error } = useRealMetaData({
    ano: anoSelecionado,
    mes: mesSelecionado
  });

  if (isLoading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Real x Meta</h2>
          <p className="text-muted-foreground mt-2">Carregando dados...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Real x Meta</h2>
          <p className="text-red-500 mt-2">Erro ao carregar dados: {error.message}</p>
        </div>
      </div>
    );
  }

  const chartConfig = {
    realizado: {
      label: "Realizado",
      color: "#10b981", // green-500
    },
    meta: {
      label: "Meta", 
      color: "#3b82f6", // blue-500
    },
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Real x Meta
          </h2>
          <p className="text-muted-foreground mt-2">
            Comparativo entre vendas realizadas e metas estabelecidas
          </p>
        </div>
        
        <div className="flex gap-4">
          <Select value={anoSelecionado.toString()} onValueChange={(value) => setAnoSelecionado(Number(value))}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2025">2025</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={mesSelecionado?.toString() || "todos"} onValueChange={(value) => setMesSelecionado(value === "todos" ? undefined : Number(value))}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Todos os meses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos os meses</SelectItem>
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

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-green-500 shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Realizado</CardTitle>
            <div className="p-2 bg-green-100 rounded-full">
              <TrendingUp className="h-4 w-4 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              R$ {dadosRealMeta?.totalRealizado.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Vendas realizadas no período
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500 shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Meta</CardTitle>
            <div className="p-2 bg-blue-100 rounded-full">
              <Target className="h-4 w-4 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              R$ {dadosRealMeta?.totalMeta.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Meta estabelecida para o período
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500 shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Falta Atingir</CardTitle>
            <div className="p-2 bg-red-100 rounded-full">
              <TrendingDown className="h-4 w-4 text-red-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              R$ {dadosRealMeta?.faltaAtingir.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Valor restante para atingir a meta
            </p>
          </CardContent>
        </Card>

        <Card className={`border-l-4 ${dadosRealMeta?.metaAtingida ? 'border-l-green-500' : 'border-l-red-500'} shadow-lg hover:shadow-xl transition-shadow`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Status Meta</CardTitle>
            <div className={`p-2 rounded-full ${dadosRealMeta?.metaAtingida ? 'bg-green-100' : 'bg-red-100'}`}>
              {dadosRealMeta?.metaAtingida ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <XCircle className="h-4 w-4 text-red-600" />
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${dadosRealMeta?.metaAtingida ? 'text-green-600' : 'text-red-600'}`}>
              {dadosRealMeta?.metaAtingida ? 'Atingida' : 'Não Atingida'}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {dadosRealMeta?.metaAtingida ? 'Parabéns! 🎉' : 'Continue se esforçando! 💪'}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
          <CardTitle className="flex items-center gap-2">
            <div className="w-2 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded"></div>
            Realizado vs Meta ao Longo do Tempo
          </CardTitle>
          <CardDescription>
            Comparativo mensal entre vendas realizadas e metas estabelecidas
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <ChartContainer config={chartConfig} className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={dadosRealMeta?.realVsMetaMes} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <defs>
                  <linearGradient id="realizadoGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.2}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis 
                  dataKey="periodo" 
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  axisLine={{ stroke: '#e2e8f0' }}
                />
                <YAxis 
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  axisLine={{ stroke: '#e2e8f0' }}
                />
                <ChartTooltip 
                  content={<ChartTooltipContent />}
                  formatter={(value: number) => [
                    `R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
                    ''
                  ]}
                />
                <Bar 
                  dataKey="realizado" 
                  fill="url(#realizadoGradient)"
                  name="Realizado"
                  radius={[4, 4, 0, 0]}
                />
                <Line 
                  type="monotone" 
                  dataKey="meta" 
                  stroke="#3b82f6"
                  strokeWidth={3}
                  name="Meta"
                  dot={{ fill: "#3b82f6", strokeWidth: 2, r: 5, stroke: "#ffffff" }}
                  activeDot={{ r: 7, stroke: "#3b82f6", strokeWidth: 2, fill: "#ffffff" }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Detalhamento Mensal</CardTitle>
          <CardDescription>
            Performance detalhada por mês com percentual de atingimento
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Período</TableHead>
                <TableHead className="text-right">Realizado</TableHead>
                <TableHead className="text-right">Meta</TableHead>
                <TableHead className="text-right">% Atingido</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-right">Diferença</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dadosRealMeta?.realVsMetaMes.map((mes, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{mes.periodo}</TableCell>
                  <TableCell className="text-right">
                    R$ {mes.realizado.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell className="text-right">
                    R$ {mes.meta.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell className="text-right">
                    <span className={mes.percentualAtingido >= 100 ? 'text-green-600 font-semibold' : 'text-red-600'}>
                      {mes.percentualAtingido.toFixed(1)}%
                    </span>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant={mes.atingiuMeta ? 'default' : 'destructive'}>
                      {mes.atingiuMeta ? (
                        <div className="flex items-center gap-1">
                          <CheckCircle className="h-3 w-3" />
                          Atingiu
                        </div>
                      ) : (
                        <div className="flex items-center gap-1">
                          <XCircle className="h-3 w-3" />
                          Não Atingiu
                        </div>
                      )}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <span className={mes.realizado >= mes.meta ? 'text-green-600' : 'text-red-600'}>
                      {mes.realizado >= mes.meta ? '+' : ''}
                      R$ {(mes.realizado - mes.meta).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 rounded-t-lg">
          <CardTitle className="flex items-center gap-2">
            <div className="w-2 h-6 bg-gradient-to-b from-green-500 to-blue-500 rounded"></div>
            Realizado por Vendedor
          </CardTitle>
          <CardDescription>
            Performance individual dos vendedores vs suas metas
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <ChartContainer config={chartConfig} className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dadosRealMeta?.realVsMetaVendedor} margin={{ top: 20, right: 30, left: 20, bottom: 80 }}>
                <defs>
                  <linearGradient id="realizadoVendedorGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.3}/>
                  </linearGradient>
                  <linearGradient id="metaVendedorGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis 
                  dataKey="nomeVendedor" 
                  angle={-45}
                  textAnchor="end"
                  height={100}
                  tick={{ fontSize: 11, fill: '#64748b' }}
                  axisLine={{ stroke: '#e2e8f0' }}
                />
                <YAxis 
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  axisLine={{ stroke: '#e2e8f0' }}
                />
                <ChartTooltip 
                  content={<ChartTooltipContent />}
                  formatter={(value: number) => [
                    `R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
                    ''
                  ]}
                />
                <Bar 
                  dataKey="realizado" 
                  fill="url(#realizadoVendedorGradient)"
                  name="Realizado"
                  radius={[4, 4, 0, 0]}
                />
                <Bar 
                  dataKey="meta" 
                  fill="url(#metaVendedorGradient)"
                  name="Meta"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Detalhamento por Vendedor</CardTitle>
          <CardDescription>
            Performance detalhada de cada vendedor
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vendedor</TableHead>
                <TableHead className="text-right">Realizado</TableHead>
                <TableHead className="text-right">Meta</TableHead>
                <TableHead className="text-right">% Atingido</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-right">Clientes</TableHead>
                <TableHead className="text-right">NFs</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dadosRealMeta?.realVsMetaVendedor.map((vendedor, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{vendedor.nomeVendedor}</TableCell>
                  <TableCell className="text-right">
                    R$ {vendedor.realizado.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell className="text-right">
                    R$ {vendedor.meta.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell className="text-right">
                    <span className={vendedor.percentualAtingido >= 100 ? 'text-green-600 font-semibold' : 'text-red-600'}>
                      {vendedor.percentualAtingido.toFixed(1)}%
                    </span>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant={vendedor.atingiuMeta ? 'default' : 'destructive'}>
                      {vendedor.atingiuMeta ? 'Atingiu' : 'Não Atingiu'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">{vendedor.qtdeClientes}</TableCell>
                  <TableCell className="text-right">{vendedor.qtdeNF}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default RealMeta;
