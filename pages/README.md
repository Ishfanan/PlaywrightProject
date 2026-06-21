# AccuKnox User Management Tests

## Project Overview

This project contains Playwright automation scripts for the User Management module of OrangeHRM.

### Application Under Test
https://opensource-demo.orangehrmlive.com/

### Test Scenarios Automated

- Login to OrangeHRM
- Navigate to Admin Module
- Add New User
- Search User
- Edit User Details
- Validate Updated User Details
- Delete User

## Technology Stack

- Playwright
- JavaScript
- Node.js

## Project Structure

```text
pages/
tests/
playwright.config.js
package.json
README.md
```

## Prerequisites

- Node.js installed
- Playwright installed
- Git installed

## Installation

```bash
npm install
npx playwright install
```

## Running the Tests

### Run All Tests

```bash
npx playwright test
```

### Run Specific Test

```bash
npx playwright test tests/logintest.spec.js
```

### Run in Chromium

```bash
npx playwright test --project=chromium
```

### Run in Headed Mode

```bash
npx playwright test --headed
```

## Playwright Version

Check the installed version using:

```bash
npx playwright --version
```

Replace the version below with your actual installed version:

```text
Playwright Version: 1.xx.x
```

## Test Credentials

Username: Admin

Password: admin123

## Author

**Ishfana Noushad**

B.Tech in Computer Science and Engineering

Software Testing Intern

Email: ishfananoushad23@gmail.com