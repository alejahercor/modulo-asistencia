// src/utils/formatDate.js
export function formatDateTime(iso, options = {}) {
  if (!iso) return "";

  const { showTime = true, showDate = true, locale = "es-CO" } = options;

  try {
    const date = new Date(iso);
    if (isNaN(date.getTime())) return iso;

    const formatOptions = {
      ...(showDate && { day: "2-digit", month: "2-digit", year: "numeric" }),
      ...(showTime && { hour: "2-digit", minute: "2-digit", hour12: true }),
    };

    return date.toLocaleString(locale, formatOptions);
  } catch {
    return iso;
  }
}
