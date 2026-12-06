import type { RequestState, Action } from "./types.js";

/*
Submitted -Assign-> InReview
InReview -RequestInfo-> Waiting for info
Waiting for info -ProvideInfo-> InReview
InReview -Resolve-> Resolved
InReview -Reject-> Rejected
*/
export function transition(state: RequestState, action: Action, details: string): RequestState {
    switch (state.status) {
        case 'Submitted':
            if (action === 'Assign') {
                return {status: 'InReview', assignee: details};
            }
            break;

        case 'InReview':
            if (action === 'RequestInfo') {
                return {status: 'WaitingForInfo', question: details};
            }
            if (action === 'Resolve') {
                return {status: 'Resolved', resolution: details};
            }
            if (action === 'Reject') {
                return {status: 'Rejected', reason: details};
            }
            break;
        
        case 'WaitingForInfo':
            if (action === 'ProvideInfo') {
                return {status: 'InReview', assignee: details}
            }
            break;

        case 'Resolved':
        case 'Rejected':
            break;
    }

    throw new Error(`Invalid transition: ${state.status} -> ${action}`);
}