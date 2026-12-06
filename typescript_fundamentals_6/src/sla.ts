import type { ServiceRequest } from './types.js';

// SLA rules: priority 1 → 4 hours, priority 2-3 → 24 hours, priority 4-5 → 72 hours.
// Resolved requests are never overdue.
// Tip: no magic numbers. Give every number a name.
export function slaHours(priority: number): number {
  const urgent: number = 4;
  const medium: number = 24;
  const low: number = 72;

  if (priority === 1) return urgent;
  else if (priority <=  3) return medium;
  return low;
}

// How many hours past its SLA the request is (0 when on time or resolved)
export function overdueHours(r: ServiceRequest): number {
  if (r.status === 'Resolved') return 0;

  const sla = slaHours(r.priority);
  const past = r.hoursOpen - sla;

  if (past <= 0) return 0;
  
  return past;
}
