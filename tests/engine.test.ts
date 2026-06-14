import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"

import { createApp } from "../src/core/engine"
import { createMemoryEnvironment } from "../src/core/memory-environment"
import { getPresetById } from "../src/core/presets"
import type { Options } from "../src/types"

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(() => ({
      json: () => ({ version: "1.0.0" }),
      ok: true,
    }))
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
})

const makeOptions = (targetDir: string): Options => {
  const preset = getPresetById("ts-library")
  if (!preset) {
    throw new Error("ts-library preset missing")
  }
  return {
    git: true,
    install: false,
    packageManager: "pnpm",
    preset,
    projectName: "my-lib",
    targetDir,
  }
}

describe("engine:createApp", () => {
  it("writes rendered template files and a generated package.json", async () => {
    const { environment, output } = createMemoryEnvironment("/out")
    await createApp(environment, makeOptions("/out"))

    expect(output.files["src/index.ts"]).toContain("hello")
    expect(output.files[".gitignore"]).toContain("node_modules")
    expect(output.files["README.md"]).toContain("# my-lib")

    const pkg = JSON.parse(output.files["package.json"])
    expect(pkg.name).toBe("my-lib")
    expect(pkg.devDependencies.typescript).toBe("^1.0.0")
  })

  it("runs git init but skips install when install is false", async () => {
    const { environment, output } = createMemoryEnvironment("/out")
    await createApp(environment, makeOptions("/out"))

    const commands = output.commands.map(
      (c) => `${c.command} ${c.args.join(" ")}`
    )
    expect(commands).toContain("git init")
    expect(commands.some((c) => c.includes("install"))).toBe(false)
  })
})
