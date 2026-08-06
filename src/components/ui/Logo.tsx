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

      {/* First D — outer arc (Z = left bar), inner counter arc = hollow D */}
      {/* Outer: center (63,31) r=27 → rightmost x=90. Inner: rx=15 ry=21 → rightmost x=84. Stroke ~6px all sides */}
      <path
        fillRule="evenodd"
        d="M 63,4 A 27,27 0 0,1 63,58 Z M 69,10 A 15,21 0 0,1 69,52 Z"
        fill={primary}
      />

      {/* Second D */}
      <path
        fillRule="evenodd"
        d="M 95,4 A 27,27 0 0,1 95,58 Z M 101,10 A 15,21 0 0,1 101,52 Z"
        fill={primary}
      />

      {/* IT superscript */}
      <text
        x="126"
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
