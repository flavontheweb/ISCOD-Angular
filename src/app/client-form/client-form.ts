import { Component, input, output, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Client } from '../models/client.model';

@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './client-form.html',
})
export class ClientForm {
  client = input.required<Client>();
  title = input('Modifier le client');
  saved = output<Client>();
  cancelled = output<void>();

  editedClient!: Client;

  constructor() {
    effect(() => {
      this.editedClient = { ...this.client() };
    });
  }

  save(): void {
    this.saved.emit({ ...this.editedClient });
  }

  cancel(): void {
    this.cancelled.emit();
  }
}
