import type { InvalidEntry, ServiceRequest, Status } from './types.js';
import {STATUSES} from './types.js'

export class ValidationError extends Error {
  constructor(public readonly field: string, message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

// Turn one unknown value from the file into a ServiceRequest, or throw a ValidationError.
// Rules: id is an integer, title has at least 5 characters, category is a non-empty string,
// priority is an integer 1-5, status is one of the Status values, hoursOpen is a number >= 0.
export function toRequest(value: unknown): ServiceRequest {
  if (typeof value !== 'object' || value === null) {
    throw new ValidationError('root', 'Must be an object');
  }
  const v = value as Record<string, unknown>;
  if (typeof v.id !== 'number' || !Number.isInteger(v.id)) {
    throw new ValidationError('id', 'Must be an integer');
  }
  if (typeof v.title !== 'string' || v.title.length < 5) {
    throw new ValidationError('title', 'At least 5 characters');
  }
  if (typeof v.category !== 'string' || v.category.length == 0) {
    throw new ValidationError('category', 'The category must be a non empty string');
  }
  if (typeof v.status !== 'string' || !STATUSES.includes(v.status as Status)) {
    throw new ValidationError('status', 'The status must be Submitted, In Review, or Resolved');
  }
  if (typeof v.priority !== 'number' || !Number.isInteger(v.priority) || v.priority < 1 || v.priority > 5) {
    throw new ValidationError('priority', 'Must be an integer between 1 and 5');
  }
  if (typeof v.hoursOpen !== 'number' || v.hoursOpen < 0 ) {
    throw new ValidationError('hoursOpen', 'Must be a number equal to or grater than 0');
  }
  return v as ServiceRequest;
}

// Validate every item. Valid ones go to `valid`, the rest to `invalid` with their index.
// Only catch ValidationError: anything else is a bug and must not be swallowed.
export function validateAll(raw: readonly unknown[]): { valid: ServiceRequest[]; invalid: InvalidEntry[] } {
  // const prevents reassignment, not modification of content.
  const valid: ServiceRequest[] = [];
  const invalid: InvalidEntry[] = [];

  for (const [index, request] of raw.entries()) {
    try {
      valid.push(toRequest(request));
    }
    catch (error) {
      if ( error instanceof ValidationError ) {
        invalid.push({index, field: error.field, message: error.message});
      }
      else {
        throw error;
      }
    }
  }

  return {valid, invalid};
}
