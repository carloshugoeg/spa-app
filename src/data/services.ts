import { Service, AddOn, Combo } from "@/types";

export const services: Service[] = [
  { id: "svc-1", name: "Masaje Relajante", category: "Masajes", duration: 60, price: 1200, requires_resource: true, resource_type: "room" },
  { id: "svc-2", name: "Masaje Deportivo", category: "Masajes", duration: 60, price: 1400, requires_resource: true, resource_type: "room" },
  { id: "svc-3", name: "Masaje con Piedras Calientes", category: "Masajes", duration: 75, price: 1600, requires_resource: true, resource_type: "room" },
  { id: "svc-4", name: "Facial Hidratante", category: "Faciales", duration: 45, price: 950, requires_resource: true, resource_type: "room" },
  { id: "svc-5", name: "Facial Anti-Edad", category: "Faciales", duration: 60, price: 1500, requires_resource: true, resource_type: "room" },
  { id: "svc-6", name: "Limpieza Facial Profunda", category: "Faciales", duration: 50, price: 850, requires_resource: true, resource_type: "room" },
  { id: "svc-7", name: "Depilacion Laser", category: "Depilacion", duration: 30, price: 800, requires_resource: true, resource_type: "equipment" },
  { id: "svc-8", name: "Tratamiento Corporal Reductivo", category: "Corporales", duration: 60, price: 1300, requires_resource: true, resource_type: "room" },
  { id: "svc-9", name: "Exfoliacion Corporal", category: "Corporales", duration: 45, price: 900, requires_resource: true, resource_type: "room" },
  { id: "svc-10", name: "Manicure Spa", category: "Manos y Pies", duration: 45, price: 450, requires_resource: false },
  { id: "svc-11", name: "Pedicure Spa", category: "Manos y Pies", duration: 50, price: 550, requires_resource: false },
  { id: "svc-12", name: "Aromaterapia", category: "Terapias", duration: 60, price: 1800, requires_resource: true, resource_type: "room" },
];

export const addOns: AddOn[] = [
  { id: "ao-1", name: "Piedras Calientes", price: 300, extra_duration: 15 },
  { id: "ao-2", name: "Aceite de Argan", price: 200, extra_duration: 0 },
  { id: "ao-3", name: "Mascarilla de Oro", price: 500, extra_duration: 10 },
  { id: "ao-4", name: "Exfoliacion Extra", price: 250, extra_duration: 15 },
  { id: "ao-5", name: "Colageno Facial", price: 400, extra_duration: 10 },
  { id: "ao-6", name: "Envoltura de Algas", price: 350, extra_duration: 20 },
];

export const combos: Combo[] = [
  {
    id: "cmb-1",
    name: "Dia de Spa Completo",
    services: ["svc-1", "svc-4", "svc-10"],
    total_duration: 150,
    original_price: 2600,
    combo_price: 2200,
  },
  {
    id: "cmb-2",
    name: "Ritual de Relajacion",
    services: ["svc-3", "svc-12"],
    total_duration: 135,
    original_price: 3400,
    combo_price: 2900,
  },
  {
    id: "cmb-3",
    name: "Belleza Express",
    services: ["svc-6", "svc-10", "svc-11"],
    total_duration: 145,
    original_price: 1850,
    combo_price: 1500,
  },
];
