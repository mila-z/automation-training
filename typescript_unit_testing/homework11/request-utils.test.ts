import { describe, test, expect } from 'vitest';
import { idFormatting,  slaCalculation, isOverdue, validTitle, isAllowedCategory, createSummary } from './request-utils.js';

// testing for id -> 0, 1, 12, 123, 1234, 1000 (tests for zero, one two three and four digits) 
describe('id is properly formatted', () => {
    // Arrange
    test.each([
        {id: 0, expected: 'REQ-000'},
        {id: 1, expected: 'REQ-001'},
        {id: 12, expected: 'REQ-012'},
        {id: 123, expected: 'REQ-123'},
        {id: 1234, expected: 'REQ-1234'},
        {id: 1000, expected: 'REQ-1000'}
    ])('Should format ID $id as $expected', ({id, expected}) => {
        // Act
        const result = idFormatting(id);

        //Assert
        expect(result).toBe(expected);
    });
});

// testing sla calculation
// test for zero days, not a full day, a full day and full hour, couple days and full hours, couple days and half hours
describe('slaCalculation', () => {
    // Arrange
    test.each([
        {slaHours: 0, expected: [0, 0]},
        {slaHours: 4, expected: [0, 4]},
        {slaHours: 23, expected: [0, 23]},
        {slaHours: 24, expected: [1, 0]},
        {slaHours: 25, expected: [1, 1]},
        {slaHours: 50, expected: [2, 2]},
        {slaHours: 25.5, expected: [1, 1.5]},
    ])('Should convert $slaHours hours to $expected', ({ slaHours, expected }) => {
        // Act
        const result = slaCalculation(slaHours);

        // Assert
        expect(result).toEqual(expected);
    });
});