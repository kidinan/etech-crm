import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AiService {
  private AI_URL = 'http://localhost:8000/ai';
  constructor(private readonly http: HttpClient) {}

  askSales(message: string, contactId: number) {
    return this.http.post<any>(`${this.AI_URL}/sales`, { message, contactId });
  }

  askSupport(query: string) {
    return this.http.post<any>(`${this.AI_URL}/support`, { prompt: query });
  }
}