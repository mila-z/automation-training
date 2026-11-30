import {InvalidTitleError} from './errors.js'

export function validateTitleType(title: unknown): void {
    if (typeof title !== 'string') {
        throw new InvalidTitleError('Title must be a string!');
    }
}