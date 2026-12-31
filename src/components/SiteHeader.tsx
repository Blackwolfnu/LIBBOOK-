"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { logout } from "@/app/actions/auth";
import BrandLogo from "@/components/BrandLogo";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { useI18n } from "@/components/i18n/LocaleProvider";

type SiteHeaderProps = {
  signedIn: boolean;
  displayName?: string;
  email?: string;
};

export default function SiteHeader({ signedIn, displayName, email }: SiteHeaderProps) {
  const pathname = usePathname();
  const { dict } = useI18n();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const open = menuPath === pathname;
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuPath(null);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("nav-locked");

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("nav-locked");
    };
  }, [open]);

  function closeMenu() {
    setMenuPath(null);
  }

  return (
    <header className={`topbar${open ? " nav-open" : ""}`}>
      <BrandLogo onClick={closeMenu} />

      <div className="topbar-panel" id={menuId}>
        <nav>
          <Link href="/#libraries" onClick={closeMenu}>
            {dict.nav.libraries}
          </Link>
          <Link href="/#seats" onClick={closeMenu}>
            {dict.nav.seats}
          </Link>
          <Link href="/#books" onClick={closeMenu}>
            {dict.nav.books}
          </Link>
          <Link href="/about" onClick={closeMenu}>
            {dict.nav.about}
          </Link>
          <Link href="/contact" onClick={closeMenu}>
            {dict.nav.contact}
          </Link>
          {signedIn ? (
            <Link href="/bookings" onClick={closeMenu}>
              {dict.nav.bookings}
            </Link>
          ) : null}
        </nav>
        <div className="auth-nav">
          {signedIn ? (
            <>
              <Link href="/account" className="auth-nav-user" title={email} onClick={closeMenu}>
                {displayName}
              </Link>
              <form action={logout}>
                <button type="submit" className="secondary-btn">
                  {dict.nav.signOut}
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="auth-nav-link" onClick={closeMenu}>
                {dict.nav.signIn}
              </Link>
              <Link href="/signup" className="primary-btn small" onClick={closeMenu}>
                {dict.nav.signUp}
              </Link>
            </>
          )}
        </div>
      </div>

      <div className="topbar-tools">
        <LanguageSwitcher />
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
          onClick={() => setMenuPath((current) => (current === pathname ? null : pathname))}
        >
          <span className="nav-toggle-bars" aria-hidden="true" />
          <span className="nav-toggle-label">{open ? dict.nav.close : dict.nav.menu}</span>
        </button>
      </div>
    </header>
  );
}
