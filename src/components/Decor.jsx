export function SkewerDoodle({ type = 'egg', className = '' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6.5 41.5 41.5 6.5" />
      {type === 'egg' && (
        <g fill="currentColor" fillOpacity="0.22">
          <ellipse cx="16.5" cy="31.5" rx="5.3" ry="6.2" transform="rotate(-45 16.5 31.5)" />
          <ellipse cx="24" cy="24" rx="5.3" ry="6.2" transform="rotate(-45 24 24)" />
          <ellipse cx="31.5" cy="16.5" rx="5.3" ry="6.2" transform="rotate(-45 31.5 16.5)" />
        </g>
      )}
      {type === 'liver' && (
        <g fill="currentColor" fillOpacity="0.22">
          <rect x="11.5" y="29" width="11.5" height="8.5" rx="3.4" transform="rotate(-45 17.25 33.25)" />
          <rect x="20.5" y="19" width="10.5" height="8" rx="3.2" transform="rotate(-45 25.75 23)" />
          <rect x="29" y="10.5" width="9.5" height="7.5" rx="3" transform="rotate(-45 33.75 14.25)" />
        </g>
      )}
      {type === 'usus' && (
        <g>
          <path d="M11 34c2.2-4 6.2-4 7 0s4.8 4 7 0 4.8-4 7 0 4.8 4 7 0" />
          <path d="M21 24c1.8-3.2 5-3.2 5.8 0s4 3.2 5.8 0" />
        </g>
      )}
    </svg>
  );
}

export function ChiliDoodle({ className = '' }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
      <path
        d="M25 25c9-11 27-9 34 4 7 14-2 34-19 38-11 3-24-1-27-8-2-5 5-7 10-9 9-3 14-8 15-15"
        fill="#B7372B"
        stroke="#7E211A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M22 27c-3-6 1-12 7-14 2 5 6 6 11 5-3 5-10 9-18 9Z" fill="#2F6B43" stroke="#1B3B2B" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M41 34c4 4 5 10 4 16" stroke="#F6C3A6" strokeWidth="3" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}
