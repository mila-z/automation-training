import {InvalidPriorityError, InvalidCategoryError, InvalidIdError, InvalidStatusError, InvalidTitleError, InvalidHoursError} from './errors.js'

export function validateId(id: unknown) {
    if (typeof id !== 'number') {
        throw new InvalidIdError('Id must be a number!');
    }
    else if (!Number.isInteger(id)) {
        throw new InvalidIdError('Id must be an integer!');
    }
    else if (id < 0) {
        throw new InvalidIdError('Id must be >= 0!');
    }

}

export function validateTitle(title: unknown): void {
    if (typeof title !== 'string') {
        throw new InvalidTitleError('Title must be a string!');
    }
    else if (title.length === 0) {
        throw new InvalidTitleError('Title must not be an empty string!');
    }
}

export function validateCategory(category: unknown): void {
    if (typeof category !== 'string') {
        throw new InvalidCategoryError('Category must be a string!');
    }
}

export function validatePriority(priority: unknown): void {
    if (typeof priority !== 'number') {
        throw new InvalidPriorityError('Priority must be a number!');
    }
    else if (!Number.isInteger(priority)) {
        throw new InvalidPriorityError('Priority must be an integer!');
    }
    else if (priority < 1 || priority > 5) {
        throw new InvalidPriorityError('Priority must be between 1 and 5');
    } 
}

export function validateStatus(status: unknown): void {
    const validStatuses = [
        'Submitted',
        'In Review',
        'Waiting for Info',
        'Resolved'
    ];

    if (typeof status !== 'string' || !validStatuses.includes(status)) {
        throw new InvalidStatusError('Status must be Submitted, In Review, Waiting for Info, or Resolved');
    }
}

export function validateHours(hours: unknown): void {
    if (typeof hours !== 'number') {
        throw new InvalidHoursError('HoursOpen must be a number!');
    }
}