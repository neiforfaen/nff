import { existsSync } from "node:fs"

import { describe, it, expect } from "vitest"

import { getPresetById, getPresets, presetToBundle } from "../src/core/presets"

describe("presets:registry", () => {
  it("exposes the three built-in presets", () => {
    expect(
      getPresets()
        .map((p) => p.id)
        .toSorted()
    ).toStrictEqual(["node-service", "ts-cli", "ts-library"])
  })

  it("resolves a preset by id", () => {
    expect(getPresetById("ts-library")?.name).toBe("TypeScript Library")
  })

  it("returns undefined for an unknown id", () => {
    expect(getPresetById("nope")).toBeUndefined()
  })

  it("points each preset at an existing template directory", () => {
    for (const preset of getPresets()) {
      expect(existsSync(preset.templateDir)).toBe(true)
    }
  })

  it("lists the ts-library template files via the bundle", async () => {
    const preset = getPresets().find((p) => p.id === "ts-library")
    if (!preset) {
      throw new Error("ts-library preset not found")
    }
    const bundle = presetToBundle(preset)
    const files = await bundle.getFiles()
    expect(files).toContain("src/index.ts")
    expect(files).toContain("README.md.ejs")
    expect(files).not.toContain("package.json")
  })

  it("lists ts-cli files including the bin entry", async () => {
    const preset = getPresetById("ts-cli")
    if (!preset) {
      throw new Error("ts-cli preset not found")
    }
    const bundle = presetToBundle(preset)
    const files = await bundle.getFiles()
    expect(files).toContain("src/bin.ts")
  })

  it("lists node-service files including the entrypoint", async () => {
    const preset = getPresetById("node-service")
    if (!preset) {
      throw new Error("node-service preset not found")
    }
    const bundle = presetToBundle(preset)
    const files = await bundle.getFiles()
    expect(files).toContain("src/index.ts")
  })
})
