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

      {/*
        Each D: outer elliptical arc (rx=35, ry=27) sweeps clockwise from top to bottom.
        Z closes with a straight left bar. Inner counter (rx=19, ry=19) punched out via evenodd.
        Outer rightmost: x+35. Inner rightmost: (x+8)+19 = x+27. Stroke ~8px all sides.
      */}

      {/* First D */}
      <path
        fillRule="evenodd"
        d="M 63,4 A 35,27 0 0,1 63,58 Z M 71,12 A 19,19 0 0,1 71,50 Z"
        fill={primary}
      />

      {/* Second D */}
      <path
        fillRule="evenodd"
        d="M 103,4 A 35,27 0 0,1 103,58 Z M 111,12 A 19,19 0 0,1 111,50 Z"
        fill={primary}
      />

      {/* IT superscript */}
      <text
        x="142"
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
