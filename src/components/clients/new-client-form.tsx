"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface NewClientFormProps {
  open: boolean;
  onClose: () => void;
}

export function NewClientForm({ open, onClose }: NewClientFormProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Registrar Cliente</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-sm mb-1.5 block">Nombre</Label>
              <Input placeholder="Nombre completo" />
            </div>
            <div>
              <Label className="text-sm mb-1.5 block">Telefono</Label>
              <Input placeholder="+52 55 1234 5678" />
            </div>
          </div>
          <div>
            <Label className="text-sm mb-1.5 block">Email</Label>
            <Input placeholder="correo@ejemplo.com" type="email" />
          </div>
          <div>
            <Label className="text-sm mb-1.5 block">Tipo de Piel</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="normal">Normal</SelectItem>
                <SelectItem value="seca">Seca</SelectItem>
                <SelectItem value="grasa">Grasa</SelectItem>
                <SelectItem value="mixta">Mixta</SelectItem>
                <SelectItem value="sensible">Sensible</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-sm mb-1.5 block">Alergias</Label>
            <Input placeholder="Separadas por coma..." />
          </div>
          <div>
            <Label className="text-sm mb-1.5 block">Notas Medicas</Label>
            <Textarea placeholder="Condiciones medicas relevantes..." />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1" onClick={onClose}>Cancelar</Button>
            <Button className="flex-1 bg-gold hover:bg-gold-dark text-white" onClick={onClose}>Guardar</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
