type ReserveBookButtonProps = {
  title: string;
  signedIn: boolean;
  busy: boolean;
  onReserve: () => void;
};

export default function ReserveBookButton({
  title,
  signedIn,
  busy,
  onReserve,
}: ReserveBookButtonProps) {
  const label = busy
    ? `Reserving ${title}`
    : signedIn
      ? `Reserve ${title}`
      : `Sign in to reserve ${title}`;

  return (
    <button
      type="button"
      className="secondary-btn book-action"
      disabled={!signedIn || busy}
      onClick={onReserve}
      aria-label={label}
      title={label}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6.5 4.5h11v15l-5.5-3-5.5 3v-15Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 7.5v5m-2.5-2.5h5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
