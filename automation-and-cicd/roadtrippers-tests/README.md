# Roadtrippers UI Automation Project

## Overview
This repository contains an automated functional test suite for the **Roadtrippers Maps** trip planning feature. The project is built using **Playwright** with **TypeScript**, following the **Page Object Model (POM)** design pattern for maximum maintainability and scalability.

## Project Structure
* `pages/`: Contains Page Object classes (logic encapsulation).
    * `BasePage.ts`: Shared methods like overlay/cookie handling.
    * `PlannerPage.ts`: Core logic for trip planning and assertions.
* `tests/`: Contains the test specifications.
    * `happy-path.spec.ts`: Happy Path and Edge Case scenarios.
* `playwright.config.ts`: Global configuration (browsers, timeouts, reports).

## Prerequisites
Before running the tests, ensure you have the following installed:
* [Node.js](https://nodejs.org/) (v16 or higher)
* npm (comes with Node.js)

## Setup Instructions
1.  **Clone the repository** (or extract the project files).
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Install Playwright Browsers**:
    ```bash
    npx playwright install
    ```

## Execution Instructions
You can run the tests in different modes:

* **Run all tests (Headless mode)**:
    ```bash
    npx playwright test
    ```
* **Run tests in Headed mode (Visible browser)**:
    ```bash
    npx playwright test --headed
    ```
* **Run a specific test file**:
    ```bash
    npx playwright test tests/happy-path.spec.ts
    ```

## Test Reporting
After the tests complete, Playwright generates a detailed HTML report. To view it, run:
```bash
npx playwright show-report

## Project Notes & Decisions

* **Test Scope**: The test suite focuses on the core functional flow (manual trip planning). The "AI Trip Generator" was intentionally excluded from this phase to prioritize the stability of the primary user journey.
* **Sign-Up Process**: During development, a bug was identified in the website\'s registration system. To ensure the test remains reliable, the assertion verifies the visibility of the Sign-Up form, confirming the user has successfully reached the final step of the planning funnel.
* **AI Assistance**: AI tools were used during the development process to assist with boilerplate code and documentation structure. However, the Page Object Model (POM) architecture and specific synchronization strategies (handling overlays, input delays) were manually refined to match the application\'s unique behavior.
 