"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ServiceList } from "./service-list";
import { AddonList } from "./addon-list";
import { ComboDetail } from "./combo-detail";

export function ServicesTabs() {
  return (
    <Tabs defaultValue="servicios">
      <TabsList>
        <TabsTrigger value="servicios">Servicios Base</TabsTrigger>
        <TabsTrigger value="addons">Add-ons</TabsTrigger>
        <TabsTrigger value="combos">Combos</TabsTrigger>
      </TabsList>
      <TabsContent value="servicios" className="mt-4">
        <ServiceList />
      </TabsContent>
      <TabsContent value="addons" className="mt-4">
        <AddonList />
      </TabsContent>
      <TabsContent value="combos" className="mt-4">
        <ComboDetail />
      </TabsContent>
    </Tabs>
  );
}
