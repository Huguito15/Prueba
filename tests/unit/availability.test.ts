import { describe, expect, it } from "vitest";
import {
  generateSlotCandidates,
  filterAvailableSlots,
  slotKey,
} from "@/modules/booking/availability";

describe("generateSlotCandidates", () => {
  it("no genera huecos en fin de semana", () => {
    // 2026-08-01 es sábado
    const saturday = new Date("2026-08-01T00:00:00");
    const candidates = generateSlotCandidates(saturday, 3);
    expect(candidates.every((c) => c.date !== "2026-08-01")).toBe(true);
  });

  it("genera menos huecos los viernes que el resto de días laborables", () => {
    // 2026-08-03 es lunes, 2026-08-07 es viernes
    const monday = new Date("2026-08-03T00:00:00");
    const candidates = generateSlotCandidates(monday, 5);
    const mondaySlots = candidates.filter((c) => c.date === "2026-08-03");
    const fridaySlots = candidates.filter((c) => c.date === "2026-08-07");
    expect(fridaySlots.length).toBeLessThan(mondaySlots.length);
  });

  it("genera huecos para el rango completo de días laborables solicitado", () => {
    const monday = new Date("2026-08-03T00:00:00");
    const candidates = generateSlotCandidates(monday, 7); // lunes a domingo siguiente
    const uniqueDates = new Set(candidates.map((c) => c.date));
    // lunes a viernes de esa semana = 5 días laborables
    expect(uniqueDates.size).toBe(5);
  });
});

describe("filterAvailableSlots", () => {
  it("excluye los huecos ya reservados", () => {
    const candidates = generateSlotCandidates(new Date("2026-08-03T00:00:00"), 1);
    const booked = new Set([slotKey("2026-08-03", "10:00")]);
    const available = filterAvailableSlots(candidates, booked);
    expect(available.find((c) => c.time === "10:00")).toBeUndefined();
    expect(available.length).toBe(candidates.length - 1);
  });

  it("no excluye nada si no hay huecos reservados", () => {
    const candidates = generateSlotCandidates(new Date("2026-08-03T00:00:00"), 1);
    const available = filterAvailableSlots(candidates, new Set());
    expect(available.length).toBe(candidates.length);
  });
});
