import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CrmService } from '../../services/crm';
import { AIInsight } from '../../models/ai.model';
import { AiInsightCardComponent } from '../../components/ai-insight-card/ai-insight-card';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, AiInsightCardComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  insights: AIInsight[] = [];
  constructor(private crm: CrmService) {}
  ngOnInit() {
    this.crm.getInsights().subscribe(data => this.insights = data);
  }
}