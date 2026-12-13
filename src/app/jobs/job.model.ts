// Modèle d'offre aligné sur le backend (JobOfferResponse dans lesworks_backend)

export type SalaryType = 'DAILY' | 'PER_TASK' | 'MONTHLY';

export interface ClientSummary {
  id: number;
  firstName?: string;
  lastName?: string;
}

export interface Job {
  id: number;
  title: string;
  description: string;
  location?: string;
  category?: string;
  companyName?: string;       // facultatif (cf. maquette)
  salaryAmount?: number;
  salaryType?: SalaryType;
  currency?: string;
  contractTypes?: string[];   // ex : CDI, CDD, Stage, Freelance
  workSchedules?: string[];   // ex : Temps plein, Temps partiel
  positionsCount?: number;    // nombre de jobists recherchés
  createdAt?: string;         // date de publication (ISO)
  client?: ClientSummary;
}

/** Données envoyées au backend pour créer / modifier une offre (JobOfferRequest). */
export type JobRequest = Omit<Job, 'id' | 'createdAt' | 'client'>;

export const SALARY_TYPE_LABELS: Record<SalaryType, string> = {
  DAILY: 'par jour',
  PER_TASK: 'à la tâche',
  MONTHLY: 'par mois',
};
