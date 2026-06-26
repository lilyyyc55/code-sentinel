export interface Finding {
  name: string;
  owasp_category: string | null;
  severity: 'low' | 'medium' | 'high';
  explanation: string;
  fix: string;
}