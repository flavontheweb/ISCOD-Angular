import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-confirm-modal',
  standalone: true,
  templateUrl: './confirm-modal.html',
  styleUrl: './confirm-modal.scss'
})
export class ConfirmModal {
  title = input('Confirmation');
  visible = input(false);
  confirmed = output<void>();
  cancelled = output<void>();
}
