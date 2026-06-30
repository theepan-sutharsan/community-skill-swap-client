export type SwapRequest = {
  id: number;
  sender_id: number;
  receiver_id: number;
  sender_name?: string;
  receiver_name?: string;
  message?: string;
  status: "pending" | "accepted" | "declined";
  created_at?: string;
};
