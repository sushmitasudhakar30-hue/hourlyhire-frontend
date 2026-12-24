import { Link } from 'react-router-dom';

export default function Logo({ light = false, onClick }) {
  return (
    <Link
      to="/"
      className={`logo ${light ? 'logo--light' : ''}`}
      aria-label="HourlyHire — home"
      onClick={onClick}
    >
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 36 36" role="presentation" focusable="false">
          <path
            d="M11.2 9.5v17M24.8 9.5v17M11.2 18h13.6"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="18" cy="18" r="2.5" fill="#A7F3D0" />
        </svg>
      </span>
      <span className="logo__word">
        Hourly<span>Hire</span>
      </span>
    </Link>
  );
}
