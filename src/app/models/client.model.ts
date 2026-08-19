// Modele de donnees pour un client
export interface Client {
  id: number;
  name: string;
  email: string;
  status: 'active' | 'inactive' | 'prospect';
  satisfaction: 'satisfied' | 'neutral' | 'dissatisfied';
  revenue: number;
  createdAt: Date;
}

// Donnees de test (mock)
export const MOCK_CLIENTS: Client[] = [
  {
    id: 1,
    name: 'Acme Corp',
    email: 'contact@acme.com',
    status: 'active',
    satisfaction: 'satisfied',
    revenue: 52000,
    createdAt: new Date('2024-01-15')
  },
  {
    id: 2,
    name: 'Globex Inc',
    email: 'info@globex.com',
    status: 'active',
    satisfaction: 'neutral',
    revenue: 34500,
    createdAt: new Date('2024-03-22')
  },
  {
    id: 3,
    name: 'Initech',
    email: 'hello@initech.com',
    status: 'inactive',
    satisfaction: 'dissatisfied',
    revenue: 12000,
    createdAt: new Date('2023-11-08')
  },
  {
    id: 4,
    name: 'Umbrella Ltd',
    email: 'sales@umbrella.com',
    status: 'prospect',
    satisfaction: 'satisfied',
    revenue: 0,
    createdAt: new Date('2024-06-01')
  },
  {
    id: 5,
    name: 'Wayne Enterprises',
    email: 'bruce@wayne.com',
    status: 'active',
    satisfaction: 'neutral',
    revenue: 98000,
    createdAt: new Date('2024-02-14')
  }
];
