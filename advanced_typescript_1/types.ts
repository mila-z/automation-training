export type RequestState = {status: 'Submitted'} | 
                            {status: 'InReview'; assignee: string} | 
                            {status: 'WaitingForInfo'; question: string} | 
                            {status: 'Resolved'; resolution: string} | 
                            {status: 'Rejected'; reason: string};

export type Action = 'Assign' |
                    'Resolve' | 
                    'Reject' | 
                    'RequestInfo' | 
                    'ProvideInfo';