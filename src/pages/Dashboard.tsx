import { motion } from 'motion/react';
import { useTenant } from '../context/TenantContext';
import { 
  Users, 
  TrendingUp, 
  Home, 
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Trees,
  Truck,
  Droplets
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { formatCurrency, cn } from '../lib/utils';

const data = [
  { name: 'Jan', leads: 40, sales: 24 },
  { name: 'Fev', leads: 30, sales: 13 },
  { name: 'Mar', leads: 20, sales: 98 },
  { name: 'Abr', leads: 27, sales: 39 },
  { name: 'Mai', leads: 18, sales: 48 },
  { name: 'Jun', leads: 23, sales: 38 },
];

const StatsCard = ({ title, value, icon: Icon, trend, trendValue }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-slate-50 rounded-xl text-brand-primary">
        <Icon size={24} />
      </div>
      <div className={cn(
        "flex items-center text-xs font-semibold px-2 py-1 rounded-full",
        trend === 'up' ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
      )}>
        {trend === 'up' ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
        {trendValue}
      </div>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold mt-1">{value}</p>
  </div>
);


export default function Dashboard() {
  const tenant = useTenant();
  const isRural = tenant?.tenantType === 'rural';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-7xl mx-auto space-y-8"
    >
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">
            Dashboard {isRural ? 'Rural' : 'Urbano'}
          </h2>
          <p className="text-slate-500 mt-1">
            {isRural ? 'Gerencie suas fazendas e glebas.' : 'Gestão ágil para imóveis urbanos.'}
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
            Exportar PDF
          </button>
          <button className="px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
            {isRural ? 'Nova Captação Rural' : 'Novo Imóvel'}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Novos Leads" 
          value="124" 
          icon={Users} 
          trend="up" 
          trendValue="+12%" 
        />
        <StatsCard 
          title={isRural ? "Hectares Negociados" : "Vendas do Mês"} 
          value={isRural ? "1,240 ha" : "R$ 4.2M"} 
          icon={isRural ? Trees : DollarSign} 
          trend="up" 
          trendValue="+8.4%" 
        />
        <StatsCard 
          title={isRural ? "Recursos Hídricos" : "Ticket Médio"} 
          value={isRural ? "85%" : "R$ 840k"} 
          icon={isRural ? Droplets : TrendingUp} 
          trend="down" 
          trendValue="-2.1%" 
        />
        <StatsCard 
          title={isRural ? "Maquinário Ativo" : "Imóveis Ativos"} 
          value={isRural ? "42" : "1,420"} 
          icon={isRural ? Truck : Home} 
          trend="up" 
          trendValue="+5%" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold mb-6">Performance de Vendas</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--brand-primary)" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="var(--brand-primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="sales" stroke="var(--brand-primary)" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold mb-6">Conversão de Leads</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="leads" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="sales" fill="var(--brand-primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
