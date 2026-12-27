import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  timeout: 90_000,
  workers: 2,
  use: {
    baseURL: 'http://127.0.0.1:4173',
    launchOptions: { executablePath: process.env.CHROMIUM_PATH || undefined },
    reducedMotion: 'reduce',
    trace: 'off',
  },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort --bypass-lock',
    url: 'http://127.0.0.1:4173',
  },
  projects: [360, 390, 768, 1024, 1440].map(width => ({
    name: String(width),
    use: { viewport: {width, height: width === 768 ? 1024 : width === 1440 ? 900 : width === 360 ? 800 : 844}, hasTouch: width < 1024 },
  })),
})
