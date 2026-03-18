import { capitalize } from '@monorepo-test/shared';

export interface ButtonProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
}

export function renderButton(props: ButtonProps): string {
  const { label, variant = 'primary', disabled = false } = props;
  const classes = [`btn`, `btn-${variant}`];
  if (disabled) classes.push('btn-disabled');
  return `<button class="${classes.join(' ')}" ${disabled ? 'disabled' : ''}>${capitalize(label)}</button>`;
}

export interface BadgeProps {
  text: string;
  color?: string;
}

export function renderBadge(props: BadgeProps): string {
  const { text, color = 'blue' } = props;
  return `<span class="badge badge-${color}">${text}</span>`;
}

export function renderHeading(text: string, level: 1 | 2 | 3 = 1): string {
  return `<h${level}>${capitalize(text)}</h${level}>`;
}
