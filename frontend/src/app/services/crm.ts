import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Contact } from '../models/contact.model';
import { Deal } from '../models/deal.model';
import { AIInsight } from '../models/ai.model';

@Injectable({ providedIn: 'root' })
export class CrmService {
  private API_URL = 'http://localhost:8080/api';
  constructor(private readonly http: HttpClient) {}

  getContacts() { return this.http.get<Contact[]>(`${this.API_URL}/contacts`); }
  addContact(contact: Contact) { return this.http.post(`${this.API_URL}/contacts`, contact); }
  getDeals() { return this.http.get<Deal[]>(`${this.API_URL}/deals`); }
  getInsights() { return this.http.get<AIInsight[]>(`${this.API_URL}/insights`); }
  
  getHistory(contactId: number) { 
    return this.http.get<any[]>(`${this.API_URL}/ai/history/${contactId}`); 
  }
}