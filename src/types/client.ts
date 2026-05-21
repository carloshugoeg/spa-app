export interface Client {
  id: string;
  name: string;
  phone: string;
  email: string;
  skin_type: string;
  allergies: string[];
  medical_notes: string;
  formula_history: FormulaEntry[];
  ltv: number;
  no_show_count: number;
  last_visit: string;
  created_at: string;
}

export interface FormulaEntry {
  date: string;
  service: string;
  formula: string;
  notes: string;
}
