import type { InvalidEntry, Report, ServiceRequest, ReportLine, CategoryReportLine, CategoryReport } from './types.js';
import { slaHours, overdueHours } from './sla.js';

// Group the valid requests by status. Inside each group, overdue requests come first.
// Do not mutate the input array.
export function buildReport(valid: readonly ServiceRequest[]): Report {
  const submitted: ServiceRequest[] = valid.filter( request => request.status === "Submitted");
  const inReview: ServiceRequest[] = valid.filter(request => request.status === "In Review");
  const resolved: ServiceRequest[] = valid.filter(request => request.status === "Resolved");

  // sorts in ascending order (overdueHours returns how many hours past SLA -> 0 on time/resolved)
  submitted.sort((a, b) => overdueHours(b) - overdueHours(a));
  inReview.sort((a, b) => overdueHours(b) - overdueHours(a));
  resolved.sort((a, b) => overdueHours(b) - overdueHours(a));

  // create reportLine[] objects from the ServiceRequest[] objects
  const submittedLine: ReportLine[] = submitted.map(request => ({
    request: request,
    slaHours: slaHours(request.priority),
    overdueHours: overdueHours(request)
  }));

  const inReviewLine: ReportLine[] = inReview.map(request => ({
    request: request,
    slaHours: slaHours(request.priority),
    overdueHours: overdueHours(request)
  }));

  const resolvedLine: ReportLine[] = resolved.map(request => ({
    request: request,
    slaHours: slaHours(request.priority),
    overdueHours: overdueHours(request)
  }));

  // create and return the result
  const result: Report = {
    'Submitted': submittedLine,
    'In Review': inReviewLine,
    'Resolved': resolvedLine 
  };

  return result;
}

// Organize all valid requests by their category and calculate the number of requests and the average 
// hours open for each category
export function buildReportByCategory(valid: readonly ServiceRequest[]) : CategoryReport {
  const groups: Record<string, ServiceRequest[]> = Object.create(null);

  // initialize 
  for (const request of valid) {
    if (!groups[request.category]) {
      groups[request.category] = [];
    }

    groups[request.category].push(request);
  }

  const result: CategoryReport = Object.create(null);

  for (const [category, requests] of Object.entries(groups)) {
    // let totalHours = 0;
    // for (const request of requests) {
    //   totalHours += request.hoursOpen;
    // }
    const totalHours = requests.reduce(
      (total, request) => total + request.hoursOpen,
      0
    );

    result[category] = {
      count: requests.length,
      averageHoursOpen: totalHours / requests.length
    };
  }

  return result;
}

// Print every status group with its requests, then the invalid items with index, field and message.
export function printReport(report: Report, invalid: readonly InvalidEntry[]): void {
  for (const [status, reportLines] of Object.entries(report)) {
    console.log(`${status}`);
    // for (const line of reportLines) {
    //   console.log(`${line.request.title}, ${line.slaHours}, ${line.overdueHours}`);
    // }
    reportLines.forEach(line => console.log(`${line.request.title}, ${line.slaHours}, ${line.overdueHours}`));
  }

  // for(const entry of invalid) {
  //   console.log(`${entry.index} - ${entry.field} - ${entry.message}`);
  // }
  invalid.forEach(entry => console.log(`${entry.index} - ${entry.field} - ${entry.message}`));
}
