import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date) {
  return Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric"
  }).format(date);
}

export function readingTime(html: string) {
  const textOnly = html.replace(/<[^>]+>/g, "");
  const wordCount = textOnly.split(/\s+/).length;
  const readingTimeMinutes = ((wordCount / 200) + 1).toFixed();
  return `${readingTimeMinutes} min read`;
}

export function dateRange(startDate?: Date, endDate?: Date | string): string {
  const formatMonthYear = (date: Date) => {
    const month = date.toLocaleString("en-US", { month: "short" });
    const year = date.getFullYear().toString();
    return `${month} ${year}`;
  };

  const start = startDate ? formatMonthYear(startDate) : "";
  const end = endDate
    ? typeof endDate === "string"
      ? endDate
      : formatMonthYear(endDate)
    : "";

  if (start && end) {
    return `${start} - ${end}`;
  }

  return start || end;
}
