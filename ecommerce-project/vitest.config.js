import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    // the environtment and global codeline are required for the integration test
    environment: "jsdom",
    globals: true,
    setupFiles: "./setupTests.js",
  },
});
