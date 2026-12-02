export class InvalidIdError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'InvalidIdError';
    }
}

export class InvalidTitleError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'InvalidTitleError';
    }
}

export class InvalidPriorityError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'InvalidPriorityError';
    }
}

export class InvalidCategoryError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'InvalidCategoryError';
    }
}

export class InvalidStatusError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'InvalidStatusError';
    }
}

export class InvalidHoursError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'InvalidHoursError';
    }
}