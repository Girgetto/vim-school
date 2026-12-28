import { defineConfig } from "vite";

export default defineConfig({
  base: "./", // works under https://<user>.github.io/<repo>/ and on a custom domain
  server: { fs: { allow: [".."] } }, // the cheat sheets are read from the module READMEs
  build: { chunkSizeWarningLimit: 900 },
});
