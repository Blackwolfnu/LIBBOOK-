import Link from "next/link";
import { logout } from "@/app/actions/auth";
import { getCurrentUser } from "@/lib/auth";

export default async function Header() {
  const user = await getCurrentUser();
  const displayName = user?.fullName || user?.email.split("@")[0];

  return (
    <header className="topbar">
      <Link className="brand" href="/">
        <span className="brand-mark">L</span> LIBBOOK
      </Link>
      <nav>
        <Link href="/#libraries">Libraries</Link>
        <Link href="/#seats">Seat Finder</Link>
        <Link href="/#books">Book Checker</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        {user ? <Link href="/bookings">My bookings</Link> : null}
      </nav>
      <div className="auth-nav">
        {user ? (
          <>
            <Link href="/account" className="auth-nav-user" title={user.email}>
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
            <Link href="/login" className="auth-nav-link">
              Sign in
            </Link>
            <Link href="/signup" className="primary-btn small">
              Sign up
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
