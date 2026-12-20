export function BrandLogo({ className = "h-7 w-auto" }) {
  return (
    <svg viewBox="0 0 56 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path
        d="M4 27L16.5 5H21L26.5 27H21.8L20.6 21.5H12.4L9.2 27H4ZM14.6 17.5H19.8L18.1 10.2L14.6 17.5Z"
        fill="currentColor"
      />
      <path
        d="M32 10.2C32 7.2 34.8 5 39.8 5H50.5V9.2H40.3C37.9 9.2 36.8 9.9 36.8 11.1C36.8 12.4 37.9 13 40.5 13.4L44.6 14C49.5 14.8 52 16.9 52 20.6C52 24.8 48.6 27 42.6 27H31V22.8H42.2C45.3 22.8 47.1 22 47.1 20.4C47.1 19 45.8 18.2 42.9 17.8L38.8 17.2C34.2 16.5 32 14.3 32 10.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function StackIcon({ id, className = "w-6 h-6" }) {
  switch (id) {
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
          <path d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z" strokeLinejoin="round" />
          <path d="M9.5 9.2V14.5C9.5 15.3 8.9 15.8 8.1 15.8C7.5 15.8 7 15.5 6.8 15" strokeLinecap="round" />
          <path
            d="M15.8 10.3C15.5 9.6 14.8 9.2 13.9 9.2C12.8 9.2 12.1 9.8 12.1 10.6C12.1 11.4 12.7 11.8 13.8 12L14.6 12.2C15.6 12.4 16.1 12.9 16.1 13.7C16.1 14.7 15.2 15.5 13.9 15.5C12.8 15.5 12 15 11.7 14.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M12.2 2.4C12.2 2.4 17.5 7.4 17.5 13.2C17.5 17.1 14.8 19.6 12.6 20.6L12.1 22H11.5L11.2 20.5C8.9 19.4 6.5 16.9 6.5 13.1C6.5 7.5 11.6 2.9 12.2 2.4Z"
            fill="currentColor"
          />
          <path d="M12 6.5V19.8" stroke="#0B0B0D" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case "redis":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
          <path d="M12 4L20.5 8L12 12L3.5 8L12 4Z" strokeLinejoin="round" />
          <path d="M3.5 12L12 16L20.5 12" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3.5 16L12 20L20.5 16" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "socketio":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className}>
          <circle cx="12" cy="12" r="9.2" />
          <path d="M13.2 6.8L8.4 12.8H12.2L10.8 17.2L15.6 11.2H11.8L13.2 6.8Z" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return null;
  }
}
