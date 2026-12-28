import { defineConfig } from "@playwright/test";

// Set CHROMIUM_PATH to use a browser that is already installed.
const executablePath = process.env.CHROMIUM_PATH;

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  use: { baseURL: "http://localhost:4173", launchOptions: executablePath ? { executablePath } : {} },
  webServer: { command: "npm run preview -- --port 4173 --strictPort", port: 4173, reuseExistingServer: !process.env.CI },
});
