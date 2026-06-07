export type Compensation =
  | 'Paid'
  | 'Unpaid'
  | 'Equity'
  | 'Paid + Equity'
  | 'Co-Founder'
  | 'Open To Discuss';

export type LookingFor =
  | 'Developer'
  | 'Designer'
  | 'Co-Founder'
  | 'Investor'
  | 'Marketer'
  | 'Other';

export interface BuilderProfile {
  id: string;
  user_id: string;
  name: string;
  age: number | null;
  location: string | null;
  linkedin: string | null;
  building: string | null;
  looking_for: LookingFor | null;
  compensation: Compensation | null;
  about: string | null;
  avatar_url: string | null;
  created_at: string;
}
