"use client";

import { Client } from "@/types";
import { AllergyBanner } from "@/components/shared/allergy-banner";

interface MedicalAlertProps {
  client: Client;
}

export function MedicalAlert({ client }: MedicalAlertProps) {
  if (client.allergies.length === 0 && !client.medical_notes) return null;

  return (
    <AllergyBanner
      allergies={client.allergies}
      medicalNotes={client.medical_notes}
    />
  );
}
