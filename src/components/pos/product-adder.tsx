"use client";

import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { products } from "@/data/products";
import { formatMXN } from "@/lib/constants";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

interface ProductAdderProps {
  onAdd: (product: { name: string; price: number; quantity: number }) => void;
}

export function ProductAdder({ onAdd }: ProductAdderProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="w-full">
          <Plus className="w-4 h-4 mr-1.5" />
          Agregar Producto
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 p-2" align="start">
        <div className="relative mb-2">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-warm-gray" />
          <Input
            placeholder="Buscar producto..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 h-8 text-sm"
          />
        </div>
        <div className="max-h-48 overflow-y-auto space-y-0.5">
          {filtered.map((prod) => (
            <button
              key={prod.id}
              className="w-full flex justify-between items-center p-2 rounded-md hover:bg-cream text-left"
              onClick={() => {
                onAdd({ name: prod.name, price: prod.price, quantity: 1 });
                setOpen(false);
                setSearch("");
              }}
            >
              <div>
                <p className="text-sm text-charcoal">{prod.name}</p>
                <p className="text-[10px] text-warm-gray">Stock: {prod.stock}</p>
              </div>
              <span className="text-sm font-medium text-charcoal">{formatMXN(prod.price)}</span>
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
