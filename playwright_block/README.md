# This is the directory with homeworks and exercises from the part of the course that focuses on playwright 

## Prerequisites
Make sure you have Node.js, npm and Git installed

## How to run tests
1. Clone the repository
```bash
git clone https://github.com/mila-z/automation-training.git
cd automation-training
```

2. Fetch the PR into a new local branch
```bash
git fetch origin pull/12/head:pr-12
```

3. Switch to the newly created branch
```bash
git switch pr-12
```

4. Navigate to the homework directory
```bash
cd playwright_block
```

5. Install the project dependencies
```bash
npm ci
```

6. Install the Playwright browsers
```bash
npx playwright install
```

7. Run the tests
```bash
npx playwright test
```