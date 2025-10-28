
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar, TrendingUp, Users, Target, ChevronDown, ChevronRight, Loader2 } from 'lucide-react';
import { useVendaPeriodoData } from '@/hooks/useVendaPeriodoData';

const VendaPeriodo = () => {
  const [anoSelecionado, setAnoSelecionado] = useState<string>('2024');
  const [mesSelecionado, setMesSelecionado] = useState<string>('todos');
  const [filialSelecionada, setFilialSelecionada] = useState<string>('todas');
  const [linhasExpandidas, setLinhasExpandidas] = useState<Set<string>>(new Set());
  const [analisarPor, setAnalisarPor] = useState<string>('faturamento');
  const [classificarPor, setClassificarPor] = useState<{
    cliente: boolean;
    vendedor: boolean;
    produto: boolean;
  }>({
    cliente: true,
    vendedor: false,
    produto: false
  });

  const { data, isLoading, error } = useVendaPeriodoData({
    ano: Number(anoSelecionado),
    mes: mesSelecionado === 'todos' ? undefined : Number(mesSelecionado),
    filial: filialSelecionada === 'todas' ? undefined : filialSelecionada,
    analisarPor,
    classificarPor
  });

  const meses = [
    { value: 'todos', label: 'Todos' },
    { value: '1', label: 'Janeiro' },
    { value: '2', label: 'Fevereiro' },
    { value: '3', label: 'Março' },
    { value: '4', label: 'Abril' },
    { value: '5', label: 'Maio' },
    { value: '6', label: 'Junho' },
    { value: '7', label: 'Julho' },
    { value: '8', label: 'Agosto' },
    { value: '9', label: 'Setembro' },
    { value: '10', label: 'Outubro' },
    { value: '11', label: 'Novembro' },
    { value: '12', label: 'Dezembro' }
  ];

  const handleClassificarChange = (tipo: 'cliente' | 'vendedor' | 'produto', checked: boolean) => {
    setClassificarPor(prev => ({
      ...prev,
      [tipo]: checked
    }));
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

  const formatarMoeda = (valor: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(valor);
  };

  const mesesDoAno = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

  if (isLoading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Venda Por Período
          </h2>
          <p className="text-muted-foreground mt-2">
            Análise de vendas em diferentes períodos de tempo
          </p>
        </div>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Venda Por Período
          </h2>
          <p className="text-muted-foreground mt-2">
            Análise de vendas em diferentes períodos de tempo
          </p>
        </div>
        <div className="text-center text-red-500">
          Erro ao carregar dados: {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          Venda Por Período
        </h2>
        <p className="text-muted-foreground mt-2">
          Análise de vendas em diferentes períodos de tempo
        </p>
      </div>

      {/* Cards de Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-green-500 shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-red-600">VENDA</CardTitle>
            <div className="p-2 bg-green-100 rounded-full">
              <TrendingUp className="h-4 w-4 text-green-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {formatarMoeda(data?.totalFaturamento || 0)}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500 shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-red-600">QTDE CLIENTES</CardTitle>
            <div className="p-2 bg-blue-100 rounded-full">
              <Users className="h-4 w-4 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{data?.qtdeClientes || 0}</div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500 shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-red-600">TICKET MÉDIO</CardTitle>
            <div className="p-2 bg-orange-100 rounded-full">
              <Target className="h-4 w-4 text-orange-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {formatarMoeda(data?.ticketMedio || 0)}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500 shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-red-600">META</CardTitle>
            <div className="p-2 bg-purple-100 rounded-full">
              <Target className="h-4 w-4 text-purple-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {formatarMoeda(data?.meta || 0)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filtros */}
      <Card className="shadow-lg border-l-4 border-l-indigo-500">
        <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-t-lg">
          <CardTitle className="flex items-center gap-2">
            <div className="p-2 bg-indigo-100 rounded-full">
              <Calendar className="h-5 w-5 text-indigo-600" />
            </div>
            Filtros
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-red-600">Ano</label>
              <Select value={anoSelecionado} onValueChange={setAnoSelecionado}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024">2024</SelectItem>
                  <SelectItem value="2025">2025</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-red-600">Mês</label>
              <Select value={mesSelecionado} onValueChange={setMesSelecionado}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {meses.map((mes) => (
                    <SelectItem key={mes.value} value={mes.value}>
                      {mes.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-red-600">Filial</label>
              <Select value={filialSelecionada} onValueChange={setFilialSelecionada}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas</SelectItem>
                  <SelectItem value="1">Matriz</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-red-600">Analisar por</label>
              <Select value={analisarPor} onValueChange={setAnalisarPor}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="faturamento">Faturamento</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium text-red-600">Classificar por</label>
              <div className="flex flex-wrap gap-4 p-3 border rounded-md">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="cliente"
                    checked={classificarPor.cliente}
                    onCheckedChange={(checked) => handleClassificarChange('cliente', checked as boolean)}
                  />
                  <label htmlFor="cliente" className="text-sm font-medium">Cliente</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="vendedor"
                    checked={classificarPor.vendedor}
                    onCheckedChange={(checked) => handleClassificarChange('vendedor', checked as boolean)}
                  />
                  <label htmlFor="vendedor" className="text-sm font-medium">Vendedor</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="produto"
                    checked={classificarPor.produto}
                    onCheckedChange={(checked) => handleClassificarChange('produto', checked as boolean)}
                  />
                  <label htmlFor="produto" className="text-sm font-medium">Produto</label>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabela Principal */}
      <Card className="shadow-lg border-l-4 border-l-red-500">
        <CardHeader className="bg-gradient-to-r from-red-50 to-pink-50 rounded-t-lg">
          <CardTitle className="flex items-center gap-2">
            <div className="w-2 h-6 bg-gradient-to-b from-red-500 to-pink-500 rounded"></div>
            Análise Detalhada por Período
          </CardTitle>
          <CardDescription>
            Dados organizados por {Object.entries(classificarPor).filter(([_, checked]) => checked).map(([key, _]) => key).join(', ')} com análise mensal
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-red-500 hover:bg-red-500">
                  <TableHead className="text-white font-bold">Descrição</TableHead>
                  {mesesDoAno.map(mes => (
                    <TableHead key={mes} className="text-white font-bold text-center">{mes}</TableHead>
                  ))}
                  <TableHead className="text-white font-bold text-center">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.dadosTabela?.map((item: any, index: number) => (
                  <React.Fragment key={item.id}>
                    <TableRow
                      className={`cursor-pointer hover:bg-red-50 ${index % 2 === 0 ? 'bg-red-100' : 'bg-white'}`}
                      onClick={() => toggleLinha(item.id)}
                    >
                      <TableCell className="font-medium flex items-center gap-2">
                        {item.children && item.children.length > 0 && (
                          <>
                            {linhasExpandidas.has(item.id) ? (
                              <ChevronDown className="h-4 w-4 text-red-600" />
                            ) : (
                              <ChevronRight className="h-4 w-4 text-red-600" />
                            )}
                          </>
                        )}
                        <div>
                          <div className="font-bold text-red-800">{item.nome}</div>
                          {item.subtitulo && (
                            <div className="text-xs text-gray-600">{item.subtitulo}</div>
                          )}
                        </div>
                      </TableCell>
                      {mesesDoAno.map(mes => (
                        <TableCell key={mes} className="text-center">
                          {item.faturamentoPorMes?.[mes] ? formatarMoeda(item.faturamentoPorMes[mes]) : '-'}
                        </TableCell>
                      ))}
                      <TableCell className="text-center font-bold text-red-700">
                        {formatarMoeda(item.total)}
                      </TableCell>
                    </TableRow>
                    {linhasExpandidas.has(item.id) && item.children?.map((child: any, childIndex: number) => (
                      <React.Fragment key={`${item.id}-${child.id}`}>
                        <TableRow
                          className={`cursor-pointer bg-red-50 border-l-4 border-l-red-300 ${child.children && child.children.length > 0 ? 'hover:bg-red-100' : ''}`}
                          onClick={child.children && child.children.length > 0 ? () => toggleLinha(`${item.id}-${child.id}`) : undefined}
                        >
                          <TableCell className="pl-8 text-sm text-gray-700 flex items-center gap-2">
                            {child.children && child.children.length > 0 && (
                              <>
                                {linhasExpandidas.has(`${item.id}-${child.id}`) ? (
                                  <ChevronDown className="h-3 w-3 text-red-600" />
                                ) : (
                                  <ChevronRight className="h-3 w-3 text-red-600" />
                                )}
                              </>
                            )}
                            <div>
                              <div className="font-medium">└ {child.nome}</div>
                              {child.subtitulo && (
                                <div className="text-xs text-gray-500">{child.subtitulo}</div>
                              )}
                            </div>
                          </TableCell>
                          {mesesDoAno.map(mes => (
                            <TableCell key={mes} className="text-center text-sm">
                              {child.faturamentoPorMes?.[mes] ? formatarMoeda(child.faturamentoPorMes[mes]) : '-'}
                            </TableCell>
                          ))}
                          <TableCell className="text-center font-medium text-sm">
                            {formatarMoeda(child.total)}
                          </TableCell>
                        </TableRow>
                        {linhasExpandidas.has(`${item.id}-${child.id}`) && child.children?.map((grandchild: any) => (
                          <TableRow key={`${item.id}-${child.id}-${grandchild.id}`} className="bg-red-25 border-l-4 border-l-red-200">
                            <TableCell className="pl-12 text-sm text-gray-600">
                              <div>
                                <div className="font-medium">└── {grandchild.nome}</div>
                                {grandchild.subtitulo && (
                                  <div className="text-xs text-gray-400">{grandchild.subtitulo}</div>
                                )}
                              </div>
                            </TableCell>
                            {mesesDoAno.map(mes => (
                              <TableCell key={mes} className="text-center text-sm">
                                {grandchild.faturamentoPorMes?.[mes] ? formatarMoeda(grandchild.faturamentoPorMes[mes]) : '-'}
                              </TableCell>
                            ))}
                            <TableCell className="text-center font-medium text-sm">
                              {formatarMoeda(grandchild.total)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </React.Fragment>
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

export default VendaPeriodo;
