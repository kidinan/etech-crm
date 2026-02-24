import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CrmService } from '../../services/crm';
import { Deal } from '../../models/deal.model';

@Component({
  selector: 'app-deals',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './deals.html',
  styleUrl: './deals.css'
})
export class DealsComponent implements OnInit {
  deals: Deal[] = [];
  stages = ['Lead', 'Qualified', 'Proposal', 'Negotiation', 'Closed Won'];

  constructor(private crm: CrmService) {}

  ngOnInit() {
    this.crm.getDeals().subscribe(data => this.deals = data);
  }

  getDealsByStage(stage: string) {
    return this.deals.filter(d => d.stage === stage);
  }
}