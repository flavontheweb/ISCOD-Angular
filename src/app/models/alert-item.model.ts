export interface AlertItem {
  id: number;
  type: 'success' | 'warning' | 'danger' | 'info';
  message: string;
}
