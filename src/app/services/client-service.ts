import { Injectable, inject, signal, computed } from '@angular/core';
import { Client, MOCK_CLIENTS } from '../models/client.model';
import { LogService } from './log-service';
import { AlertService } from './alert-service';

@Injectable({
  providedIn: 'root' // Singleton
})
export class ClientService {
  // --- Injection de dependances ---
  // inject() : injection moderne (pas de constructeur)
  private logService = inject(LogService);
  private alertService = inject(AlertService);

  // --- Donnees reactives ---
  private clients = signal<Client[]>(MOCK_CLIENTS);

  // --- Computed signals (derives) ---
  readonly activeCount = computed(() =>
    this.clients().filter(c => c.status === 'active').length
  );

  readonly totalRevenue = computed(() =>
    this.clients().reduce((sum, c) => sum + c.revenue, 0)
  );

  // --- Lecture ---
  getClients() {
    return this.clients;
  }

  getClientById(id: number): Client | undefined {
    return this.clients().find(c => c.id === id);
  }

  // --- CRUD ---
  addClient(client: Omit<Client, 'id'>): void {
    const newId = Math.max(...this.clients().map(c => c.id), 0) + 1;
    const newClient: Client = { ...client, id: newId };
    this.clients.update(clients => [...clients, newClient]);
    this.logService.log(`Client ajoute : ${newClient.name} (id: ${newClient.id})`);
    this.alertService.success(`Client ${newClient.name} ajoute`);
  }

  deleteClient(id: number): void {
    const client = this.getClientById(id);
    this.clients.update(clients => clients.filter(c => c.id !== id));
    this.logService.log(`Client supprime : ${client?.name ?? 'inconnu'} (id: ${id})`);
    this.alertService.success(`Client ${client?.name ?? ''} supprime`);
  }

  updateClient(id: number, updates: Partial<Client>): void {
    this.clients.update(clients =>
      clients.map(c => c.id === id ? { ...c, ...updates } : c)
    );
    this.logService.log(`Client mis a jour : id ${id}`);
    this.alertService.success('Client mis a jour');
  }

}
