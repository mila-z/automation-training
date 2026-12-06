import {describe, test, expect} from 'vitest';
import {transition} from './transition.js';
import type {RequestState, Action} from './types.js'

describe('Check valid request transitions', () => {
    // Arrange
    test.each([
        {
            "state": { "status": "Submitted" },
            "action": "Assign",
            "details": "Pesho",
            "expected": {
                "status": "InReview",
                "assignee": "Pesho"
            }
        },
        {
            "state": {
                "status": "InReview",
                "assignee": "Pesho"
            },
            "action": "RequestInfo",
            "details": "Why",
            "expected": {
                "status": "WaitingForInfo",
                "question": "Why"
            }
        },
        {
            "state": {
                "status": "WaitingForInfo",
                "question": "Why"
            },
            "action": "ProvideInfo",
            "details": "Because",
            "expected": {
                "status": "InReview",
                "assignee": "Because"
            }
        },
        {
            "state": {
                "status": "InReview",
                "assignee": "Pesho"
            },
            "action": "Resolve",
            "details": "Allesgud",
            "expected": {
                "status": "Resolved",
                "resolution": "Allesgud"
            }
        },
        {
            "state": {
                "status": "InReview",
                "assignee": "Pesho"
            },
            "action": "Reject",
            "details": "Allesbad",
            "expected": {
                "status": "Rejected",
                "reason": "Allesbad"
            }
        }
    ] satisfies{
        state: RequestState;
        action: Action;
        details: string;
        expected: RequestState;
    }[]) (
        'Should transition from $state.status to $expected.status using $action', 
        ({state, action, details, expected}) => {
            // Act
            const result = transition(state, action, details);

            // Assert
            expect(result).toEqual(expected);
        });
});


describe('Check invalid request transitions', () => {
    // Arrange
    test.each([
        {
            "state": { "status": "Submitted" },
            "action": "Resolve",
            "details": "Lightning mcqueen"
        },
        {
            "state": {
                "status": "InReview",
                "assignee": "Pesho"
            },
            "action": "Assign",
            "details": "Gosho"
        },
        {
            "state": {
                "status": "WaitingForInfo",
                "question": "Why"
            },
            "action": "Resolve",
            "details": "Because."
        },
        {
            "state": {
                "status": "Resolved",
                "resolution": "Allesgud"
            },
            "action": "Assign",
            "details": "Pesho"
        },
        {
            "state": {
                "status": "Rejected",
                "reason": "Allesbad"
            },
            "action": "Assign",
            "details": "Pesho"
        }
    ] satisfies {
        state: RequestState;
        action: Action;
        details: string;
    }[]) (
        'Should throw an error when applying $action to $state.status',
        ({ state, action, details}) => {
            // Arrange
            const expected = `Invalid transition: ${state.status} -> ${action}`;

            // Act 
            const calling = () => transition(state, action, details);

            // Assert
            expect(calling).toThrow(expected);
        }
    );
});