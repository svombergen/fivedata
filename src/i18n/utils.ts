export function t(key: string, translations: Record<string, string>): string {
  return translations[key] ?? key;
}
