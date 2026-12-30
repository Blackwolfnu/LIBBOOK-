export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">YOUR SPACE. YOUR STORIES.</p>
        <h1>
          Find a place.
          <br />
          <span>Get lost in a book.</span>
        </h1>
        <p className="hero-text">
          Discover libraries, book a seat or a title, and review your booking history.
        </p>
        <a className="primary-btn" href="#libraries">
          Explore libraries
        </a>
      </div>
      <div className="hero-art" aria-label="Illustration of books and a reading space">
        <div className="sun"></div>
        <div className="book book-one"></div>
        <div className="book book-two"></div>
        <div className="book book-three"></div>
        <div className="plant">✦</div>
      </div>
    </section>
  );
}
