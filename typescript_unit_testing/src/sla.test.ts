import { describe, test, expect } from 'vitest';
import { slaHours } from './sla.js';
import { ServiceRequest } from './types.js';

describe ('slaHours', () => {
    test('returns 4 hours for priority 1', () => {
        expect(slaHours(1)).toBe(4);
    });
});

// AAA model: Arrange, Act, Assert
test('marks an open P1 request as overdue after 5 hours', () => {
    // Arrange 
    const request: ServiceRequest = {
        id: 1, title: 'Street light', priority: 1, status: 'Submitted', hoursOpen: 5
    };

    // Act
    const result = isOverdue(request);

    // Assert
    expect(result).toBe(true);
});