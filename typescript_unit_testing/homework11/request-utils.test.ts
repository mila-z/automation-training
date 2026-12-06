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

test('Should throw an error when ID is not an integer', () => {
    // Arrange 
    const id = 1.5;

    // Act 
    // Function so the error is not thrown before we reach the assertion
    const action = () => idFormatting(id);
    
    // Assert
    expect(action).toThrow('ID must be an integer');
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
        // (compare arrays by content not by reference)
        expect(result).toEqual(expected);
    });
});

test('Should throw an error when SLA hours are negative', () => {
    // Arrange
    const slaHours = -5;

    // Act
    const action = () => slaCalculation(slaHours);
    expect(action).toThrow('SLA hours cannot be negative');

    // Assert
})

describe('Overdue status is correctly determined', () => {
    // Arrange
    test.each([
        {
            scenario: 'dates are equal',
            currDate: [10, 6, 2026],
            deadline: [10, 6, 2026],
            expected: false
        },
        {
            scenario: 'current day is after deadline',
            currDate: [11, 6, 2026],
            deadline: [10, 6, 2026],
            expected: true
        },
        {
            scenario: 'current day is before deadline',
            currDate: [9, 6, 2026],
            deadline: [10, 6, 2026],
            expected: false
        },
        {
            scenario: 'current month is before dealine',
            currDate: [30, 6, 2026],
            deadline: [1, 7, 2026],
            expected: false
        },
        {
            scenario: 'current month is after deadline',
            currDate: [1, 7, 2026],
            deadline: [30, 6, 2026],
            expected: true
        },
        {
            scenario: 'current year is before deadline',
            currDate: [10, 6, 2025],
            deadline: [10, 6, 2026],
            expected: false
        },
        {
            scenario: 'current year is after deadline',
            currDate: [10, 6, 2027],
            deadline: [10, 6, 2026],
            expected: true
        }
    ] satisfies { 
        // ensure that each test case matches the required structure and that
        // currDate and deadline are inferred as [number, number, number] instead of number[]
        scenario: string;
        currDate: [number, number, number];
        deadline: [number, number, number];
        expected: boolean;
    }[])('Should return $expected when $scenario', ({ currDate, deadline, expected}) => {
        // Act
        const result = isOverdue(currDate, deadline);

        // Arrange
        expect(result).toBe(expected);
    });
});

describe('Title length is correctly validated', () => {
    // Arrange
    test.each([
        { length: 0, expected: false },
        { length: 4, expected: false },
        { length: 5, expected: true },
        { length: 6, expected: true },
        { length: 50, expected: true },
        { length: 99, expected: true },
        { length: 100, expected: true },
        { length: 101, expected: false }
    ])('Should return $expected for a title of length $length', ({ length, expected }) => {
        // Arrange
        // Generate the title matching the test criteria
        const title = 'a'.repeat(length);

        // Act
        const result = validTitle(title);

        // Assert
        expect(result).toBe(expected);
    });
});

describe('Category is correctly validated', () => {
    // Arrange
    test.each([
        {
            category: 'Water',
            allowed: ['Water', 'Waste', 'Roads'],
            expected: true
        },
        {
            category: 'SomeCategory',
            allowed: ['Water', 'Waste', 'Roads'],
            expected: false
        },
        {
            category: 'Water',
            allowed: [],
            expected: false
        },
        {
            category: 'water',
            allowed: ['Water', 'Waste'],
            expected: false
        },
        {
            category: '',
            allowed: ['Water', 'Waste'],
            expected: false
        },
        {
            category: 'Wat',
            allowed: ['Water'],
            expected: false
        },
        {
            category: ' Water ',
            allowed: ['Water'],
            expected: false
        },
        {
            category: 'Water',
            allowed: ['Water'],
            expected: true
        }
    ])('Should return $expected for category "$category" in $allowed', ({ category, allowed, expected }) => {
        // Act
        const result = isAllowedCategory(category, allowed);

        // Assert
        expect(result).toBe(expected);
    });
});

describe('Summary is properly formatted', () => {
    // Arrange
    test.each([
        {
            id: 1,
            title: 'Fix broken tree',
            priority: 2,
            expected: 'REQ-001: Fix broken tree (P2)'
        },
        {
            id: 12,
            title: 'Clear streets',
            priority: 1,
            expected: 'REQ-012: Clear streets (P1)'
        },
        {
            id: 123,
            title: 'Replace signs',
            priority: 3,
            expected: 'REQ-123: Replace signs (P3)'
        },
        {
            id: 1234,
            title: 'Paint roads',
            priority: 4,
            expected: 'REQ-1234: Paint roads (P4)'
        },
        {
            id: 5,
            title: 'Check equipment',
            priority: 5,
            expected: 'REQ-005: Check equipment (P5)'
        }
    ])('Should create summary $expected', ({ id, title, priority, expected }) => {
        // Act
        const result = createSummary(id, title, priority);

        // Assert
        expect(result).toBe(expected);
    });
});