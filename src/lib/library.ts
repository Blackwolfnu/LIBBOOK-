import type { Library } from "@/lib/api";
import type { Dictionary } from "@/lib/i18n/en";
import { fill } from "@/lib/i18n/fill";
import { localeTag, type Locale } from "@/lib/i18n/locales";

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

export function openStatusLabel(status: OpenStatus, dict: Dictionary): string {
  if (status === "open") return dict.libraries.openNow;
  if (status === "closed") return dict.libraries.closedNow;
  return dict.libraries.hoursListed;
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

export function formatCopyCount(count: number, dict: Dictionary): string {
  if (count <= 0) return dict.books.unavailable;
  return count === 1 ? dict.books.oneCopy : fill(dict.books.copies, { count });
}

export function copiesAfterReserve(previous: number, reported: number): number {
  if (reported < previous) return Math.max(0, reported);
  return Math.max(0, previous - 1);
}

export function formatBookingTime(value: string, locale: Locale = "en"): string {
  const parts = new Intl.DateTimeFormat(localeTag(locale), {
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

  const period = read("dayPeriod");
  const periodText = locale === "en" ? period.toLowerCase() : period;
  return `${read("day")} ${read("month")} ${read("year")}, ${read("hour")}:${read("minute")} ${periodText}`;
}
