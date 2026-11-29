import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';
import type { Theme } from '../content/topics';
import { Footer } from './Footer';
import { Menu } from './Menu';
import { MenuContext, type MenuState } from './menuContext';
import { Splash } from './Splash';
import './Layout.css';

/** App shell: the 1000px max-width container from the Large frames, plus the menu overlay. */
export function Layout() {
  const { pathname } = useLocation();
  // The menu belongs to the page it was opened on, so it closes on any navigation.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const menu = useMemo<MenuState>(
    () => ({
      open,
      toggle: () => setOpenOn(open ? null : pathname),
      close: () => setOpenOn(null),
    }),
    [open, pathname],
  );

  return (
    <MenuContext.Provider value={menu}>
      <div className="shell">
        <Outlet />
        {open && <Menu />}
      </div>
      <Splash />
      <ScrollRestoration />
    </MenuContext.Provider>
  );
}

type PageProps = {
  theme?: Theme;
  header: ReactNode;
  children: ReactNode;
  /** Optional class on <main> for page-specific layout. */
  className?: string;
  /** Hide the footer (sign-in screen has none in Figma). */
  footer?: boolean;
};

/** A single screen: Header, main content (fills leftover height), Footer pinned to the bottom. */
export function Page({ theme = 'general', header, children, className, footer = true }: PageProps) {
  return (
    <div className="page" data-theme={theme}>
      {header}
      <main className={`page__main${className ? ` ${className}` : ''}`}>{children}</main>
      {footer && <Footer />}
    </div>
  );
}
