"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { logout } from "@/app/actions/auth";

type SiteHeaderProps = {
  signedIn: boolean;
  displayName?: string;
  email?: string;
};

export default function SiteHeader({ signedIn, displayName, email }: SiteHeaderProps) {
  const pathname = usePathname();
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
      <Link className="brand" href="/" onClick={closeMenu}>
        <span className="brand-mark">L</span> LIBBOOK
      </Link>

      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setMenuPath((current) => (current === pathname ? null : pathname))}
      >
        <span className="nav-toggle-bars" aria-hidden="true" />
        <span className="nav-toggle-label">{open ? "Close" : "Menu"}</span>
      </button>

      <div className="topbar-panel" id={menuId}>
        <nav>
          <Link href="/#libraries" onClick={closeMenu}>
            Libraries
          </Link>
          <Link href="/#seats" onClick={closeMenu}>
            Seat Finder
          </Link>
          <Link href="/#books" onClick={closeMenu}>
            Book Checker
          </Link>
          <Link href="/about" onClick={closeMenu}>
            About
          </Link>
          <Link href="/contact" onClick={closeMenu}>
            Contact
          </Link>
          {signedIn ? (
            <Link href="/bookings" onClick={closeMenu}>
              My bookings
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
                  Sign out
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="auth-nav-link" onClick={closeMenu}>
                Sign in
              </Link>
              <Link href="/signup" className="primary-btn small" onClick={closeMenu}>
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
