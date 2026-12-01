import { readFileSync } from 'node:fs'
import { validateId, validateTitle, validateStatus, validatePriority, validateCategory,  validateHours} from './validators.js'

const fileContent = readFileSync('./requests.json', 'utf-8');
const requests = JSON.parse(fileContent);

function runValidation(id: number, field: string, validation: () => void) : void {
    try {
        validation();
        console.log(`REQ-${id}: Valid ${field}`);
    }
    catch (error) {
        if(error instanceof Error) {
            console.log(`REQ-${id}: ${error.message}`);
        }
    }
}

for (const request of requests) {
    runValidation(request.id, "id", () => validateId(request.id));
    runValidation(request.id, "title", () => validateTitle(request.title));
    runValidation(request.id, "category", () => validateCategory(request.category));
    runValidation(request.id, "priority", () => validatePriority(request.priority));
    runValidation(request.id, "status", () => validateStatus(request.status));
    runValidation(request.id, "hoursOpen", () => validateHours(request.hoursOpen));
    console.log('\n');
}