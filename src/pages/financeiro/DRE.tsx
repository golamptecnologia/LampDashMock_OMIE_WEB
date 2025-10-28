
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, TrendingUp } from 'lucide-react';

const DRE = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          DRE
        </h2>
        <p className="text-muted-foreground mt-2">
          Demonstrativo de Resultado do Exercício
        </p>
      </div>

      <Card className="shadow-lg border-l-4 border-l-blue-500">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
          <CardTitle className="flex items-center gap-2">
            <div className="p-2 bg-blue-100 rounded-full">
              <TrendingUp className="h-5 w-5 text-blue-600" />
            </div>
            Dashboard - DRE
          </CardTitle>
          <CardDescription>
            Dados financeiros serão carregados do PostgreSQL
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[400px] flex items-center justify-center text-muted-foreground">
            <div className="text-center">
              <div className="p-4 bg-blue-100 rounded-full w-fit mx-auto mb-4">
                <BarChart3 className="h-16 w-16 text-blue-600" />
              </div>
              <p className="text-lg font-medium">Em desenvolvimento</p>
              <p className="text-sm">Conectar com banco PostgreSQL para exibir dados reais</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DRE;
