export default function Logo({ inverted = false, height = 40 }: { inverted?: boolean; height?: number }) {
  const primary = inverted ? '#FFFFFF' : '#3B3BA8'
  const sub = inverted ? 'rgba(255,255,255,0.55)' : '#888888'

  return (
    <svg
      viewBox="0 0 185 62"
      height={height}
      width="auto"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="ADDIT Solutions"
    >
      {/* Triangle — the A */}
      <polygon points="0,58 28,2 56,58" fill={primary} />

      {/* First D — outer shape minus inner counter (evenodd = hollow inside) */}
      <path
        fillRule="evenodd"
        d="M 63,4 L 63,58 C 103,58 103,4 63,4 Z M 71,13 L 71,49 C 90,49 90,13 71,13 Z"
        fill={primary}
      />

      {/* Second D — same technique */}
      <path
        fillRule="evenodd"
        d="M 99,4 L 99,58 C 139,58 139,4 99,4 Z M 107,13 L 107,49 C 126,49 126,13 107,13 Z"
        fill={primary}
      />

      {/* IT superscript */}
      <text
        x="143"
        y="25"
        fontFamily="Arial Black, Arial, sans-serif"
        fontSize="19"
        fontWeight="900"
        fill={primary}
      >
        IT
      </text>

      {/* Solutions Pvt. Ltd. */}
      <text
        x="63"
        y="61"
        fontFamily="Arial, sans-serif"
        fontSize="9"
        fontWeight="400"
        fill={sub}
        letterSpacing="1.2"
      >
        Solutions Pvt. Ltd.
      </text>
    </svg>
  )
}
