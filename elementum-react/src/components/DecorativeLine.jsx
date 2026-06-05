export default function DecorativeLine({ className = "" }) {
  return (
    <svg
      className={`decorative-line ${className}`}
      viewBox="0 0 400 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 88C62 88 69 18 126 18C185 18 170 102 242 102C316 102 304 24 396 24"
        stroke="#ff7b7b"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M4 96C62 96 69 26 126 26C185 26 170 110 242 110C316 110 304 32 396 32"
        stroke="#1e1e1e"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}