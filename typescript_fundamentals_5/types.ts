export type Status = 'Submitted' | 'In Review' | 'Waiting for Info' | 'Resolved';

export interface ServiceRequest {
    id: number;
    title: string;
    category: string;
    priority: number;
    status: Status;
    hoursOpen: number;
}