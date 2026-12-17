import { describe, expect, it } from "vitest";

import { TIME_SLOTS, bookingSchema, buildBookingMessage, buildWhatsAppBookingUrl } from "@/lib/booking";

const valid = {
  service: "Pé diabético",
  date: new Date(2027, 0, 5),
  time: "14h00",
  name: "Maria Souza",
  note: "",
};

describe("booking message", () => {
  it("fills the WhatsApp message with service, date, time and name", () => {
    expect(buildBookingMessage(valid)).toBe(
      "Olá, Victor! Gostaria de agendar um atendimento de Pé diabético para o dia 05/01/2027 às 14h00. Meu nome é Maria Souza.",
    );
  });

  it("opens Victor's WhatsApp number with the encoded message", () => {
    const url = buildWhatsAppBookingUrl(valid);
    expect(url.startsWith("https://wa.me/5541998147095?text=Ol%C3%A1%2C%20Victor!%20Gostaria")).toBe(
      true,
    );
    expect(decodeURIComponent(url.split("?text=")[1] ?? "")).toBe(buildBookingMessage(valid));
  });

  it("appends the optional note", () => {
    expect(buildBookingMessage({ ...valid, note: "Sou diabética" })).toMatch(
      /Meu nome é Maria Souza\. Observação: Sou diabética$/,
    );
  });

  it("offers times from 09h00 within the 18h00 closing time", () => {
    expect(TIME_SLOTS[0]).toBe("09h00");
    expect(TIME_SLOTS.at(-1)).toBe("17h00");
  });

  it("rejects a missing name, service, date or an unknown time", () => {
    expect(bookingSchema.safeParse({ ...valid, name: " " }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...valid, service: "" }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...valid, date: undefined }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...valid, time: "20h00" }).success).toBe(false);
    expect(bookingSchema.safeParse(valid).success).toBe(true);
  });
});
