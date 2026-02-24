export interface AIInsight {
  id: number;
  title: string;
  analysis: string;
  priority: 'high' | 'medium' | 'low';
  generatedAt: Date;
}