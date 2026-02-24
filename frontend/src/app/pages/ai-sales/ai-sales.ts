import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CrmService } from '../../services/crm';
import { AiService } from '../../services/ai';

@Component({
  selector: 'app-ai-sales',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ai-sales.html',
  styleUrl: './ai-sales.css'
})
export class AiSalesComponent implements OnInit {
  contacts: any[] = [];
  selectedContact: any = null;
  history: any[] = [];
  userInput: string = '';

  constructor(private crm: CrmService, private ai: AiService) {}

  ngOnInit() {
    this.crm.getContacts().subscribe(data => this.contacts = data);
  }

  selectContact(c: any) {
    this.selectedContact = c;
    this.crm.getHistory(c.id).subscribe(data => this.history = data);
  }

  sendMessage() {
    if (!this.userInput || !this.selectedContact) return;
    const msg = this.userInput;
    this.userInput = '';
    
    // Call Python LLM
    this.ai.askSales(msg, this.selectedContact.id).subscribe(res => {
      this.selectContact(this.selectedContact); // Refresh list
    });
  }
}