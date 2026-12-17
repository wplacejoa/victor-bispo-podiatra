import { format } from "date-fns";
import { z } from "zod";

import { CLINIC, SERVICES } from "./clinic";

// Appointment start times: every hour from 09h00, last one ending at closing time (18h00).
export const TIME_SLOTS = [
  "09h00",
  "10h00",
  "11h00",
  "12h00",
  "13h00",
  "14h00",
  "15h00",
  "16h00",
  "17h00",
] as const;

const SERVICE_NAMES: readonly string[] = SERVICES.map((s) => s.name);
const SLOTS: readonly string[] = TIME_SLOTS;

export const bookingSchema = z.object({
  service: z.string().refine((v) => SERVICE_NAMES.includes(v), "Escolha o tipo de atendimento."),
  date: z.custom<Date>(
    (v) => v instanceof Date && !Number.isNaN(v.getTime()),
    "Escolha a data desejada.",
  ),
  time: z.string().refine((v) => SLOTS.includes(v), "Escolha um horário."),
  name: z
    .string()
    .trim()
    .min(2, "Informe seu nome.")
    .max(80, "O nome deve ter no máximo 80 caracteres."),
  note: z.string().trim().max(300, "A observação deve ter no máximo 300 caracteres."),
});

export type BookingData = z.infer<typeof bookingSchema>;

export function buildBookingMessage(data: BookingData): string {
  const day = format(data.date, "dd/MM/yyyy");
  const base = `Olá, Victor! Gostaria de agendar um atendimento de ${data.service} para o dia ${day} às ${data.time}. Meu nome é ${data.name}.`;
  return data.note ? `${base} Observação: ${data.note}` : base;
}

export function buildWhatsAppBookingUrl(data: BookingData): string {
  return `${CLINIC.whatsappUrl}?text=${encodeURIComponent(buildBookingMessage(data))}`;
}
