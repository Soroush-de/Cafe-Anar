export default function Mark({ className = "mark" }) {
  return (
    <svg className={className} viewBox="0 0 52 58" aria-hidden="true" focusable="false">
      <path d="M22 11 18 3l9 5 6-6 2 10" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M25 12C16 8 5 17 7 30c2 13 10 22 19 23 10 0 19-10 20-23C47 17 35 8 25 12Z" fill="currentColor" />
      <path d="M26 21c-5 0-7 5-7 9 0 6 4 10 7 13 4-4 7-8 7-13 0-5-3-9-7-9Z" fill="var(--ivory)" />
    </svg>
  );
}
