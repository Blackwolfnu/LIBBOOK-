export default function Header() {
  return (
    <header className="topbar">
      <a className="brand" href="#">
        <span className="brand-mark">L</span> LIBBOOK
      </a>
      <nav>
        <a href="#libraries">Libraries</a>
        <a href="#seats">Seat Finder</a>
        <a href="#books">Book Checker</a>
      </nav>
    </header>
  );
}
