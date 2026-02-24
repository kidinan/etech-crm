export interface Deal {
  id?: number;
  dealName: string;
  contactId: number;
  value: number;
  stage: string;
  probability: number;
}