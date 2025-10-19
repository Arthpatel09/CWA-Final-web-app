/*
 * Simple instrumentation hooks for Next.js. The register function
 * executes when the instrumentation bundle is loaded and can be used
 * to initialise observability tools or collect metrics. The onError
 * hook provides a central place to react to unhandled exceptions
 * occurring during rendering or data fetching. See the Next.js docs
 * for more information:
 * https://nextjs.org/docs/app/building-your-application/optimizing/instrumentation
 */

export function register() {
  // Log to the server console whenever the instrumentation is initialised.
  // In a real application you might set up OpenTelemetry, add custom
  // span processors or initialise a monitoring SDK here.
  console.log('[Instrumentation] Registered at', new Date().toISOString());
}

export function onError({ error }) {
  // Capture errors and send them to the console. Production systems
  // should forward these events to a monitoring service.
  console.error('[Instrumentation] Unhandled error:', error);
}