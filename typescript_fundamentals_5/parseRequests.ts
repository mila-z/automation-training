import { readFileSync } from 'node:fs'
import { validateTitleType } from './validators.js'

const fileContent = readFileSync('./requests.json', 'utf-8');
const requests = JSON.parse(fileContent);

for (const request of requests) {
    try {
        validateTitleType(request.title);

        console.log(`REQ-${request.id}: Valid title`);
    }
    catch (error) {
        if (error instanceof Error) {
            console.log(`REQ-${request.id}: ${error.message}`);
        }
    }
}