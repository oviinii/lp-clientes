import { useId } from 'react'

type AppleMarkProps = {
  className?: string
}

export function AppleMark({ className = '' }: AppleMarkProps) {
  const uid = useId().replace(/[:]/g, '')
  const body = `apple-body-${uid}`
  const leaf = `apple-leaf-${uid}`

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={body}
          x1="14"
          y1="10"
          x2="52"
          y2="58"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#b8f07d" />
          <stop offset="0.55" stopColor="#8fd149" />
          <stop offset="1" stopColor="#4f8a26" />
        </linearGradient>
        <linearGradient
          id={leaf}
          x1="34"
          y1="4"
          x2="48"
          y2="16"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#d7ffa8" />
          <stop offset="1" stopColor="#72b33a" />
        </linearGradient>
      </defs>
      <path
        d="M32 20.5C27.6 13.4 18.9 11.2 12.9 15.5 5.9 20.6 6.4 32.5 12.6 43.6c3.9 6.9 8.7 12 13.5 12 2.4 0 3.9-1.1 5.9-1.1s3.5 1.1 5.9 1.1c4.8 0 9.6-5.1 13.5-12 6.2-11.1 6.7-23-.3-28.1C45.1 11.2 36.4 13.4 32 20.5Z"
        fill={`url(#${body})`}
      />
      <path
        d="M32.6 19.4c.8-6.3 5.7-10.9 11.9-11.4-.4 6.5-5.2 11.3-11.9 11.4Z"
        fill={`url(#${leaf})`}
      />
      <path
        d="M31.8 20.2c-.2-4.3.6-7.3 2.6-9.6"
        stroke="#6a4a2b"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}
