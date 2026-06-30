export type Session = {
  id: number;
  swap_request_id: number;
  scheduled_at: string;
  location_or_link: string;
  notes?: string;
  created_at?: string;
};
