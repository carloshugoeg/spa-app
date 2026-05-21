export type AppointmentStatus = "confirmada" | "en_curso" | "completada" | "cancelada" | "no_show";
export type PaymentStatus = "pendiente" | "pagado" | "parcial";

export interface AppointmentItem {
  service_id: string;
  service_name: string;
  duration: number;
  price_snapshot: number;
  add_ons: { id: string; name: string; price_snapshot: number; extra_duration: number }[];
}

export interface Appointment {
  id: string;
  client_id: string;
  client_name: string;
  employee_id: string;
  resource_id: string;
  date: string;
  start_time: string;
  end_time: string;
  items: AppointmentItem[];
  status: AppointmentStatus;
  payment_status: PaymentStatus;
  total_amount: number;
  notes: string;
}
