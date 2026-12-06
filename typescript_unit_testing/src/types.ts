export type Status = 'Submitted' | 'In Review' | 'Resolved';
export const STATUSES: readonly Status[] = ['Submitted', 'In Review', 'Resolved'];

export type ServiceRequest = {
  id: number;
  title: string;
  category: string;
  priority: number;
  status: Status;
  hoursOpen: number;
};