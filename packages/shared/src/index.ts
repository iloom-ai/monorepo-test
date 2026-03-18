export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export interface Config {
  appName: string;
  version: string;
  debug: boolean;
}

export const DEFAULT_CONFIG: Config = {
  appName: 'monorepo-test',
  version: '1.0.0',
  debug: false,
};
