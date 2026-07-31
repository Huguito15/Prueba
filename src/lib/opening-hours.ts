interface DaySchedule {
  day: number;
  open: string;
  close: string;
}

export interface OpenStatus {
  isOpen: boolean;
  label: string;
}

function minutesSinceMidnight(hours: number, minutes: number): number {
  return hours * 60 + minutes;
}

export function getOpenStatus(
  schedule: readonly DaySchedule[],
  timeZone: string,
  now: Date = new Date()
): OpenStatus {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const weekdayShort = parts.find((p) => p.type === "weekday")?.value ?? "Sun";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");

  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };
  const currentDay = weekdayMap[weekdayShort] ?? 0;
  const currentMinutes = minutesSinceMidnight(hour, minute);

  const todaySchedule = schedule.find((s) => s.day === currentDay);
  if (!todaySchedule) {
    return { isOpen: false, label: "Cerrado ahora" };
  }

  const [openHour, openMinute] = todaySchedule.open.split(":").map(Number);
  const [closeHour, closeMinute] = todaySchedule.close.split(":").map(Number);
  const openMinutes = minutesSinceMidnight(openHour, openMinute);
  const closeMinutes = minutesSinceMidnight(closeHour, closeMinute);

  const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;

  if (isOpen) {
    return { isOpen: true, label: `Abierto ahora · cierra a las ${todaySchedule.close}` };
  }

  if (currentMinutes < openMinutes) {
    return { isOpen: false, label: `Cerrado ahora · abre a las ${todaySchedule.open}` };
  }

  return { isOpen: false, label: "Cerrado ahora" };
}
