export function Logo({ className = "pp-logo" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 36 36" aria-hidden="true">
      <defs>
        <linearGradient id="pp-wing" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#ff5a5f" />
          <stop offset="100%" stopColor="#7c5cff" />
        </linearGradient>
      </defs>
      <path fill="url(#pp-wing)" d="M18 16c2.2-6 8.2-9.2 11.2-6.2 1.2 5.6-2.2 11-7.4 12.6-1.6-2-3-4.2-3.8-6.4z" />
      <path fill="url(#pp-wing)" d="M18 16C15.8 10 9.8 6.8 6.8 9.8 5.6 15.4 9 20.8 14.2 22.4c1.6-2 3-4.2 3.8-6.4z" />
      <path fill="url(#pp-wing)" d="M18 18.5c2.4 1.6 6.2 7 5.2 11.2-4.6.4-8.2-3.2-9.2-7.2 1.2-1.6 2.6-2.8 4-4z" />
      <path fill="url(#pp-wing)" d="M18 18.5c-2.4 1.6-6.2 7-5.2 11.2 4.6.4 8.2-3.2 9.2-7.2-1.2-1.6-2.6-2.8-4-4z" />
      <rect x="16.7" y="8" width="2.6" height="18" rx="1.2" fill="#15161a" />
    </svg>
  );
}

export function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 20s-7-4.4-7-9.2C5 8 6.8 6.2 9 6.2c1.3 0 2.4.6 3 1.6.6-1 1.7-1.6 3-1.6 2.2 0 4 1.8 4 4.6C19 15.6 12 20 12 20z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  );
}

export function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3zm0 2a7 7 0 0 1 6 10.5 7 7 0 0 1-9.4 2.3l-.4-.2-2.8.7.7-2.7-.2-.4A7 7 0 0 1 12 5zm-2.8 3.5c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.8 4.4 3.8 2.2.9 2.6.7 3.1.7.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.6-.3l-1.5-.7c-.2-.1-.4-.1-.6.1l-.6.8c-.1.1-.3.2-.5.1s-1-.4-1.9-1.2-1.3-1.6-1.5-1.9-.0-.4.1-.5l.4-.5c.1-.2.1-.3 0-.5l-.7-1.6c-.2-.4-.3-.3-.5-.3h-.4z"
      />
    </svg>
  );
}

export function UserIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M5 19.2c1.4-2.6 3.8-3.8 7-3.8s5.6 1.2 7 3.8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
