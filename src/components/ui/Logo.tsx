export default function Logo({ inverted = false, height = 40 }: { inverted?: boolean; height?: number }) {
  const primary = inverted ? '#FFFFFF' : '#3B3BA8'
  const sub = inverted ? 'rgba(255,255,255,0.55)' : '#888888'

  return (
    <svg
      viewBox="0 0 220 52"
      height={height}
      width="auto"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="ADDIT Solutions"
    >
      {/* Triangle — the A */}
      <polygon points="0,46 22,4 44,46" fill={primary} />

      {/* DDIT lettering */}
      <text
        x="52"
        y="40"
        fontFamily="Arial Black, Arial, sans-serif"
        fontSize="36"
        fontWeight="900"
        fill={primary}
        letterSpacing="-1"
      >
        DD
      </text>
      <text
        x="148"
        y="30"
        fontFamily="Arial Black, Arial, sans-serif"
        fontSize="22"
        fontWeight="900"
        fill={primary}
      >
        IT
      </text>

      {/* Solutions Pvt. Ltd. */}
      <text
        x="52"
        y="51"
        fontFamily="Arial, sans-serif"
        fontSize="10.5"
        fontWeight="400"
        fill={sub}
        letterSpacing="1.2"
      >
        Solutions Pvt. Ltd.
      </text>
    </svg>
  )
}
