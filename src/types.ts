export type PropertyType = 'urbano' | 'rural' | 'loteamento';

export interface Tenant {
  id: string;
  name: string;
  primaryColor: string;
  logo?: string;
  tenantType: 'urbano' | 'rural';
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  status: 'new' | 'contacted' | 'visit' | 'proposal' | 'won' | 'lost';
  value: number;
  interest: string;
}

export interface Property {
  id: string;
  title: string;
  price: number;
  type: 'venda' | 'aluguel';
  category: PropertyType;
  area?: string;
  location?: string;
  image: string;
  status?: string;
}
