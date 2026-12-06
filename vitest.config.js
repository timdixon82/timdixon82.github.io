import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    include: ['assets/**/*.test.js'],
    testTimeout: 30000,
    // Node 25 and later ship a built-in localStorage that hides the jsdom one.
    execArgv: ['--no-experimental-webstorage'],
  },
});
