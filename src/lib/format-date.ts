import { format, parseISO, isValid } from "date-fns";
import { es, enUS } from "date-fns/locale";

const LOCALES = { es, en: enUS } as const;

export function formatDate(dateStr: string | undefined, lang: string): string | null {
  if (!dateStr) return null;
  const date = parseISO(dateStr);
  if (!isValid(date)) return null;
  const locale = LOCALES[lang as keyof typeof LOCALES] ?? enUS;
  return format(date, "EEEE, dd/MM/yyyy", { locale });
}
