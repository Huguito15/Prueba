import { describe, expect, it } from "vitest";
import { bookingRequestSchema } from "@/modules/booking/schema";

const validBooking = {
  consultType: "online",
  date: "2026-09-01",
  time: "10:00",
  firstName: "Laura",
  lastName: "Ponce",
  email: "laura@example.com",
  phone: "600123123",
};

describe("bookingRequestSchema", () => {
  it("acepta una reserva válida", () => {
    expect(bookingRequestSchema.safeParse(validBooking).success).toBe(true);
  });

  it("rechaza un tipo de consulta inexistente", () => {
    const result = bookingRequestSchema.safeParse({ ...validBooking, consultType: "no-existe" });
    expect(result.success).toBe(false);
  });

  it("rechaza un formato de fecha no válido", () => {
    const result = bookingRequestSchema.safeParse({ ...validBooking, date: "01-09-2026" });
    expect(result.success).toBe(false);
  });

  it("rechaza un formato de hora no válido", () => {
    const result = bookingRequestSchema.safeParse({ ...validBooking, time: "10h00" });
    expect(result.success).toBe(false);
  });

  it("rechaza un correo electrónico no válido", () => {
    const result = bookingRequestSchema.safeParse({ ...validBooking, email: "no-valido" });
    expect(result.success).toBe(false);
  });
});
