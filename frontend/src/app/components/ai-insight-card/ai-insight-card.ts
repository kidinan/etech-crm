import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ai-insight-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ai-insight-card.html',
  styleUrl: './ai-insight-card.css'
})
export class AiInsightCardComponent {
  @Input() insight: any;
}