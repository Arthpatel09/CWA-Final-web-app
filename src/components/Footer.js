// No "use client" here — keep it as a Server Component for stable SSR output.

export default function Footer() {
  // Always render the same string on both server and client
  // by fixing locale, timezone, and two-digit fields.
  const now = new Date();
  const auDate = new Intl.DateTimeFormat('en-AU', {
    timeZone: 'Australia/Sydney',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(now); // e.g., "07/10/2025"

  return (
    <footer style={{ textAlign: 'center', padding: '2rem 0' }}>
      <p suppressHydrationWarning>
        © {auDate} Arth Patel (21134265)
      </p>
    </footer>
  );
}
