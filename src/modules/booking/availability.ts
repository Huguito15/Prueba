import { addDays, isWeekend, formatISO, startOfDay } from "date-fns";

/**
 * Horario de consultas: franjas fijas de 90 minutos, de lunes a viernes,
 * coherentes con el horario de atención del estudio (09:00–18:30 L-J,
 * 09:00–15:00 V). No se generan huecos para fines de semana.
 */
export const CONSULTATION_TIME_SLOTS = ["10:00", "11:30", "13:00", "16:00", "17:30"];

const FRIDAY_TIME_SLOTS = ["10:00", "11:30", "13:00"];

export interface SlotCandidate {
  date: string; // YYYY-MM-DD
  time: string;
}

/**
 * Genera los huecos teóricamente disponibles para los próximos `days`
 * días naturales a partir de `from` (excluidos fines de semana y
 * respetando el horario reducido de los viernes). Es una función pura:
 * no consulta la base de datos ni conoce qué huecos están ya reservados.
 */
export function generateSlotCandidates(
  from: Date,
  days: number
): SlotCandidate[] {
  const candidates: SlotCandidate[] = [];
  const start = startOfDay(from);

  for (let i = 0; i < days; i += 1) {
    const day = addDays(start, i);
    if (isWeekend(day)) continue;

    const isFriday = day.getDay() === 5;
    const times = isFriday ? FRIDAY_TIME_SLOTS : CONSULTATION_TIME_SLOTS;
    const dateStr = formatISO(day, { representation: "date" });

    for (const time of times) {
      candidates.push({ date: dateStr, time });
    }
  }

  return candidates;
}

/**
 * Filtra los huecos candidatos eliminando los que ya constan como
 * reservados (comparando por fecha+hora). `bookedKeys` debe contener
 * claves con el formato `${date}|${time}`.
 */
export function filterAvailableSlots(
  candidates: SlotCandidate[],
  bookedKeys: Set<string>
): SlotCandidate[] {
  return candidates.filter((c) => !bookedKeys.has(`${c.date}|${c.time}`));
}

export function slotKey(date: string, time: string) {
  return `${date}|${time}`;
}
