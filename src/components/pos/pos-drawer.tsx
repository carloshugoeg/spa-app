"use client";

import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Appointment } from "@/types";
import { AppointmentSummary } from "./appointment-summary";
import { LineItems } from "./line-items";
import { ProductAdder } from "./product-adder";
import { PaymentSection, PaymentLine } from "./payment-section";
import { TotalsDisplay } from "./totals-display";
import { ReceiptPreview } from "./receipt-preview";
import { Receipt } from "lucide-react";

interface POSDrawerProps {
  appointment: Appointment | null;
  open: boolean;
  onClose: () => void;
}

export function POSDrawer({ appointment, open, onClose }: POSDrawerProps) {
  const [extraProducts, setExtraProducts] = useState<{ name: string; price: number; quantity: number }[]>([]);
  const [payments, setPayments] = useState<PaymentLine[]>([{ method: "efectivo", amount: "" }]);
  const [tab, setTab] = useState("cobro");

  if (!appointment) return null;

  const servicesTotal = appointment.items.reduce(
    (sum, item) => sum + item.price_snapshot + item.add_ons.reduce((s, ao) => s + ao.price_snapshot, 0),
    0
  );
  const productsTotal = extraProducts.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const subtotal = servicesTotal + productsTotal;
  const total = subtotal + Math.round(subtotal * 0.16);

  const handleAddProduct = (product: { name: string; price: number; quantity: number }) => {
    const existing = extraProducts.find((p) => p.name === product.name);
    if (existing) {
      setExtraProducts(extraProducts.map((p) => (p.name === product.name ? { ...p, quantity: p.quantity + 1 } : p)));
    } else {
      setExtraProducts([...extraProducts, product]);
    }
  };

  const handleClose = () => {
    setExtraProducts([]);
    setPayments([{ method: "efectivo", amount: "" }]);
    setTab("cobro");
    onClose();
  };

  return (
    <Sheet open={open} onOpenChange={handleClose}>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="text-lg">Punto de Venta</SheetTitle>
        </SheetHeader>

        <div className="mt-4 space-y-4">
          <AppointmentSummary appointment={appointment} />

          <Separator />

          <Tabs value={tab} onValueChange={setTab}>
            <TabsList className="w-full">
              <TabsTrigger value="cobro" className="flex-1">Cobro</TabsTrigger>
              <TabsTrigger value="recibo" className="flex-1">
                <Receipt className="w-4 h-4 mr-1.5" />
                Recibo
              </TabsTrigger>
            </TabsList>

            <TabsContent value="cobro" className="space-y-4 mt-4">
              <LineItems appointment={appointment} extraProducts={extraProducts} />
              <ProductAdder onAdd={handleAddProduct} />
              <Separator />
              <TotalsDisplay subtotal={subtotal} />
              <Separator />
              <PaymentSection payments={payments} onChange={setPayments} total={total} />
              <Button className="w-full bg-gold hover:bg-gold-dark text-white h-12 text-base font-semibold" onClick={handleClose}>
                Cobrar {formatMXNInline(total)}
              </Button>
            </TabsContent>

            <TabsContent value="recibo" className="mt-4">
              <ReceiptPreview appointment={appointment} extraProducts={extraProducts} />
            </TabsContent>
          </Tabs>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function formatMXNInline(amount: number): string {
  return new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount);
}
