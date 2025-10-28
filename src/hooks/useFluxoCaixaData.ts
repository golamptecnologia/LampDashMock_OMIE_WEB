import { useState, useEffect } from 'react';
import { MockApiService } from '@/services/mockApiService';

interface FiltrosFluxoCaixa {
  ano: number;
  filial?: string;
}

interface FluxoCaixaMetricas {
  receita: number;
  despesa: number;
  resultadoFluxoCaixa: number;
  saldoAcumulado: number;
}

interface DadosPorMes {
  mes: string;
  receita: number;
  despesa: number;
  resultadoFluxoCaixa: number;
  saldoAcumulado: number;
}

interface DadosDetalhados {
  categoria: string;
  tipo: 'Receita' | 'Despesa' | 'Resultado Fluxo Caixa';
  valor: number;
  subcategorias?: Array<{
    descricao: string;
    valor: number;
    mes?: number;
  }>;
}

export const useFluxoCaixaData = (filtros?: FiltrosFluxoCaixa) => {
  const [metricas, setMetricas] = useState<FluxoCaixaMetricas>({
    receita: 0,
    despesa: 0,
    resultadoFluxoCaixa: 0,
    saldoAcumulado: 0
  });
  
  const [dadosPorMes, setDadosPorMes] = useState<DadosPorMes[]>([]);
  const [dadosDetalhados, setDadosDetalhados] = useState<DadosDetalhados[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        
        // Buscar dados das tabelas necessárias
        const [fluxoCaixa, categorias] = await Promise.all([
          MockApiService.getFFluxoCaixa(),
          MockApiService.getDCategorias()
        ]);

        console.log('FluxoCaixa data:', fluxoCaixa);
        console.log('Categorias data:', categorias);

        // Aplicar filtros
        let fluxoFiltrado = fluxoCaixa;
        
        if (filtros?.ano) {
          fluxoFiltrado = fluxoCaixa.filter(item => item.ano === filtros.ano);
        }

        // Calcular receitas e despesas
        const receitas = fluxoFiltrado.filter(item => {
          const categoria = categorias.find(c => c.codigo === item.codigo_categoria);
          return categoria?.tipo === 'Receita';
        });

        const despesas = fluxoFiltrado.filter(item => {
          const categoria = categorias.find(c => c.codigo === item.codigo_categoria);
          return categoria?.tipo === 'Despesa';
        });

        const totalReceita = receitas.reduce((acc, item) => {
          const valor = Number(item.valor);
          return acc + (isNaN(valor) ? 0 : valor);
        }, 0);
        
        const totalDespesa = Math.abs(despesas.reduce((acc, item) => {
          const valor = Number(item.valor);
          return acc + (isNaN(valor) ? 0 : valor);
        }, 0));
        
        const resultadoFluxoCaixa = totalReceita - totalDespesa;

        // Calcular saldo acumulado por mês
        const dadosMensais: DadosPorMes[] = [];
        let saldoAcumuladoAtual = 0;

        for (let mes = 1; mes <= 12; mes++) {
          const fluxoMes = fluxoFiltrado.filter(item => item.mes === mes);
          
          const receitaMes = fluxoMes
            .filter(item => {
              const categoria = categorias.find(c => c.codigo === item.codigo_categoria);
              return categoria?.tipo === 'Receita';
            })
            .reduce((acc, item) => {
              const valor = Number(item.valor);
              return acc + (isNaN(valor) ? 0 : valor);
            }, 0);

          const despesaMes = Math.abs(fluxoMes
            .filter(item => {
              const categoria = categorias.find(c => c.codigo === item.codigo_categoria);
              return categoria?.tipo === 'Despesa';
            })
            .reduce((acc, item) => {
              const valor = Number(item.valor);
              return acc + (isNaN(valor) ? 0 : valor);
            }, 0));

          const resultadoMes = receitaMes - despesaMes;
          saldoAcumuladoAtual += resultadoMes;

          if (receitaMes > 0 || despesaMes > 0) {
            const nomeMes = new Date(0, mes - 1).toLocaleDateString('pt-BR', { month: 'short' });
            dadosMensais.push({
              mes: nomeMes,
              receita: isNaN(receitaMes) ? 0 : receitaMes,
              despesa: isNaN(despesaMes) ? 0 : despesaMes,
              resultadoFluxoCaixa: isNaN(resultadoMes) ? 0 : resultadoMes,
              saldoAcumulado: isNaN(saldoAcumuladoAtual) ? 0 : saldoAcumuladoAtual
            });
          }
        }

        setMetricas({
          receita: totalReceita,
          despesa: totalDespesa,
          resultadoFluxoCaixa,
          saldoAcumulado: saldoAcumuladoAtual
        });

        setDadosPorMes(dadosMensais);
        console.log('Dados mensais para gráfico:', dadosMensais);

        // Agrupar por categoria para tabela detalhada
        const categoriasReceita = categorias.filter(c => c.tipo === 'Receita');
        const categoriasDespesa = categorias.filter(c => c.tipo === 'Despesa');

        const detalhes: DadosDetalhados[] = [];

        // Grupo Receitas
        const subcategoriasReceita = categoriasReceita.map(categoria => {
          const valorCategoria = fluxoFiltrado
            .filter(item => item.codigo_categoria === categoria.codigo)
            .reduce((acc, item) => {
              const valor = Number(item.valor);
              return acc + (isNaN(valor) ? 0 : valor);
            }, 0);
          
          return {
            descricao: categoria.descricao || '',
            valor: isNaN(valorCategoria) ? 0 : valorCategoria
          };
        }).filter(item => item.valor > 0);

        if (subcategoriasReceita.length > 0) {
          detalhes.push({
            categoria: 'Receita',
            tipo: 'Receita',
            valor: totalReceita,
            subcategorias: subcategoriasReceita
          });
        }

        // Grupo Despesas
        const subcategoriasDespesa = categoriasDespesa.map(categoria => {
          const valorCategoria = Math.abs(fluxoFiltrado
            .filter(item => item.codigo_categoria === categoria.codigo)
            .reduce((acc, item) => {
              const valor = Number(item.valor);
              return acc + (isNaN(valor) ? 0 : valor);
            }, 0));
          
          return {
            descricao: categoria.descricao || '',
            valor: isNaN(valorCategoria) ? 0 : valorCategoria
          };
        }).filter(item => item.valor > 0);

        if (subcategoriasDespesa.length > 0) {
          detalhes.push({
            categoria: 'Despesa',
            tipo: 'Despesa',
            valor: totalDespesa,
            subcategorias: subcategoriasDespesa
          });
        }

        // Resultado Final
        detalhes.push({
          categoria: 'Resultado Fluxo Caixa',
          tipo: 'Resultado Fluxo Caixa',
          valor: resultadoFluxoCaixa
        });

        setDadosDetalhados(detalhes);

      } catch (error) {
        console.error('Erro ao carregar dados de fluxo de caixa:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [filtros]);

  return {
    metricas,
    dadosPorMes,
    dadosDetalhados,
    isLoading
  };
};