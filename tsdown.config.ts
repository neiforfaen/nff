import { defineConfig } from "tsdown"

export default defineConfig({
  banner: "#!/usr/bin/env node",
  entry: ["src/cli.ts"],
  format: ["esm"],
  minify: true,
  outExtensions: () => ({
    js: ".js",
  }),
})
