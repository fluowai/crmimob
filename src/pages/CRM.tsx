import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Lead } from '../types';
import { formatCurrency, cn } from '../lib/utils';
import { Plus, Search, MoreHorizontal, MessageSquare } from 'lucide-react';

const statuses = [
  { id: 'new', label: 'Novo Lead', color: 'bg-blue-500' },
  { id: 'contacted', label: 'Em Contato', color: 'bg-amber-500' },
  { id: 'visit', label: 'Visita Agendada', color: 'bg-purple-500' },
  { id: 'proposal', label: 'Proposta', color: 'bg-indigo-500' },
  { id: 'won', label: 'Fechado', color: 'bg-emerald-500' },
];

export default function CRM() {
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    fetch('/api/leads')
      .then(res => res.json())
      .then(data => setLeads(data));
  }, []);

  const getLeadsByStatus = (status: string) => leads.filter(l => l.status === status);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="h-full flex flex-col"
    >
      <header className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">CRM de Leads</h2>
          <p className="text-slate-500 mt-1">Gerencie seu funil de vendas com facilidade.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar lead..." 
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
            <Plus size={18} />
            Novo Lead
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-6 h-full min-w-max">
          {statuses.map(status => (
            <div key={status.id} className="kanban-column w-80">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                  <div className={cn("w-2 h-2 rounded-full", status.color)} />
                  <span className="font-semibold text-slate-700 text-sm">{status.label}</span>
                  <span className="bg-slate-200 text-slate-600 px-2 py-0.5 rounded text-[10px] font-bold">
                    {getLeadsByStatus(status.id).length}
                  </span>
                </div>
                <button className="text-slate-400 hover:text-slate-600">
                  <MoreHorizontal size={16} />
                </button>
              </div>

              <div className="flex flex-col gap-3 overflow-y-auto pr-1">
                {getLeadsByStatus(status.id).map(lead => (
                  <motion.div 
                    key={lead.id} 
                    layoutId={lead.id}
                    className="kanban-card"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-slate-800 text-sm">{lead.name}</h4>
                      <MessageSquare size={14} className="text-slate-300" />
                    </div>
                    <p className="text-xs text-slate-500 mb-4 truncate">{lead.interest}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-brand-primary">{formatCurrency(lead.value)}</span>
                      <div className="flex -space-x-2">
                         {[1, 2].map(i => (
                           <div key={i} className="w-6 h-6 rounded-full bg-slate-200 border-2 border-white overflow-hidden">
                             <img src={`https://i.pravatar.cc/150?u=${lead.id}${i}`} alt="Avatar" />
                           </div>
                         ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
                
                {getLeadsByStatus(status.id).length === 0 && (
                  <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-slate-200 rounded-lg text-slate-400">
                    <p className="text-xs">Arraste leads aqui</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
