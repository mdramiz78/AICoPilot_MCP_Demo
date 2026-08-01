Run Playwright tests via Docker

This project includes a Dockerfile and docker-compose.yml so you can run Playwright tests without installing Node or browsers locally.

Prerequisites
- Docker Engine and Docker Compose v2 installed on your machine.

How to run
1. Clone the repository (if not already):
   git clone https://github.com/mdramiz78/AICoPilot_MCP_Demo.git
   cd AICoPilot_MCP_Demo

2. Build and run tests (single command):
   docker compose up --build

   The tests will run inside the container. When finished the container exits.

3. View results
- Playwright generates an HTML report at playwright-report/index.html. Because the repository is bind-mounted into the container, the report will appear in the project's playwright-report folder on your host.

Notes
- The container uses the official Playwright Docker image which already contains browsers. The build runs `npm ci` and `npx playwright install` inside the container.
- If you want to run tests in headed mode (show browser UI), additional configuration is required to forward an X server or use VNC — let me know if you want that.
- To run a different command inside the container (for example, to run a single test file), use:
  docker compose run --rm playwright-tests npm test -- tests/login.spec.js

Cleaning up
- Remove the container and build cache:
  docker compose down --volumes --rmi local
