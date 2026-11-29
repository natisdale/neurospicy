import type { ReactNode } from 'react';
import { Link } from 'react-router';
import editIcon from '../assets/figma/edit.svg';
import type { Theme } from '../content/topics';
import type { StripeVariant } from './stripeVariant';
import './Tree.css';

/**
 * Figma components that build the colored "tree" on topic pages:
 *   section-label (39:475), vertical-stripe (326:2332),
 *   section-header (326:2397), section-lead (329:2253), section (674:5579).
 */

export function Tree({ children }: { children: ReactNode }) {
  return <div className="tree">{children}</div>;
}

type SectionLabelProps = {
  children: ReactNode;
  to?: string;
  /** "last" rows use the secondary color. */
  tone?: 'primary' | 'secondary';
  as?: 'h2' | 'div';
};

export function SectionLabel({ children, to, tone = 'primary', as = 'h2' }: SectionLabelProps) {
  const className = `section-label section-label--${tone}`;
  const Text = as;
  if (to) {
    return (
      <Link to={to} className={className}>
        <Text className="section-label__text">{children}</Text>
      </Link>
    );
  }
  return (
    <div className={className}>
      <Text className="section-label__text">{children}</Text>
    </div>
  );
}

type SectionLabelPickerProps<T extends string> = {
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  /** Accessible name for the picker, e.g. "Change category". */
  label: string;
};

/**
 * Figma: section-label, Property 1=Variant2 (749:5954) — label + Edit 2 pencil.
 * The pencil means "change": tapping opens the Figma `picker` (756:6611). In code that
 * is a native <select> covering the whole pill, so it works with
 * keyboard, screen readers and the mobile picker.
 */
export function SectionLabelPicker<T extends string>({ value, options, onChange, label }: SectionLabelPickerProps<T>) {
  const current = options.find((o) => o.value === value);
  return (
    <div className="section-label section-label--edit">
      <span className="section-label__text" aria-hidden="true">
        {current?.label}
      </span>
      <img className="section-label__icon" src={editIcon} alt="" width={24} height={24} />
      <select
        className="section-label__picker"
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

type SectionHeaderProps = {
  children: ReactNode;
  to?: string;
  variant?: StripeVariant;
  /** Color-code override for this row, e.g. Executive Function rows inside another topic's tree. */
  theme?: Theme;
};

export function SectionHeader({ children, to, variant = 'default', theme }: SectionHeaderProps) {
  return (
    <div className={`section-header section-header--${variant}`} data-theme={theme}>
      <span className={`vertical-stripe vertical-stripe--${variant}`} aria-hidden="true" />
      <SectionLabel to={to} tone={variant === 'last' ? 'secondary' : 'primary'}>
        {children}
      </SectionLabel>
    </div>
  );
}

export function SectionLead({ children }: { children: ReactNode }) {
  return (
    <div className="section-lead">
      <span className="vertical-stripe vertical-stripe--default" aria-hidden="true" />
      <div className="section-lead__text">
        <p className="paragraph">{children}</p>
      </div>
    </div>
  );
}

type SectionProps = {
  /** Labeled variant is for top-level pages; unlabeled everywhere else (Figma description). */
  label?: string;
  children: ReactNode;
};

export function Section({ label, children }: SectionProps) {
  return (
    <section className={`section${label ? ' section--labeled' : ''}`}>
      {label && <SectionLabel>{label}</SectionLabel>}
      <div className="section__body">{children}</div>
    </section>
  );
}
