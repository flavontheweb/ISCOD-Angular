import { Injectable, signal } from '@angular/core';
import { AlertItem } from '../models/alert-item.model';

@Injectable({ providedIn: 'root' })
export class AlertService {
  alerts = signal<AlertItem[]>([]);

  success(message: string): void { this.add('success', message); }
  warning(message: string): void { this.add('warning', message); }
  error(message: string): void   { this.add('danger', message); }

  dismiss(id: number): void {
    this.alerts.update(alerts => alerts.filter(a => a.id !== id));
  }

  private add(type: AlertItem['type'], message: string): void {
    const id = Date.now();
    this.alerts.update(alerts => [...alerts, { id, type, message }]);
    setTimeout(() => this.dismiss(id), 20000); // auto-dismiss apres 20s
  }
}
