import { defineConfig } from "tsdown"

export default defineConfig({
  banner: "#!/usr/bin/env node",
  entry: ["src/bin.ts"],
  format: ["esm"],
  minify: true,
  outExtensions: () => ({
    js: ".js",
  }),
})
