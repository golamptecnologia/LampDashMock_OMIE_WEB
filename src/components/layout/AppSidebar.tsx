
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, User, Settings, LogOut, BarChart3, Package, DollarSign, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const menuData = [
  {
    title: "Comercial",
    icon: BarChart3,
    items: [
      { title: "Venda Dia Vendedor", url: "/comercial/venda-dia-vendedor" },
      { title: "Venda Fornecedor", url: "/comercial/venda-fornecedor" },
      { title: "Venda Cliente", url: "/comercial/venda-cliente" },
      { title: "Mapa de Vendas", url: "/comercial/mapa-vendas" },
      { title: "Real x Meta", url: "/comercial/real-meta" },
      { title: "Venda Por Período", url: "/comercial/venda-periodo" },
    ],
  },
  {
    title: "Logística",
    icon: Package,
    items: [
      { title: "Estoque", url: "/logistica/estoque" },
      { title: "Sugestão de Compras", url: "/logistica/sugestao-compras" },
      { title: "Curva ABC", url: "/logistica/curva-abc" },
    ],
  },
  {
    title: "Financeiro",
    icon: DollarSign,
    items: [
      { title: "Contas a Pagar", url: "/financeiro/contas-pagar" },
      { title: "Contas a Receber", url: "/financeiro/contas-receber" },
      { title: "Fluxo de Caixa", url: "/financeiro/fluxo-caixa" },
      { title: "DRE", url: "/financeiro/dre" },
    ],
  },
];

export function AppSidebar() {
  const navigate = useNavigate();
  const [openGroups, setOpenGroups] = useState<string[]>([]);
  
  const user = JSON.parse(localStorage.getItem('lampDashUser') || '{}');

  const toggleGroup = (groupTitle: string) => {
    setOpenGroups(prev => 
      prev.includes(groupTitle) 
        ? prev.filter(g => g !== groupTitle)
        : [...prev, groupTitle]
    );
  };

  const handleLogout = () => {
    localStorage.removeItem('lampDashUser');
    navigate('/');
  };

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-border">
        <div className="flex items-center gap-2 px-4 py-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-sm font-bold text-white">LD</span>
          </div>
          <span className="font-bold text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            LampDash
          </span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={() => navigate('/dashboard')}>
                  <BarChart3 className="w-4 h-4" />
                  <span>Visão Geral</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {menuData.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>
              <SidebarMenuButton 
                onClick={() => toggleGroup(group.title)}
                className="w-full justify-between"
              >
                <div className="flex items-center gap-2">
                  <group.icon className="w-4 h-4" />
                  <span>{group.title}</span>
                </div>
                <ChevronDown 
                  className={`w-4 h-4 transition-transform ${
                    openGroups.includes(group.title) ? 'rotate-180' : ''
                  }`} 
                />
              </SidebarMenuButton>
            </SidebarGroupLabel>
            {openGroups.includes(group.title) && (
              <SidebarGroupContent>
                <SidebarMenuSub>
                  {group.items.map((item) => (
                    <SidebarMenuSubItem key={item.title}>
                      <SidebarMenuSubButton onClick={() => navigate(item.url)}>
                        {item.title}
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </SidebarGroupContent>
            )}
          </SidebarGroup>
        ))}

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={() => navigate('/usuarios')}>
                  <Users className="w-4 h-4" />
                  <span>Usuários</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton className="w-full">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-sm font-medium truncate">
                        {user.name || 'Usuário'}
                      </span>
                      <span className="text-xs text-muted-foreground truncate">
                        {user.email || 'email@exemplo.com'}
                      </span>
                    </div>
                  </div>
                  <ChevronDown className="w-4 h-4 ml-auto" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem onClick={() => navigate('/configuracoes')}>
                  <Settings className="w-4 h-4 mr-2" />
                  Configurações
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="w-4 w-4 mr-2" />
                  Sair
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
