
import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { BarChart3, CreditCard, Users, Calendar, TrendingDown, ChevronDown, ChevronRight } from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useContasPagarData } from '@/hooks/useContasPagarData';

const ContasPagar = () => {
  const { 
    dadosPorFornecedor, 
    dadosPorCategoria, 
    dadosPorMes, 
    metricas, 
    isLoading 
  } = useContasPagarData();

  const [linhasExpandidas, setLinhasExpandidas] = useState<Set<string>>(new Set());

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

  const toggleLinha = (id: string) => {
    const novasLinhas = new Set(linhasExpandidas);
    if (novasLinhas.has(id)) {
      novasLinhas.delete(id);
    } else {
      novasLinhas.add(id);
    }
    setLinhasExpandidas(novasLinhas);
  };

  // Agrupar dados por categoria
  const dadosAgrupados = useMemo(() => {
    const grupos = new Map();
    
    dadosPorCategoria.forEach(item => {
      if (!grupos.has(item.descricao_categoria)) {
        grupos.set(item.descricao_categoria, {
          categoria: item.descricao_categoria,
          fornecedores: [],
          totalCategoria: {
            jan: 0, fev: 0, mar: 0, abr: 0, mai: 0, jun: 0,
            jul: 0, ago: 0, set: 0, out: 0, nov: 0, dez: 0
          }
        });
      }
      
      const grupo = grupos.get(item.descricao_categoria);
      grupo.fornecedores.push(item);
      
      // Somar valores da categoria
      ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'].forEach(mes => {
        grupo.totalCategoria[mes] += item[mes] || 0;
      });
    });
    
    return Array.from(grupos.values());
  }, [dadosPorCategoria]);

  if (isLoading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
            Contas a Pagar
          </h2>
        </div>
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Carregando dados...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
          Contas a Pagar
        </h2>
        <p className="text-muted-foreground mt-2">
          Controle de contas a pagar e fluxo de saída
        </p>
      </div>

      {/* Cards de Métricas */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-red-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pago</CardTitle>
            <CreditCard className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {formatCurrency(metricas.totalPago)}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Vencidos</CardTitle>
            <Calendar className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {formatNumber(metricas.totalVencidos)}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total A Vencer</CardTitle>
            <TrendingDown className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {formatCurrency(metricas.totalAVencer)}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">A Pagar 0-30 Dias</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {formatNumber(metricas.aPagar30Dias)}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Gráfico A Pagar por Fornecedor */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-red-600" />
              A Pagar por Fornecedor
            </CardTitle>
            <CardDescription>
              Ranking dos fornecedores com maior valor a pagar
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                valor_total: {
                  label: "Valor Total",
                  color: "hsl(var(--destructive))",
                },
              }}
              className="h-[400px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={dadosPorFornecedor}
                  layout="horizontal"
                  margin={{ top: 20, right: 30, left: 100, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" tickFormatter={(value) => formatCurrency(value)} />
                  <YAxis 
                    type="category" 
                    dataKey="nome_fantasia" 
                    width={90}
                    tick={{ fontSize: 10 }}
                  />
                  <ChartTooltip 
                    content={<ChartTooltipContent />}
                    formatter={(value) => [formatCurrency(Number(value)), 'Valor Total']}
                  />
                  <Bar dataKey="valor_total" fill="var(--color-valor_total)" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Gráfico A Pagar por Mês */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingDown className="h-5 w-5 text-red-600" />
              A Pagar por Mês
            </CardTitle>
            <CardDescription>
              Distribuição mensal dos valores a pagar
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                valor: {
                  label: "Valor",
                  color: "hsl(var(--destructive))",
                },
              }}
              className="h-[400px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dadosPorMes}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="mes" />
                  <YAxis tickFormatter={(value) => formatCurrency(value)} />
                  <ChartTooltip 
                    content={<ChartTooltipContent />}
                    formatter={(value) => [formatCurrency(Number(value)), 'Valor']}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="valor" 
                    stroke="var(--color-valor)" 
                    fill="var(--color-valor)" 
                    fillOpacity={0.6}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tabela A Pagar por Categoria */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-red-600" />
            A Pagar por Categoria
          </CardTitle>
          <CardDescription>
            Detalhamento por categoria e fornecedor ao longo dos meses
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">Categoria</TableHead>
                  <TableHead className="w-[150px]">Fornecedor</TableHead>
                  <TableHead className="text-right">Jan</TableHead>
                  <TableHead className="text-right">Fev</TableHead>
                  <TableHead className="text-right">Mar</TableHead>
                  <TableHead className="text-right">Abr</TableHead>
                  <TableHead className="text-right">Mai</TableHead>
                  <TableHead className="text-right">Jun</TableHead>
                  <TableHead className="text-right">Jul</TableHead>
                  <TableHead className="text-right">Ago</TableHead>
                  <TableHead className="text-right">Set</TableHead>
                  <TableHead className="text-right">Out</TableHead>
                  <TableHead className="text-right">Nov</TableHead>
                  <TableHead className="text-right">Dez</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {dadosAgrupados.map((grupo, index) => (
                  <React.Fragment key={grupo.categoria}>
                    {/* Linha da Categoria */}
                    <TableRow 
                      className={`cursor-pointer hover:bg-red-50 ${index % 2 === 0 ? 'bg-red-100' : 'bg-white'}`}
                      onClick={() => toggleLinha(grupo.categoria)}
                    >
                      <TableCell className="font-bold flex items-center gap-2">
                        {linhasExpandidas.has(grupo.categoria) ? (
                          <ChevronDown className="h-4 w-4 text-red-600" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-red-600" />
                        )}
                        <span className="text-red-800">{grupo.categoria}</span>
                      </TableCell>
                      <TableCell className="font-medium text-red-700">
                        {grupo.fornecedores.length} fornecedor{grupo.fornecedores.length !== 1 ? 'es' : ''}
                      </TableCell>
                      <TableCell className="text-right font-bold">{grupo.totalCategoria.jan > 0 ? formatCurrency(grupo.totalCategoria.jan) : '-'}</TableCell>
                      <TableCell className="text-right font-bold">{grupo.totalCategoria.fev > 0 ? formatCurrency(grupo.totalCategoria.fev) : '-'}</TableCell>
                      <TableCell className="text-right font-bold">{grupo.totalCategoria.mar > 0 ? formatCurrency(grupo.totalCategoria.mar) : '-'}</TableCell>
                      <TableCell className="text-right font-bold">{grupo.totalCategoria.abr > 0 ? formatCurrency(grupo.totalCategoria.abr) : '-'}</TableCell>
                      <TableCell className="text-right font-bold">{grupo.totalCategoria.mai > 0 ? formatCurrency(grupo.totalCategoria.mai) : '-'}</TableCell>
                      <TableCell className="text-right font-bold">{grupo.totalCategoria.jun > 0 ? formatCurrency(grupo.totalCategoria.jun) : '-'}</TableCell>
                      <TableCell className="text-right font-bold">{grupo.totalCategoria.jul > 0 ? formatCurrency(grupo.totalCategoria.jul) : '-'}</TableCell>
                      <TableCell className="text-right font-bold">{grupo.totalCategoria.ago > 0 ? formatCurrency(grupo.totalCategoria.ago) : '-'}</TableCell>
                      <TableCell className="text-right font-bold">{grupo.totalCategoria.set > 0 ? formatCurrency(grupo.totalCategoria.set) : '-'}</TableCell>
                      <TableCell className="text-right font-bold">{grupo.totalCategoria.out > 0 ? formatCurrency(grupo.totalCategoria.out) : '-'}</TableCell>
                      <TableCell className="text-right font-bold">{grupo.totalCategoria.nov > 0 ? formatCurrency(grupo.totalCategoria.nov) : '-'}</TableCell>
                      <TableCell className="text-right font-bold">{grupo.totalCategoria.dez > 0 ? formatCurrency(grupo.totalCategoria.dez) : '-'}</TableCell>
                    </TableRow>
                    
                    {/* Linhas dos Fornecedores */}
                    {linhasExpandidas.has(grupo.categoria) && grupo.fornecedores.map((item, fornIndex) => (
                      <TableRow key={`${item.codigo_categoria}_${fornIndex}`} className="bg-red-50 border-l-4 border-l-red-300">
                        <TableCell className="pl-8 text-sm text-gray-700">
                          └ {item.descricao_categoria}
                        </TableCell>
                        <TableCell className="text-sm">{item.nome_fantasia}</TableCell>
                        <TableCell className="text-right text-sm">{item.jan > 0 ? formatCurrency(item.jan) : '-'}</TableCell>
                        <TableCell className="text-right text-sm">{item.fev > 0 ? formatCurrency(item.fev) : '-'}</TableCell>
                        <TableCell className="text-right text-sm">{item.mar > 0 ? formatCurrency(item.mar) : '-'}</TableCell>
                        <TableCell className="text-right text-sm">{item.abr > 0 ? formatCurrency(item.abr) : '-'}</TableCell>
                        <TableCell className="text-right text-sm">{item.mai > 0 ? formatCurrency(item.mai) : '-'}</TableCell>
                        <TableCell className="text-right text-sm">{item.jun > 0 ? formatCurrency(item.jun) : '-'}</TableCell>
                        <TableCell className="text-right text-sm">{item.jul > 0 ? formatCurrency(item.jul) : '-'}</TableCell>
                        <TableCell className="text-right text-sm">{item.ago > 0 ? formatCurrency(item.ago) : '-'}</TableCell>
                        <TableCell className="text-right text-sm">{item.set > 0 ? formatCurrency(item.set) : '-'}</TableCell>
                        <TableCell className="text-right text-sm">{item.out > 0 ? formatCurrency(item.out) : '-'}</TableCell>
                        <TableCell className="text-right text-sm">{item.nov > 0 ? formatCurrency(item.nov) : '-'}</TableCell>
                        <TableCell className="text-right text-sm">{item.dez > 0 ? formatCurrency(item.dez) : '-'}</TableCell>
                      </TableRow>
                    ))}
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

export default ContasPagar;
