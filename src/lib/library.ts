import type { Library } from "@/lib/api";

const LIBRARY_TIME_ZONE = "Asia/Kolkata";

export type OpenStatus = "open" | "closed" | "unknown";

type HourRange = {
  open: number;
  close: number;
};

function toMinutes(hour: number, minute: number, meridiem: string): number {
  const normalizedHour = hour % 12;
  const hours = meridiem.toUpperCase() === "PM" ? normalizedHour + 12 : normalizedHour;
  return hours * 60 + minute;
}

export function parseOpeningHours(value: string): HourRange | null {
  const match = value
    .trim()
    .match(/^(\d{1,2}):(\d{2})\s*(AM|PM)\s*[-–]\s*(\d{1,2}):(\d{2})\s*(AM|PM)$/i);

  if (!match) return null;

  return {
    open: toMinutes(Number(match[1]), Number(match[2]), match[3]),
    close: toMinutes(Number(match[4]), Number(match[5]), match[6]),
  };
}

export function minutesInTimeZone(date: Date, timeZone = LIBRARY_TIME_ZONE): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const hourText = parts.find((part) => part.type === "hour")?.value ?? "0";
  const minuteText = parts.find((part) => part.type === "minute")?.value ?? "0";
  const hour = Number(hourText) % 24;
  const minute = Number(minuteText);

  return hour * 60 + minute;
}

export function getOpenStatus(openingHours: string, now = new Date()): OpenStatus {
  const range = parseOpeningHours(openingHours);
  if (!range || range.open === range.close) return "unknown";

  const current = minutesInTimeZone(now);
  if (range.close > range.open) {
    return current >= range.open && current < range.close ? "open" : "closed";
  }

  return current >= range.open || current < range.close ? "open" : "closed";
}

export function openStatusLabel(status: OpenStatus): string {
  if (status === "open") return "Open now";
  if (status === "closed") return "Closed now";
  return "Hours listed";
}

export function formatLibraryPlace(library: Pick<Library, "address" | "city">): string {
  const address = library.address.trim();
  const city = library.city.trim();
  if (!city || address.toLowerCase().includes(city.toLowerCase())) {
    return address;
  }
  return `${address}, ${city}`;
}

export function mapsDirectionsUrl(
  library: Pick<Library, "name" | "address" | "city" | "latitude" | "longitude">,
): string {
  const destination =
    library.latitude != null && library.longitude != null
      ? `${library.latitude},${library.longitude}`
      : `${library.name}, ${formatLibraryPlace(library)}`;

  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

export function formatCopyCount(count: number): string {
  if (count <= 0) return "Currently unavailable";
  return count === 1 ? "1 copy available" : `${count} copies available`;
}

export function copiesAfterReserve(previous: number, reported: number): number {
  if (reported < previous) return Math.max(0, reported);
  return Math.max(0, previous - 1);
}

export function formatBookingTime(value: string): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: LIBRARY_TIME_ZONE,
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(new Date(value));

  const read = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";

  return `${read("day")} ${read("month")} ${read("year")}, ${read("hour")}:${read("minute")} ${read("dayPeriod").toLowerCase()}`;
}
