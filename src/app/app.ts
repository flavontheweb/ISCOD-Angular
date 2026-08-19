import { Component, signal } from '@angular/core';
import { ClientList } from './client-list/client-list';
import { Footer } from './footer/footer';
import { Header } from './header/header';
import { Alert } from './alert/alert';

@Component({
  selector: 'app-root',
  imports: [ClientList, Footer, Header, Alert],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('client-manager');
}
