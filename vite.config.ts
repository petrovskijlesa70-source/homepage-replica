import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    tanstackStart({ server: { entry: "server" } }),
    nitro({ preset: "vercel" }),
    react(),
    tailwindcss(),
  ],
  resolve: { tsconfigPaths: true },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "css-lessons",
              test: /[\\/]src[\\/]lessons[\\/]lesson-css-(?:0[1-9]|10)(?:-theory)?\./,
            },
            {
              name: "standalone-course-exercises",
              test: /[\\/]src[\\/]lessons[\\/]course-first-exercises\./,
            },
          ],
        },
      },
    },
  },
});
