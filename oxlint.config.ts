import { defineConfig } from "oxlint"
import core from "ultracite/oxlint/core"

export default defineConfig({
  extends: [core],
  // templates/ are intentionally linted by oxlint (its ignorePatterns don't
  // exclude them); keep template .ts files ultracite-clean.
  ignorePatterns: core.ignorePatterns ?? [],
})
