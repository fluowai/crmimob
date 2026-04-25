import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Type, 
  Image as ImageIcon, 
  Square, 
  MousePointer2, 
  Smartphone, 
  Monitor, 
  Tablet,
  ChevronLeft,
  ChevronRight,
  Save,
  Rocket
} from 'lucide-react';
import { cn } from '../lib/utils';

const blocks = [
  { id: 'hero', icon: ImageIcon, label: 'Hero Section' },
  { id: 'grid', icon: Square, label: 'Lista Imóveis' },
  { id: 'contact', icon: Type, label: 'Formulário' },
];

export default function Builder() {
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [device, setDevice] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');

  return (
    <div className="h-full flex flex-col -m-8">
      {/* Builder Header */}
      <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button className="text-slate-400 hover:text-slate-900 transition-colors">
            <ChevronLeft size={20} />
          </button>
          <div>
            <h2 className="font-bold text-sm">Site Institucional - V1</h2>
            <p className="text-[10px] text-emerald-500 font-bold uppercase">Publicado</p>
          </div>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-lg">
          {(['desktop', 'tablet', 'mobile'] as const).map(d => (
            <button
              key={d}
              onClick={() => setDevice(d)}
              className={cn(
                "p-1.5 rounded transition-all",
                device === d ? "bg-white shadow-sm text-brand-primary" : "text-slate-400 hover:text-slate-600"
              )}
            >
              {d === 'desktop' && <Monitor size={16} />}
              {d === 'tablet' && <Tablet size={16} />}
              {d === 'mobile' && <Smartphone size={16} />}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-200 transition-colors">
            <Save size={14} />
            Salvar Rascunho
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-brand-primary text-white rounded-lg text-xs font-bold hover:opacity-90 transition-opacity shadow-lg shadow-brand-primary/20">
            <Rocket size={14} />
            Publicar
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Blocks */}
        <aside className="w-16 bg-white border-r border-slate-200 flex flex-col items-center py-6 gap-6">
          <button className="p-2 bg-brand-primary/10 text-brand-primary rounded-lg">
            <MousePointer2 size={20} />
          </button>
          <div className="w-8 h-px bg-slate-100" />
          {blocks.map(block => (
            <div key={block.id} className="flex flex-col items-center gap-1 group cursor-grab">
              <div className="p-2 text-slate-400 group-hover:text-slate-900 transition-colors">
                <block.icon size={20} />
              </div>
              <span className="text-[8px] font-bold text-slate-400 group-hover:text-slate-900 transition-colors uppercase whitespace-nowrap">
                {block.label.split(' ')[0]}
              </span>
            </div>
          ))}
        </aside>

        {/* Canvas */}
        <main className="flex-1 bg-slate-100 overflow-y-auto p-12 transition-all">
          <motion.div 
            layout
            className={cn(
              "mx-auto bg-white shadow-2xl rounded-xl min-h-full overflow-hidden transition-all border border-slate-200",
              device === 'desktop' ? "w-full max-w-5xl" : 
              device === 'tablet' ? "w-[768px]" : "w-[375px]"
            )}
          >
            {/* Mock Landing Page Content */}
            <div className="h-20 bg-white border-b border-slate-50 px-8 flex items-center justify-between">
              <div className="w-24 h-8 bg-slate-100 rounded animate-pulse" />
              <div className="flex gap-4">
                <div className="w-16 h-4 bg-slate-100 rounded" />
                <div className="w-16 h-4 bg-slate-100 rounded" />
                <div className="w-10 h-4 bg-slate-100 rounded" />
              </div>
            </div>
            
            <div className="p-20 text-center space-y-6">
              <h1 className="text-5xl font-black tracking-tight text-slate-900 max-w-2xl mx-auto leading-tight italic">
                Sua Casa no Campo Começa Aqui.
              </h1>
              <p className="text-slate-500 text-lg max-w-lg mx-auto">
                Explore os melhores imóveis rurais e urbanos com a confiança da AgroImóveis.
              </p>
              <div className="flex justify-center gap-4 pt-8">
                <div className="px-8 py-4 bg-brand-primary rounded-full shadow-lg shadow-brand-primary/30" />
                <div className="px-8 py-4 bg-slate-100 rounded-full" />
              </div>
            </div>

            <div className="p-20 bg-slate-50">
               <div className="grid grid-cols-3 gap-6">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-64 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col p-4 gap-4">
                       <div className="w-full h-32 bg-slate-100 rounded-lg" />
                       <div className="flex-1 space-y-2">
                          <div className="w-full h-4 bg-slate-100 rounded" />
                          <div className="w-2/3 h-4 bg-slate-100 rounded" />
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          </motion.div>
        </main>

        {/* Properties Sidebar */}
        <aside className="w-72 bg-white border-l border-slate-200 p-6 flex flex-col gap-6">
          <h3 className="font-bold text-sm text-slate-400 uppercase tracking-widest">Configuração</h3>
          
          <div className="space-y-4">
             <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Título da Página</label>
                <input type="text" defaultValue="Site Institucional" className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm" />
             </div>

             <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Cor Primária</label>
                <div className="flex gap-2">
                  <div className="w-8 h-8 rounded-full bg-brand-primary border-2 border-white shadow-sm" />
                  <div className="w-8 h-8 rounded-full bg-emerald-500" />
                  <div className="w-8 h-8 rounded-full bg-amber-500" />
                  <div className="w-8 h-8 rounded-full bg-slate-900" />
                </div>
             </div>

             <div className="space-y-2 pt-6">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Domínio Ativo</label>
                <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-xs font-mono text-slate-500">
                  agroimoveis.com.br
                </div>
             </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
