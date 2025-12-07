import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // this is the current react config configuration for the compiler (check in the future if it as benn updated and changed)
    react({
      babel: {
        plugins: [["babel-plugin-react-compiler", { target: "19" }]],
      },
    }),
  ],
  // yjis is called server proxy configuration, it mean whenever a request that start with the one inside the proxy, ex: /api or /images, it immediately went into the localhost:3000
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:3000",
      },
      "/images": {
        target: "http://localhost:3000",
      },
    },
  },
});
