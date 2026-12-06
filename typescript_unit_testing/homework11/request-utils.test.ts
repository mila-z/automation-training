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