import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Tenant } from './types';
import { TenantContext } from './context/TenantContext';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import CRM from './pages/CRM';
import Properties from './pages/Properties';
import Builder from './pages/Builder';
import AIChat from './pages/AIChat';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [tenant, setTenant] = useState<Tenant | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/tenant')
      .then(res => res.json())
      .then(data => {
        setTenant(data);
        document.documentElement.style.setProperty('--brand-primary', data.primaryColor);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-white">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
          className="w-10 h-10 border-4 border-brand-primary border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <TenantContext.Provider value={tenant}>
      <BrowserRouter>
        <div className="flex h-screen overflow-hidden bg-slate-50">
          <Sidebar />
          <main className="flex-1 overflow-y-auto relative p-8">
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/crm" element={<CRM />} />
                <Route path="/imoveis" element={<Properties />} />
                <Route path="/builder" element={<Builder />} />
                <Route path="/ia" element={<AIChat />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </AnimatePresence>
          </main>
        </div>
      </BrowserRouter>
    </TenantContext.Provider>
  );
}
