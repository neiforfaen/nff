import { describe, it, expect } from "vitest"

import { normalizeOptions } from "../src/commands/create"

describe("create:normalizeOptions", () => {
  it("resolves a preset id and project name into Options", () => {
    const options = normalizeOptions({
      git: false,
      install: false,
      packageManager: "pnpm",
      preset: "ts-library",
      projectName: "my-lib",
    })
    expect(options?.projectName).toBe("my-lib")
    expect(options?.preset.id).toBe("ts-library")
    expect(options?.git).toBe(false)
  })

  it("defaults git and install to true when unset", () => {
    const options = normalizeOptions({
      preset: "ts-cli",
      projectName: "my-lib",
    })
    expect(options?.git).toBe(true)
    expect(options?.install).toBe(true)
  })

  it("returns undefined when no project name can be resolved", () => {
    expect(normalizeOptions({ preset: "ts-cli" })).toBeUndefined()
  })

  it("throws on an unknown preset id", () => {
    expect(() =>
      normalizeOptions({ preset: "nope", projectName: "x" })
    ).toThrow(/Unknown preset/u)
  })
})
