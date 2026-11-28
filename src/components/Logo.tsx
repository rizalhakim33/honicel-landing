type LogoProps = {
  /** dark = warna navy untuk latar terang, light = putih untuk latar gelap */
  variant?: "dark" | "light";
  className?: string;
  title?: string;
};

/**
 * Wordmark Honicel (SVG inline — tanpa request ekstra, bisa di-scale & di-indeks).
 */
export default function Logo({
  variant = "dark",
  className = "h-8 sm:h-9 w-auto",
  title = "PT. Honicel Indonesia",
}: LogoProps) {
  const ink = variant === "dark" ? "#2B394A" : "#FFFFFF";

  return (
    <svg
      className={className}
      viewBox="0 0 330 82"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      focusable="false"
    >
      <title>{title}</title>
      <path
        d="M10 12H23.5V34.5C26.5 30.2 31.8 27.8 38.2 27.8C48.8 27.8 55.5 34.8 55.5 46.5V72H42V48.5C42 42.2 38.5 38.8 33.2 38.8C27.5 38.8 23.5 42.5 23.5 49V72H10V12Z"
        fill={ink}
      />
      <polygon points="90,23 114,37 114,65 90,79 66,65 66,37" fill="#1677FF" />
      <path
        d="M126 29H139V34.8C142.2 30.3 147.6 27.8 154.2 27.8C164.8 27.8 171.5 34.8 171.5 46.5V72H158V48.5C158 42.2 154.5 38.8 149.2 38.8C143.5 38.8 139.5 42.5 139.5 49V72H126V29Z"
        fill={ink}
      />
      <rect x="184" y="29" width="13.5" height="43" fill={ink} />
      <circle cx="190.75" cy="15.5" r="7.5" fill="#1677FF" />
      <path
        d="M232.5 73.2C218.5 73.2 208.5 63.5 208.5 50.5C208.5 37.5 218.5 27.8 232.5 27.8C243.5 27.8 251.5 33.4 254.2 42.2H240.5C238.8 39.4 236 38 232.5 38C225.8 38 221.8 43 221.8 50.5C221.8 58 225.8 63 232.5 63C236.2 63 239 61.5 240.8 58.6H254.5C251.6 67.5 243.5 73.2 232.5 73.2Z"
        fill={ink}
      />
      <path
        d="M283.5 73.2C269.2 73.2 259.8 63.8 259.8 50.5C259.8 37.2 269.2 27.8 283.2 27.8C297.2 27.8 306 37.2 306 50.2C306 51.6 305.9 53 305.7 54.2H273C274 60 278 63.2 283.8 63.2C288.2 63.2 291.2 61.4 292.6 58.6H305.5C303.2 67.6 294.8 73.2 283.5 73.2ZM273.2 45.8H292.8C292 40.5 288.2 37.5 283.2 37.5C278 37.5 274.2 40.5 273.2 45.8Z"
        fill={ink}
      />
      <rect x="315" y="12" width="13.5" height="60" fill={ink} />
    </svg>
  );
}
