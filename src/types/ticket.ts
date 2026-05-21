export interface TicketLineItem {
  type: "service" | "addon" | "product";
  name: string;
  quantity: number;
  unit_price: number;
  total: number;
}

export interface TicketPayment {
  method: "efectivo" | "tarjeta" | "transferencia";
  amount: number;
}

export interface Ticket {
  id: string;
  appointment_id: string;
  line_items: TicketLineItem[];
  payments: TicketPayment[];
  subtotal: number;
  tax: number;
  total: number;
  created_at: string;
}
