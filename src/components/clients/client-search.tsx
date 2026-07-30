"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface ClientSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function ClientSearch({ value, onChange }: ClientSearchProps) {
  return (
    <div className="relative w-full max-w-sm">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
      <Input
        placeholder="Buscar por nombre, telefono o email..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-10 bg-white"
      />
    </div>
  );
}
