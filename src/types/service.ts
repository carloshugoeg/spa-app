export interface Service {
  id: string;
  name: string;
  category: string;
  duration: number;
  price: number;
  requires_resource: boolean;
  resource_type?: string;
}

export interface AddOn {
  id: string;
  name: string;
  price: number;
  extra_duration: number;
}

export interface Combo {
  id: string;
  name: string;
  services: string[];
  total_duration: number;
  original_price: number;
  combo_price: number;
}
