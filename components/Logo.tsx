export default function Logo({ className = "h-8" }: { className?: string }) {
  return (
    <div className={`flex items-center ${className}`}>
      <svg
        viewBox="0 0 140 50"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Elegant E letter design */}
        <path
          d="M8 8 L8 42 M8 8 L28 8 M8 25 L24 25 M8 42 L28 42"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Vertical accent line */}
        <line
          x1="33"
          y1="8"
          x2="33"
          y2="42"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Elegant L */}
        <path
          d="M43 8 L43 42 M43 42 L58 42"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Elegant V */}
        <path
          d="M68 8 L75 42 M75 42 L82 8"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Elegant A */}
        <path
          d="M92 42 L97 8 L102 42 M95 25 L99 25"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Elegant T */}
        <path
          d="M112 8 L122 8 M117 8 L117 42"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Elegant E */}
        <path
          d="M127 8 L127 42 M127 8 L142 8 M127 25 L138 25 M127 42 L142 42"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

