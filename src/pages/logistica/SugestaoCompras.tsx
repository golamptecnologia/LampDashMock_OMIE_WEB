
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { BarChart3, ShoppingCart, Package, TrendingUp, AlertTriangle, Search } from 'lucide-react';
import { useSugestaoComprasData } from '@/hooks/useSugestaoComprasData';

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

const SugestaoCompras = () => {
  const [mesesCompra, setMesesCompra] = useState(2);
  const [filtroNome, setFiltroNome] = useState('');
  const { somaQtdeProdutos, giroMensalPorAno, estoquePorFornecedor, sugestaoProdutos, isLoading } = useSugestaoComprasData(mesesCompra);

  // Filtrar produtos por nome ou código
  const produtosFiltrados = sugestaoProdutos.filter(produto => 
    produto.codigo.toLowerCase().includes(filtroNome.toLowerCase()) ||
    produto.descricao.toLowerCase().includes(filtroNome.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Sugestão de Compras
          </h2>
          <p className="text-muted-foreground mt-2">
            Carregando dados...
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

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Sugestão de Compras
        </h2>
        <p className="text-muted-foreground mt-2">
          Sugestões inteligentes para reposição de estoque
        </p>
      </div>

      {/* Card de Métricas Gerais */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="shadow-lg border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">SOMA QTD PRODUTOS</CardTitle>
            <Package className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {formatNumber(somaQtdeProdutos)}
            </div>
            <p className="text-xs text-muted-foreground">
              Total de produtos vendidos
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">PRODUTOS COM SUGESTÃO</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {formatNumber(produtosFiltrados.length)}
            </div>
            <p className="text-xs text-muted-foreground">
              Produtos que precisam reposição
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Giro Mensal por Ano */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="p-2 bg-blue-100 rounded-full">
                <BarChart3 className="h-5 w-5 text-blue-600" />
              </div>
              Giro Mensal por Ano
            </CardTitle>
            <CardDescription>
              Quantidade de produtos vendidos por mês
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="max-h-[400px] overflow-y-auto">
              {giroMensalPorAno.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Ano</TableHead>
                      <TableHead>Jan</TableHead>
                      <TableHead>Fev</TableHead>
                      <TableHead>Mar</TableHead>
                      <TableHead>Abr</TableHead>
                      <TableHead>Mai</TableHead>
                      <TableHead>Jun</TableHead>
                      <TableHead>Jul</TableHead>
                      <TableHead>Ago</TableHead>
                      <TableHead>Set</TableHead>
                      <TableHead>Out</TableHead>
                      <TableHead>Nov</TableHead>
                      <TableHead>Dez</TableHead>
                      <TableHead>Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {giroMensalPorAno.map((giro, idx) => (
                      <TableRow key={idx}>
                        <TableCell className="font-medium">{giro.ano}</TableCell>
                        <TableCell>{formatNumber(giro.jan)}</TableCell>
                        <TableCell>{formatNumber(giro.fev)}</TableCell>
                        <TableCell>{formatNumber(giro.mar)}</TableCell>
                        <TableCell>{formatNumber(giro.abr)}</TableCell>
                        <TableCell>{formatNumber(giro.mai)}</TableCell>
                        <TableCell>{formatNumber(giro.jun)}</TableCell>
                        <TableCell>{formatNumber(giro.jul)}</TableCell>
                        <TableCell>{formatNumber(giro.ago)}</TableCell>
                        <TableCell>{formatNumber(giro.set)}</TableCell>
                        <TableCell>{formatNumber(giro.out)}</TableCell>
                        <TableCell>{formatNumber(giro.nov)}</TableCell>
                        <TableCell>{formatNumber(giro.dez)}</TableCell>
                        <TableCell className="font-bold">{formatNumber(giro.total)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  Nenhum dado de giro disponível
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Estoque por Fornecedor */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="p-2 bg-green-100 rounded-full">
                <Package className="h-5 w-5 text-green-600" />
              </div>
              Estoque por Fornecedor
            </CardTitle>
            <CardDescription>
              Valor do estoque agrupado por fornecedor
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="max-h-[400px] overflow-y-auto">
              {estoquePorFornecedor.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fornecedor</TableHead>
                      <TableHead className="text-right">Valor</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {estoquePorFornecedor.map((item, idx) => (
                      <TableRow key={idx}>
                        <TableCell className="font-medium">{item.fornecedor}</TableCell>
                        <TableCell className="text-right font-mono">
                          {formatCurrency(item.valor)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  Nenhum dado de estoque por fornecedor disponível
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabela de Sugestão de Compras */}
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-indigo-100 rounded-full">
                <ShoppingCart className="h-5 w-5 text-indigo-600" />
              </div>
              <div>
                <CardTitle>Sugestão de Compras</CardTitle>
                <CardDescription>
                  Produtos que precisam de reposição baseado na média de giro e cobertura desejada
                </CardDescription>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4 text-gray-500" />
                <Input
                  placeholder="Buscar por código ou nome..."
                  value={filtroNome}
                  onChange={(e) => setFiltroNome(e.target.value)}
                  className="w-64"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Meses de Compra:</span>
                <Select value={mesesCompra.toString()} onValueChange={(value) => setMesesCompra(Number(value))}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 24 }, (_, i) => i + 1).map((mes) => (
                      <SelectItem key={mes} value={mes.toString()}>
                        {mes} {mes === 1 ? 'Mês' : 'Meses'}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {produtosFiltrados.length > 0 ? (
            <>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Código</TableHead>
                      <TableHead>Descrição</TableHead>
                      <TableHead className="text-right">Estoque Total</TableHead>
                      <TableHead className="text-right">Média Giro Mensal</TableHead>
                      <TableHead className="text-right">Quantidade Sugerida</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {produtosFiltrados.map((produto, idx) => (
                      <TableRow key={idx} className="hover:bg-muted/50">
                        <TableCell className="font-mono text-sm">{produto.codigo}</TableCell>
                        <TableCell className="max-w-[300px] truncate">{produto.descricao}</TableCell>
                        <TableCell className="text-right font-mono">
                          {formatNumber(produto.estoqueTotal)}
                        </TableCell>
                        <TableCell className="text-right font-mono">
                          {formatNumber(Math.round(produto.mediaGiro * 100) / 100)}
                        </TableCell>
                        <TableCell className="text-right font-mono font-bold text-indigo-600">
                          {formatNumber(Math.round(produto.quantidadeSugerida))}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              
              {/* Totais */}
              <div className="mt-4 pt-4 border-t">
                <div className="flex justify-end">
                  <div className="grid grid-cols-2 gap-8 text-sm">
                    <div className="text-right">
                      <div className="font-medium">Total Estoque:</div>
                      <div className="font-mono">
                        {formatNumber(produtosFiltrados.reduce((sum, item) => sum + item.estoqueTotal, 0))}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">Total Sugerido:</div>
                      <div className="font-mono text-indigo-600">
                        {formatNumber(Math.round(produtosFiltrados.reduce((sum, item) => sum + item.quantidadeSugerida, 0)))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center text-muted-foreground py-12">
              <AlertTriangle className="h-16 w-16 mx-auto mb-4 text-gray-400" />
              <h3 className="text-lg font-medium mb-2">
                {filtroNome ? 'Nenhum produto encontrado' : 'Nenhuma sugestão de compra'}
              </h3>
              <p className="text-sm">
                {filtroNome 
                  ? `Não foram encontrados produtos com "${filtroNome}" no código ou nome.`
                  : `Não foram encontrados produtos que precisam de reposição para ${mesesCompra} meses de cobertura.`
                }
              </p>
              <p className="text-xs mt-2">
                {filtroNome 
                  ? 'Tente ajustar o termo de busca.'
                  : 'Tente ajustar o filtro de meses de compra ou verifique se há dados suficientes.'
                }
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default SugestaoCompras;
