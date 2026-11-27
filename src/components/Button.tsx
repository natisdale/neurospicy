import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router';
import './Button.css';

/** Figma: Button--Primary / Button--Secondary (Buttons section 85:404). */
type Common = { variant?: 'primary' | 'secondary'; children: ReactNode; className?: string };

type AsButton = Common & ButtonHTMLAttributes<HTMLButtonElement> & { to?: undefined; href?: undefined };
type AsLink = Common & { to: string; state?: unknown; href?: undefined };
type AsAnchor = Common & { href: string; download?: string | boolean; to?: undefined };

export function Button(props: AsButton | AsLink | AsAnchor) {
  const { variant = 'primary', children, className } = props;
  const cls = `button button--${variant}${className ? ` ${className}` : ''}`;
  const label = <span className="button__label">{children}</span>;

  if ('to' in props && props.to) {
    return (
      <Link className={cls} to={props.to} state={props.state}>
        {label}
      </Link>
    );
  }
  if ('href' in props && props.href) {
    return (
      <a className={cls} href={props.href} download={props.download}>
        {label}
      </a>
    );
  }
  const { variant: _v, children: _c, className: _cn, type = 'button', ...rest } = props as AsButton;
  return (
    <button className={cls} type={type} {...rest}>
      {label}
    </button>
  );
}
