import { Component, input } from '@angular/core';

@Component({
  selector: 'app-satisfaction-badge',
  standalone: true,
  template: `
    @switch (satisfaction()) {
      @case ('satisfied') {
        <span class="badge bg-success">😊 Satisfait</span>
      }
      @case ('neutral') {
        <span class="badge bg-secondary">😐 Neutre</span>
      }
      @case ('dissatisfied') {
        <span class="badge bg-danger">😞 Insatisfait</span>
      }
    }
  `,
  styles: `
    :host {
      display: inline-block;
      line-height: 1;
    }
  `,
})
export class SatisfactionBadge {
  satisfaction = input.required<'satisfied' | 'neutral' | 'dissatisfied'>();
}
