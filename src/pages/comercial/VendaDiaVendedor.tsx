
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BarChart3, DollarSign, Users, ShoppingCart, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useVendaDiaVendedorData } from '@/hooks/useVendaDiaVendedorData';
import { useState } from 'react';

const VendaDiaVendedor = () => {
  const [filtros, setFiltros] = useState({
    ano: 2024,
    mes: 1, // Janeiro
    vendedorSelecionado: undefined as string | undefined,
    diaSelecionado: undefined as number | undefined
  });

  const { data, isLoading, error } = useVendaDiaVendedorData(filtros);

  if (isLoading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p>Carregando dados de venda por vendedor...</p>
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

  const handleVendedorClick = (entry: any) => {
    console.log('Clique no vendedor:', entry);
    const vendedorNome = entry?.nomeVendedor;
    if (vendedorNome) {
      setFiltros(prev => ({
        ...prev,
        vendedorSelecionado: prev.vendedorSelecionado === vendedorNome ? undefined : vendedorNome,
        diaSelecionado: undefined // Reset dia quando muda vendedor
      }));
    }
  };

  const handleDiaClick = (dia: number) => {
    console.log('Clique no dia:', dia);
    setFiltros(prev => ({
      ...prev,
      diaSelecionado: prev.diaSelecionado === dia ? undefined : dia,
      vendedorSelecionado: undefined // Reset vendedor quando muda dia
    }));
  };

  // Gerar calendário do mês
  const gerarCalendario = () => {
    const dias: { dia: number; faturamento: number; isSelected: boolean }[] = [];
    const diasNoMes = new Date(filtros.ano, filtros.mes, 0).getDate();
    
    for (let dia = 1; dia <= diasNoMes; dia++) {
      const vendaDia = data?.calendarioVendas.find(v => v.dia === dia);
      dias.push({
        dia,
        faturamento: vendaDia?.faturamento || 0,
        isSelected: filtros.diaSelecionado === dia
      });
    }
    
    return dias;
  };

  const calendarioDias = gerarCalendario();
  const maxFaturamentoDia = Math.max(...calendarioDias.map(d => d.faturamento));

  console.log('Dados para renderização:', {
    vendaPorVendedor: data?.vendaPorVendedor?.length,
    vendaPorFornecedor: data?.vendaPorFornecedor?.length,
    calendarioVendas: data?.calendarioVendas?.length
  });

  // Debug dos dados do vendedor
  console.log('Dados vendedor para gráfico:', data?.vendaPorVendedor);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          Venda Dia Vendedor
        </h2>
        <p className="text-muted-foreground mt-2">
          Análise detalhada das vendas por vendedor por dia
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

        {(filtros.vendedorSelecionado || filtros.diaSelecionado) && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {filtros.vendedorSelecionado && (
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                Vendedor: {filtros.vendedorSelecionado}
              </span>
            )}
            {filtros.diaSelecionado && (
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                Dia: {filtros.diaSelecionado}
              </span>
            )}
            <button 
              onClick={() => setFiltros(prev => ({ ...prev, vendedorSelecionado: undefined, diaSelecionado: undefined }))}
              className="text-red-600 hover:text-red-800 ml-2"
            >
              Limpar Filtros
            </button>
          </div>
        )}
      </div>

      {/* Cards de Medidas Principais */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-green-500 shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Faturamento</CardTitle>
            <div className="p-2 bg-green-100 rounded-full">
              <DollarSign className="h-4 w-4 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{formatCurrency(data?.totalFaturamento || 0)}</div>
            <p className="text-xs text-muted-foreground">Total do período filtrado</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500 shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Qtde Vendedores</CardTitle>
            <div className="p-2 bg-blue-100 rounded-full">
              <Users className="h-4 w-4 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{data?.qtdeVendedores || 0}</div>
            <p className="text-xs text-muted-foreground">Vendedores ativos</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500 shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Qtde Pedidos</CardTitle>
            <div className="p-2 bg-purple-100 rounded-full">
              <ShoppingCart className="h-4 w-4 text-purple-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{data?.qtdePedidos || 0}</div>
            <p className="text-xs text-muted-foreground">Pedidos no período</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500 shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ticket Médio</CardTitle>
            <div className="p-2 bg-orange-100 rounded-full">
              <BarChart3 className="h-4 w-4 text-orange-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {formatCurrency((data?.totalFaturamento || 0) / (data?.qtdePedidos || 1))}
            </div>
            <p className="text-xs text-muted-foreground">Valor médio por pedido</p>
          </CardContent>
        </Card>
      </div>

      {/* Layout Principal: Vendedor Horizontal + Calendário ao lado */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* 1. Venda por Vendedor - Horizontal */}
        <Card className="shadow-lg">
          <CardHeader className="bg-gradient-to-r from-red-50 to-pink-50 rounded-t-lg">
            <CardTitle className="flex items-center gap-2">
              <div className="w-2 h-6 bg-gradient-to-b from-red-500 to-pink-500 rounded"></div>
              Venda por Vendedor
            </CardTitle>
            <CardDescription>Clique no vendedor para filtrar outros gráficos</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                  data={data?.vendaPorVendedor || []} 
                  layout="vertical"
                  margin={{ left: 100, right: 30, top: 20, bottom: 20 }}
                >
                  <defs>
                    <linearGradient id="vendedorGradient" x1="0" y1="0" x2="1" y2="0">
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
                    dataKey="nomeVendedor" 
                    width={100}
                    tick={{ fontSize: 12, fill: '#64748b' }}
                    axisLine={{ stroke: '#e2e8f0' }}
                  />
                  <Tooltip 
                    formatter={(value: any) => [formatCurrency(Number(value)), 'Faturamento']}
                  />
                  <Bar 
                    dataKey="faturamento" 
                    fill="url(#vendedorGradient)"
                    onClick={handleVendedorClick}
                    className="cursor-pointer hover:opacity-80"
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 2. Calendário de Vendas */}
        <Card className="shadow-lg">
          <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 rounded-t-lg">
            <CardTitle className="flex items-center gap-2">
              <div className="w-2 h-6 bg-gradient-to-b from-green-500 to-blue-500 rounded"></div>
              Calendário de Vendas
            </CardTitle>
            <CardDescription>Clique no dia para filtrar por data específica</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-7 gap-1 text-center text-xs">
              {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((dia) => (
                <div key={dia} className="font-medium text-muted-foreground p-2">
                  {dia}
                </div>
              ))}
              
              {/* Espaços vazios para alinhar o primeiro dia do mês */}
              {Array.from({ length: new Date(filtros.ano, filtros.mes - 1, 1).getDay() }).map((_, i) => (
                <div key={i} className="p-2"></div>
              ))}
              
              {/* Dias do mês */}
              {calendarioDias.map((diaData) => {
                const intensidade = maxFaturamentoDia > 0 
                  ? Math.min(diaData.faturamento / maxFaturamentoDia, 1) 
                  : 0;
                
                return (
                  <div
                    key={diaData.dia}
                    onClick={() => handleDiaClick(diaData.dia)}
                    className={`
                      p-2 cursor-pointer border rounded text-xs hover:border-blue-400 transition-colors
                      ${diaData.isSelected ? 'border-blue-500 bg-blue-100' : 'border-gray-200'}
                    `}
                    style={{
                      backgroundColor: diaData.isSelected 
                        ? '#dbeafe' 
                        : `rgba(220, 38, 38, ${intensidade * 0.7})`,
                      color: intensidade > 0.5 ? 'white' : 'inherit'
                    }}
                    title={`Dia ${diaData.dia}: ${formatCurrency(diaData.faturamento)}`}
                  >
                    <div className="font-medium">{diaData.dia}</div>
                    {diaData.faturamento > 0 && (
                      <div className="text-[10px] mt-1">
                        {formatCurrency(diaData.faturamento)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos Secundários */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* 3. Venda por Fornecedor */}
        <Card className="shadow-lg">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-lg">
            <CardTitle className="flex items-center gap-2">
              <div className="w-2 h-6 bg-gradient-to-b from-blue-500 to-indigo-500 rounded"></div>
              Venda por Fornecedor
            </CardTitle>
            <CardDescription>Top fornecedores no período</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                  data={data?.vendaPorFornecedor || []} 
                  layout="vertical"
                  margin={{ left: 120, right: 20, top: 20, bottom: 20 }}
                >
                  <defs>
                    <linearGradient id="fornecedorGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0.3}/>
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
                    fill="url(#fornecedorGradient)"
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 4. Venda Mês a Mês */}
        <Card className="shadow-lg">
          <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-t-lg">
            <CardTitle className="flex items-center gap-2">
              <div className="w-2 h-6 bg-gradient-to-b from-green-500 to-emerald-500 rounded"></div>
              Venda Mês a Mês - {filtros.ano}
            </CardTitle>
            <CardDescription>Evolução das vendas ao longo do ano</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart 
                  data={data?.vendaMesAMes || []}
                  margin={{ left: 20, right: 20, top: 20, bottom: 20 }}
                >
                  <defs>
                    <linearGradient id="mesAMesGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#16a34a" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#16a34a" stopOpacity={0.3}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="mes"
                    tick={{ fontSize: 12, fill: '#64748b' }}
                    axisLine={{ stroke: '#e2e8f0' }}
                  />
                  <YAxis 
                    tickFormatter={formatCurrency}
                    tick={{ fontSize: 12, fill: '#64748b' }}
                    axisLine={{ stroke: '#e2e8f0' }}
                  />
                  <Tooltip 
                    formatter={(value: any) => [formatCurrency(Number(value)), 'Faturamento']} 
                  />
                  <Bar 
                    dataKey="faturamento" 
                    fill="url(#mesAMesGradient)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VendaDiaVendedor;
