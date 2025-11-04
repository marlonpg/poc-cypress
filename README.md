# Cypress POC

Simple Cypress testing proof of concept with a local test page.

## Setup

1. Install dependencies:
   ```
   npm install
   ```

## Running the Application

1. Start the local server:
   ```
   npm start
   ```
   The app will be available at http://localhost:3000

## Running Cypress Tests

### Option 1: Run tests headlessly
```
npm run cy:run
```

### Option 2: Open Cypress Test Runner
```
npm run cy:open
```

## Test Description

The test performs the following actions:
- Visits the local test page
- Types "Cypress testing" in the search input
- Clicks the search button
- Verifies search results appear
- Confirms the search term is displayed correctly

## Project Structure

- `index.html` - Simple test page with search functionality
- `server.js` - Node.js server to serve the test page
- `cypress/e2e/sample.cy.js` - Cypress test file
- `cypress.config.js` - Cypress configuration