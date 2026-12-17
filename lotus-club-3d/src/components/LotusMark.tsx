type LotusMarkProps = {
  className?: string
}

export function LotusMark({ className = '' }: LotusMarkProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <g fill="currentColor">
        <path
          d="M32 10c4.8 6.6 7.6 13.4 7.6 19.6 0 6.6-2.8 12-7.6 15.4-4.8-3.4-7.6-8.8-7.6-15.4C24.4 23.4 27.2 16.6 32 10Z"
          opacity="0.95"
        />
        <path
          d="M32 10c4.8 6.6 7.6 13.4 7.6 19.6 0 6.6-2.8 12-7.6 15.4-4.8-3.4-7.6-8.8-7.6-15.4C24.4 23.4 27.2 16.6 32 10Z"
          opacity="0.75"
          transform="rotate(-26 32 45)"
        />
        <path
          d="M32 10c4.8 6.6 7.6 13.4 7.6 19.6 0 6.6-2.8 12-7.6 15.4-4.8-3.4-7.6-8.8-7.6-15.4C24.4 23.4 27.2 16.6 32 10Z"
          opacity="0.75"
          transform="rotate(26 32 45)"
        />
        <path
          d="M32 10c4.8 6.6 7.6 13.4 7.6 19.6 0 6.6-2.8 12-7.6 15.4-4.8-3.4-7.6-8.8-7.6-15.4C24.4 23.4 27.2 16.6 32 10Z"
          opacity="0.45"
          transform="rotate(-52 32 45)"
        />
        <path
          d="M32 10c4.8 6.6 7.6 13.4 7.6 19.6 0 6.6-2.8 12-7.6 15.4-4.8-3.4-7.6-8.8-7.6-15.4C24.4 23.4 27.2 16.6 32 10Z"
          opacity="0.45"
          transform="rotate(52 32 45)"
        />
      </g>
      <path
        d="M12 50c8-1 15 1 20 7 5-6 12-8 20-7-5 7-12 10-20 10s-15-3-20-10Z"
        fill="currentColor"
        opacity="0.55"
      />
      <circle cx="32" cy="38" r="3" fill="currentColor" opacity="0.35" />
    </svg>
  )
}
