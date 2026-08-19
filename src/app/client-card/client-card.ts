import { Component, input, output } from '@angular/core';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { Client } from '../models/client.model';
import { SatisfactionBadge } from '../../satisfaction-badge';

@Component({
  selector: 'app-client-card',
  standalone: true,
  imports: [DatePipe, CurrencyPipe, SatisfactionBadge],
  templateUrl: './client-card.html',
  styleUrl: './client-card.scss'
})
export class ClientCard {
  // --- Inputs ---
  // input.required() : obligatoire, le parent DOIT le fournir
  client = input.required<Client>();

  // input() avec valeur par defaut : optionnel
  isSelected = input(false);

  // --- Outputs ---
  // output() cree un emetteur d'evenements
  select = output<Client>();
  deleteRequest = output<Client>(); // emet le client complet (pour afficher le nom dans la modal)

  // Clic sur la card → emet le client vers le parent
  onSelect(): void {
    this.select.emit(this.client());
  }

  onCardKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.onSelect();
    }
  }

  // Clic sur supprimer → emet le client complet vers le parent
  onDelete(event: Event): void {
    event.stopPropagation(); // Empeche le clic de selectionner la card
    this.deleteRequest.emit(this.client());
  }

  // Couleur du CA selon le montant
  getRevenueClass(): string {
    const revenue = this.client().revenue;
    if (revenue >= 50000) return 'text-success fw-bold';
    if (revenue >= 10000) return 'text-warning fw-bold';
    return 'text-danger fw-bold';
  }
}
