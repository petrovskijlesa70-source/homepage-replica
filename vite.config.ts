import tailwindcss from "@tailwindcss/vite";
import netlify from "@netlify/vite-plugin-tanstack-start";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tanstackStart({ server: { entry: "server" } }), netlify(), react(), tailwindcss()],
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
