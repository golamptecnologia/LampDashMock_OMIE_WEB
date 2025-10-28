import { useState, useEffect } from 'react';
import { MockApiService } from '@/services/mockApiService';

interface FiltrosContasReceber {
  ano: number;
  mes: number;
  filial?: string;
}

interface ContasReceberMetricas {
  valorRecebido: number;
  titulosAtraso: number;
  valorAReceber: number;
  inadimplencia: number;
}

interface DadosPorMes {
  mes: string;
  aReceber: number;
  recebidos: number;
}

interface DadosPorTipoCobranca {
  tipo: string;
  valor: number;
}

interface DadosDetalhados {
  data_emissao: string;
  aReceber: number;
  recebidos: number;
  numero_documento_fiscal: string;
  descricao: string;
  nome_fantasia: string;
  numero_documento: string;
  codigo_tipo_documento: string;
}

export const useContasReceberData = (filtros?: FiltrosContasReceber) => {
  const [metricas, setMetricas] = useState<ContasReceberMetricas>({
    valorRecebido: 0,
    titulosAtraso: 0,
    valorAReceber: 0,
    inadimplencia: 0
  });
  
  const [dadosPorMes, setDadosPorMes] = useState<DadosPorMes[]>([]);
  const [dadosPorTipoCobranca, setDadosPorTipoCobranca] = useState<DadosPorTipoCobranca[]>([]);
  const [dadosDetalhados, setDadosDetalhados] = useState<DadosDetalhados[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        
        // Buscar dados das tabelas necessárias
        const [contasReceber, clientes, categorias, filiais] = await Promise.all([
          MockApiService.getFContasReceber(),
          MockApiService.getDClientes(),
          MockApiService.getDCategorias(),
          MockApiService.getDFiliais()
        ]);

        // Aplicar filtros
        let contasFiltradas = contasReceber;
        
        if (filtros) {
          contasFiltradas = contasReceber.filter(conta => {
            if (!conta.data_emissao) return false;
            
            const dataConta = new Date(conta.data_emissao);
            const anoFiltro = filtros.ano;
            const mesFiltro = filtros.mes;
            
            // Filtro por ano e mês
            if (dataConta.getFullYear() !== anoFiltro || dataConta.getMonth() + 1 !== mesFiltro) {
              return false;
            }

            // Filtro por filial (se especificado)
            if (filtros.filial && filtros.filial !== 'todas') {
              const cliente = clientes.find(c => c.codigo_cliente_omie === String(conta.codigo_cliente_fornecedor));
              if (!cliente || cliente.cidade !== filtros.filial) {
                return false;
              }
            }

            return true;
          });
        }

        // Calcular métricas
        const valorRecebido = contasFiltradas
          .filter(conta => conta.status_titulo === 'RECEBIDO')
          .reduce((acc, conta) => acc + (conta.valor || 0), 0);

        const titulosVencidos = contasFiltradas.filter(conta => 
          conta.status_titulo !== 'RECEBIDO' && 
          conta.data_vencimento && 
          new Date(conta.data_vencimento) < new Date()
        ).length;

        const valorAReceber = contasFiltradas
          .filter(conta => conta.status_titulo !== 'RECEBIDO')
          .reduce((acc, conta) => acc + (conta.valor || 0), 0);

        const inadimplencia = contasFiltradas
          .filter(conta => conta.status_titulo === 'VENCIDO')
          .reduce((acc, conta) => acc + (conta.valor || 0), 0);

        setMetricas({
          valorRecebido,
          titulosAtraso: titulosVencidos,
          valorAReceber,
          inadimplencia
        });

        // Dados por mês - usar dados já filtrados
        const dadosMensais = [];
        const diasNoMes = new Date(filtros?.ano || new Date().getFullYear(), filtros?.mes || new Date().getMonth() + 1, 0).getDate();
        
        for (let dia = 1; dia <= diasNoMes; dia++) {
          const contasDia = contasFiltradas.filter(conta => {
            if (!conta.data_emissao) return false;
            const dataConta = new Date(conta.data_emissao);
            return dataConta.getDate() === dia;
          });

          const aReceber = contasDia
            .filter(conta => conta.status_titulo !== 'RECEBIDO')
            .reduce((acc, conta) => acc + (conta.valor || 0), 0);

          const recebidos = contasDia
            .filter(conta => conta.status_titulo === 'RECEBIDO')
            .reduce((acc, conta) => acc + (conta.valor || 0), 0);

          if (aReceber > 0 || recebidos > 0) {
            dadosMensais.push({ 
              mes: `Dia ${dia}`, 
              aReceber, 
              recebidos 
            });
          }
        }

        setDadosPorMes(dadosMensais);

        // Dados por tipo de cobrança
        const tiposCobranca = contasFiltradas.reduce((acc, conta) => {
          const tipo = conta.codigo_tipo_documento || 'Outros';
          if (!acc[tipo]) acc[tipo] = 0;
          if (conta.status_titulo !== 'RECEBIDO') {
            acc[tipo] += conta.valor || 0;
          }
          return acc;
        }, {} as Record<string, number>);

        setDadosPorTipoCobranca(
          Object.entries(tiposCobranca).map(([tipo, valor]) => ({ tipo, valor: valor as number }))
        );

        // Dados detalhados
        const detalhados = contasFiltradas.map(conta => {
          const cliente = clientes.find(c => c.codigo_cliente_omie === String(conta.codigo_cliente_fornecedor));
          const categoria = categorias.find(c => c.codigo === conta.codigo_categoria);

          const aReceber = conta.status_titulo !== 'RECEBIDO' ? (conta.valor || 0) : 0;
          const recebidos = conta.status_titulo === 'RECEBIDO' ? (conta.valor || 0) : 0;

          return {
            data_emissao: conta.data_emissao || '',
            aReceber,
            recebidos,
            numero_documento_fiscal: conta.numero_documento_fiscal || '',
            descricao: categoria?.descricao || '',
            nome_fantasia: cliente?.nome_fantasia || '',
            numero_documento: conta.numero_documento || '',
            codigo_tipo_documento: conta.codigo_tipo_documento || ''
          };
        });

        setDadosDetalhados(detalhados);

      } catch (error) {
        console.error('Erro ao carregar dados de contas a receber:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [filtros]);

  return {
    metricas,
    dadosPorMes,
    dadosPorTipoCobranca,
    dadosDetalhados,
    isLoading
  };
};