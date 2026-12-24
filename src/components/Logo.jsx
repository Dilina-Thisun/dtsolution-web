export default function Logo({ variant = 'light', showTagline = false }) {
  const isLight = variant === 'light'
  // Always keep D white and T bright blue inside the dark navy mark for crisp contrast on scroll
  const dFill = '#FFFFFF'
  const tFill = isLight ? '#38BDF8' : '#4C8EFF'

  return (
    <span className="brand">
      <svg
        className="brand__mark"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          width="64"
          height="64"
          rx="14"
          fill={isLight ? 'rgba(255,255,255,0.08)' : '#071022'}
          stroke={isLight ? 'rgba(56,189,248,0.35)' : 'rgba(29,107,255,0.22)'}
          strokeWidth="1.5"
        />
        <path
          d="M11 18H25.5C34.2 18 40 23.8 40 32C40 40.2 34.2 46 25.5 46H11V18ZM19.5 25.5V38.5H25.2C29.1 38.5 31.6 35.9 31.6 32C31.6 28.1 29.1 25.5 25.2 25.5H19.5Z"
          fill={dFill}
        />
        <path
          d="M35.5 18H53.5V25.5H48.6V46H40.2V25.5H35.5V18Z"
          fill={tFill}
        />
      </svg>
      <span className="brand__text">
        <span className="brand__name">
          DT <span>SOLUTION</span>
        </span>
        {showTagline && (
          <span className="brand__sub">Smart Solutions</span>
        )}
      </span>
    </span>
  )
}
