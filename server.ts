import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  // Mock Tenant Data
  const tenants = {
    "default": { id: "default", name: "Imobzy Urbano", primaryColor: "#2563eb", tenantType: "urbano" },
    "rural-solutions": { id: "rural-solutions", name: "AgroImóveis Rural", primaryColor: "#166534", tenantType: "rural" }
  };

  app.get("/api/tenant", (req, res) => {
    const host = req.headers.host || "";
    // Simplified tenant detection for demo
    const tenantId = host.includes("rural") ? "rural-solutions" : "default";
    res.json(tenants[tenantId as keyof typeof tenants]);
  });

  // Mock CRM Data
  const leads = [
    { id: "1", name: "João Silva", email: "joao@email.com", status: "new", value: 150000, interest: "Casa em Condomínio" },
    { id: "2", name: "Maria Garcia", email: "maria@email.com", status: "contacted", value: 850000, interest: "Apartamento Centro" },
    { id: "3", name: "Pedro Olveira", email: "pedro@email.com", status: "visit", value: 2500000, interest: "Fazenda 200ha" },
  ];

  app.get("/api/leads", (req, res) => {
    res.json(leads);
  });

  // Mock Properties
  const properties = [
    { id: "p1", title: "Apartamento Luxo Jardins", price: 1200000, type: "venda", category: "urbano", image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop" },
    { id: "p2", title: "Fazenda Sol Poente", price: 5000000, type: "venda", category: "rural", area: "150 ha", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&auto=format&fit=crop" },
    { id: "p3", title: "Loteamento Nova Era - Quadra A", price: 85000, type: "venda", category: "loteamento", status: "disponível", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&auto=format&fit=crop" },
  ];

  app.get("/api/properties", (req, res) => {
    res.json(properties);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
