import { describe, expect, it } from "vitest"

import { createPackageJSON } from "../src/core/package-json"
import type { Options, Preset } from "../src/types"

const preset: Preset = {
  basePackageJSON: {
    dependencies: { commander: "latest" },
    devDependencies: { "@types/node": "latest", typescript: "latest" },
    type: "module",
  },
  description: "A library",
  id: "ts-library",
  name: "TypeScript Library",
  templateDir: "/tmp/unused",
}

const options: Options = {
  git: true,
  install: true,
  packageManager: "pnpm",
  preset,
  projectName: "my-lib",
  targetDir: "/tmp/my-lib",
}

describe("package-json:createPackageJSON", () => {
  it("sets the project name", () => {
    expect(createPackageJSON(options).name).toBe("my-lib")
  })

  it("sorts dependencies and devDependencies", () => {
    const pkg = createPackageJSON(options)
    expect(Object.keys(pkg.devDependencies as object)).toStrictEqual([
      "@types/node",
      "typescript",
    ])
  })

  it("does not mutate the preset's base package json", () => {
    createPackageJSON(options)
    expect(preset.basePackageJSON.name).toBeUndefined()
  })
})
