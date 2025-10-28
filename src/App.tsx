
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Configuracoes from "./pages/Configuracoes";
import Usuarios from "./pages/Usuarios";
import DashboardLayout from "./components/layout/DashboardLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import NotFound from "./pages/NotFound";

// Comercial
import VendaDiaVendedor from "./pages/comercial/VendaDiaVendedor";
import VendaFornecedor from "./pages/comercial/VendaFornecedor";
import VendaCliente from "./pages/comercial/VendaCliente";
import MapaVendas from "./pages/comercial/MapaVendas";
import RealMeta from "./pages/comercial/RealMeta";
import VendaPeriodo from "./pages/comercial/VendaPeriodo";

// Logística
import Estoque from "./pages/logistica/Estoque";
import SugestaoCompras from "./pages/logistica/SugestaoCompras";
import CurvaABC from "./pages/logistica/CurvaABC";

// Financeiro
import ContasPagar from "./pages/financeiro/ContasPagar";
import ContasReceber from "./pages/financeiro/ContasReceber";
import FluxoCaixa from "./pages/financeiro/FluxoCaixa";
import DRE from "./pages/financeiro/DRE";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          
          {/* Protected Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardLayout>
                <Dashboard />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/configuracoes" element={
            <ProtectedRoute>
              <DashboardLayout>
                <Configuracoes />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          <Route path="/usuarios" element={
            <ProtectedRoute>
              <DashboardLayout>
                <Usuarios />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          {/* Comercial Routes */}
          <Route path="/comercial/venda-dia-vendedor" element={
            <ProtectedRoute>
              <DashboardLayout>
                <VendaDiaVendedor />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/comercial/venda-fornecedor" element={
            <ProtectedRoute>
              <DashboardLayout>
                <VendaFornecedor />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/comercial/venda-cliente" element={
            <ProtectedRoute>
              <DashboardLayout>
                <VendaCliente />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/comercial/mapa-vendas" element={
            <ProtectedRoute>
              <DashboardLayout>
                <MapaVendas />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/comercial/real-meta" element={
            <ProtectedRoute>
              <DashboardLayout>
                <RealMeta />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/comercial/venda-periodo" element={
            <ProtectedRoute>
              <DashboardLayout>
                <VendaPeriodo />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          {/* Logística Routes */}
          <Route path="/logistica/estoque" element={
            <ProtectedRoute>
              <DashboardLayout>
                <Estoque />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/logistica/sugestao-compras" element={
            <ProtectedRoute>
              <DashboardLayout>
                <SugestaoCompras />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/logistica/curva-abc" element={
            <ProtectedRoute>
              <DashboardLayout>
                <CurvaABC />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          {/* Financeiro Routes */}
          <Route path="/financeiro/contas-pagar" element={
            <ProtectedRoute>
              <DashboardLayout>
                <ContasPagar />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/financeiro/contas-receber" element={
            <ProtectedRoute>
              <DashboardLayout>
                <ContasReceber />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/financeiro/fluxo-caixa" element={
            <ProtectedRoute>
              <DashboardLayout>
                <FluxoCaixa />
              </DashboardLayout>
            </ProtectedRoute>
          } />
          <Route path="/financeiro/dre" element={
            <ProtectedRoute>
              <DashboardLayout>
                <DRE />
              </DashboardLayout>
            </ProtectedRoute>
          } />

          {/* 404 Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
