// TASK 1 · Functions and strings (sessions 5-7)          10 points
// Run only these tests:  npx vitest run task1

/**
 * Turns a number into a request id with 4 digits.
 *   formatRequestId(42)   -> 'REQ-0042'
 *   formatRequestId(7)    -> 'REQ-0007'
 *   formatRequestId(1234) -> 'REQ-1234'
 *
 * Hint: String(id).padStart(4, '0')
 */
export function formatRequestId(id: number): string {
  if (!Number.isInteger(id)) {
    throw new Error('ID must be an integer');
  }

  return 'REQ-' + String(id).padStart(4, '0');
}

/**
 * Returns how many hours the city has to resolve a request.
 *   priority 1     -> 4
 *   priority 2 or 3 -> 24
 *   priority 4 or 5 -> 72
 * Any other number (0, 6, -1, ...) must throw an Error
 * with the message 'Priority must be 1-5'.
 *
 * Hint: start with the invalid case:
 *   if (priority < 1 || priority > 5) { throw new Error('Priority must be 1-5'); }
 */
export function slaHours(priority: number): number {
  if (priority < 1 || priority > 5) { 
    throw new Error('Priority must be 1-5'); 
  }

  const high: number = 4;
  const medium: number = 24;
  const low: number = 72;

  if (priority === 1) return high;
  else if (priority <= 3) return medium;
  return low;
}
