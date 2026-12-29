// A sheet of fine lines that folds from azure to teal. Decorative.
const LINES = 44;

function strand(i) {
  const t = i / (LINES - 1);
  const y = (base, spread, bend) => (base + spread * t + bend * Math.sin(t * Math.PI)).toFixed(1);
  return `M-40 ${y(560, 120, 30)}C260 ${y(700, -260, 20)} 480 ${y(180, 330, -60)} 760 ${y(330, 60, 40)}S1180 ${y(560, -300, 60)} 1480 ${y(60, 260, -30)}`;
}

export default function Ribbon({ id }) {
  return (
    <svg className="ribbon" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" x2="1440" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1b7fe0" stopOpacity="0" />
          <stop offset="0.3" stopColor="#2b8df0" />
          <stop offset="0.65" stopColor="#12a5b5" />
          <stop offset="1" stopColor="#2fe0bd" />
        </linearGradient>
      </defs>
      {Array.from({ length: LINES }, (_, i) => (
        <path key={i} d={strand(i)} fill="none" stroke={`url(#${id})`} strokeWidth="1" opacity={0.12 + 0.4 * (i / LINES) ** 2} />
      ))}
    </svg>
  );
}
