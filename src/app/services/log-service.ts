import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root' // Singleton : une seule instance pour toute l'app
})
export class LogService {

  log(message: string): void {
    console.log(`[LOG] ${new Date().toLocaleTimeString()} — ${message}`);
  }

  warn(message: string): void {
    console.warn(`[WARN] ${new Date().toLocaleTimeString()} — ${message}`);
  }

  error(message: string): void {
    console.error(`[ERROR] ${new Date().toLocaleTimeString()} — ${message}`);
  }
}
