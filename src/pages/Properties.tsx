import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Property, PropertyType } from '../types';
import { formatCurrency, cn } from '../lib/utils';
import { 
  Plus, 
  MapPin, 
  Maximize2, 
  Filter,
  Grid,
  List
} from 'lucide-react';

export default function Properties() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [activeCategory, setActiveCategory] = useState<PropertyType | 'all'>('all');

  useEffect(() => {
    fetch('/api/properties')
      .then(res => res.json())
      .then(data => setProperties(data));
  }, []);

  const filteredProperties = activeCategory === 'all' 
    ? properties 
    : properties.filter(p => p.category === activeCategory);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="max-w-7xl mx-auto space-y-8"
    >
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Gestão de Imóveis</h2>
          <p className="text-slate-500 mt-1">Controle total do seu inventário urbano e rural.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
            <Filter size={18} />
            Filtros Avançados
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-brand-primary text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
            <Plus size={18} />
            Adicionar Imóvel
          </button>
        </div>
      </header>

      <div className="flex justify-between items-center bg-white p-2 rounded-xl shadow-sm border border-slate-100">
        <div className="flex gap-2">
          {(['all', 'urbano', 'rural', 'loteamento'] as const).map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-1.5 rounded-lg text-sm font-medium transition-all capitalize",
                activeCategory === cat 
                  ? "bg-brand-primary text-white shadow-md shadow-brand-primary/20" 
                  : "text-slate-500 hover:bg-slate-50"
              )}
            >
              {cat === 'all' ? 'Todos' : cat}
            </button>
          ))}
        </div>
        <div className="flex gap-1 bg-slate-50 p-1 rounded-lg">
          <button className="p-1.5 bg-white shadow-sm rounded text-brand-primary">
            <Grid size={18} />
          </button>
          <button className="p-1.5 text-slate-400 hover:text-slate-600">
            <List size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProperties.map((property) => (
          <motion.div
            key={property.id}
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all"
          >
            <div className="relative h-64 overflow-hidden">
              <img 
                src={property.image} 
                alt={property.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-800">
                {property.category}
              </div>
              <div className="absolute bottom-4 right-4 bg-brand-primary px-4 py-1.5 rounded-lg text-white font-bold">
                {formatCurrency(property.price)}
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="font-bold text-lg mb-2 line-clamp-1 group-hover:text-brand-primary transition-colors">
                {property.title}
              </h3>
              <div className="flex items-center gap-4 text-slate-500 text-sm mb-6">
                <div className="flex items-center gap-1">
                  <MapPin size={16} />
                  <span>Jardins, SP</span>
                </div>
                {property.area && (
                  <div className="flex items-center gap-1">
                    <Maximize2 size={16} />
                    <span>{property.area}</span>
                  </div>
                )}
              </div>
              
              <div className="flex gap-2">
                <button className="flex-1 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors">
                  Ver Detalhes
                </button>
                <button className="px-4 py-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors">
                  Editar
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
