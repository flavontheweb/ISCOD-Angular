import { Component, inject } from '@angular/core';
import { AlertService } from '../services/alert-service';

@Component({
  selector: 'app-alert',
  standalone: true,
  templateUrl: './alert.html',
})
export class Alert {
  alertService = inject(AlertService);
}
