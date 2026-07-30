import { Employee } from "@/types";

const weekSchedule = {
  lunes: { start: "09:00", end: "18:00" },
  martes: { start: "09:00", end: "18:00" },
  miercoles: { start: "09:00", end: "18:00" },
  jueves: { start: "09:00", end: "18:00" },
  viernes: { start: "09:00", end: "18:00" },
  sabado: { start: "10:00", end: "15:00" },
  domingo: null,
};

export const employees: Employee[] = [
  {
    id: "emp-1",
    name: "Valentina Reyes",
    role: "Terapeuta Senior",
    color: "#8B5CF6",
    avatar: "VR",
    schedule: weekSchedule,
  },
  {
    id: "emp-2",
    name: "Sofia Mendoza",
    role: "Esteticista",
    color: "#EC4899",
    avatar: "SM",
    schedule: weekSchedule,
  },
  {
    id: "emp-3",
    name: "Camila Torres",
    role: "Masajista",
    color: "#06B6D4",
    avatar: "CT",
    schedule: weekSchedule,
  },
  {
    id: "emp-4",
    name: "Diego Herrera",
    role: "Fisioterapeuta",
    color: "#10B981",
    avatar: "DH",
    schedule: { ...weekSchedule, sabado: null },
  },
  {
    id: "emp-5",
    name: "Mariana Lopez",
    role: "Cosmetologa",
    color: "#F59E0B",
    avatar: "ML",
    schedule: weekSchedule,
  },
  {
    id: "emp-6",
    name: "Andrea Castillo",
    role: "Terapeuta Holistica",
    color: "#EF4444",
    avatar: "AC",
    schedule: { ...weekSchedule, lunes: null },
  },
];
