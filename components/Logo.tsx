export default function Logo({ className = "h-8" }: { className?: string }) {
  return (
    <div className={`flex items-center ${className}`}>
      <svg
        viewBox="0 0 200 40"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* E */}
        <path
          d="M5 5 L5 35 M5 5 L20 5 M5 20 L18 20 M5 35 L20 35"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* L */}
        <path
          d="M28 5 L28 35 M28 35 L42 35"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* E */}
        <path
          d="M50 5 L50 35 M50 5 L65 5 M50 20 L63 20 M50 35 L65 35"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* V */}
        <path
          d="M73 5 L82 35 M82 35 L91 5"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* A */}
        <path
          d="M99 35 L105 5 L111 35 M102 22 L108 22"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* T */}
        <path
          d="M119 5 L131 5 M125 5 L125 35"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* E */}
        <path
          d="M139 5 L139 35 M139 5 L154 5 M139 20 L152 20 M139 35 L154 35"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

