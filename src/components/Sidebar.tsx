import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Home, 
  Wand2, 
  MessageSquareText, 
  Settings,
  Building2
} from 'lucide-react';
import { useTenant } from '../context/TenantContext';
import { cn } from '../lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Users, label: 'CRM Leads', path: '/crm' },
  { icon: Home, label: 'Imóveis', path: '/imoveis' },
  { icon: Wand2, label: 'Builder', path: '/builder' },
  { icon: MessageSquareText, label: 'Agente IA', path: '/ia' },
];

export default function Sidebar() {
  const tenant = useTenant();

  return (
    <div className="w-64 bg-white border-r border-slate-200 h-full flex flex-col">
      <div className="p-6 flex items-center gap-3 border-b border-slate-50">
        <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white">
          <Building2 size={24} />
        </div>
        <div className="flex flex-col">
          <h1 className="font-bold text-lg leading-tight tracking-tight">Imobzy</h1>
          <span className="text-xs text-slate-500 font-medium">{tenant?.name}</span>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium",
              isActive 
                ? "bg-brand-primary/10 text-brand-primary" 
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            <item.icon size={20} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <button className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
          <Settings size={20} />
          Configurações
        </button>
      </div>
    </div>
  );
}
