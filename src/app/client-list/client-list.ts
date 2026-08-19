import { Component, signal, computed, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ClientService } from '../services/client-service';
import { ClientCard } from '../client-card/client-card';
import { ClientForm } from '../client-form/client-form';
import { ConfirmModal } from '../confirm-modal/confirm-modal';
import { Client } from '../models/client.model';

const EMPTY_CLIENT: Omit<Client, 'createdAt'> = {
  id: 0,
  name: '',
  email: '',
  status: 'prospect',
  satisfaction: 'neutral',
  revenue: 0
};

@Component({
  selector: 'app-client-list',
  standalone: true,
  imports: [ClientCard, ClientForm, ConfirmModal, CurrencyPipe],
  templateUrl: './client-list.html',
  styleUrl: './client-list.scss'
})
export class ClientList {
  // --- Injection du service ---
  // inject() : pas besoin de constructeur
  clientService = inject(ClientService);

  // --- State local ---
  selectedClient = signal<Client | null>(null);
  newClient = signal<Client | null>(null);
  searchTerm = signal('');
  clientToDelete = signal<Client | null>(null);

  // --- Computed : filtre base sur les donnees du service ---
  filteredClients = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const clients = this.clientService.getClients()();
    if (!term) return clients;
    return clients.filter(c =>
      c.name.toLowerCase().includes(term) ||
      c.email.toLowerCase().includes(term)
    );
  });

  // --- Actions : delegue au service ---
  selectClient(client: Client): void {
    this.selectedClient.set(client);
  }

  startAdd(): void {
    this.newClient.set({ ...EMPTY_CLIENT, createdAt: new Date() });
    this.selectedClient.set(null);
  }

  onAddSave(client: Client): void {
    this.clientService.addClient(client);
    this.newClient.set(null);
  }

  onAddCancel(): void {
    this.newClient.set(null);
  }

  onSave(updated: Client): void {
    this.clientService.updateClient(updated.id, updated);
    this.selectedClient.set(updated);
  }

  onCancelEdit(): void {
    this.selectedClient.set(null);
  }

  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm.set(value);
  }

  onDeleteRequest(client: Client): void {
    this.clientToDelete.set(client);
  }

  confirmDelete(): void {
    const client = this.clientToDelete();
    if (client) {
      this.clientService.deleteClient(client.id);
      if (this.selectedClient()?.id === client.id) {
        this.selectedClient.set(null);
      }
    }
    this.clientToDelete.set(null);
  }
}
