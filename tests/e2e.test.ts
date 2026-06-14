import { execFileSync } from "node:child_process"
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import path from "node:path"

import { afterAll, describe, expect, it } from "vitest"

const workDir = mkdtempSync(path.resolve(tmpdir(), "nff-e2e-"))

afterAll(() => {
  rmSync(workDir, { force: true, recursive: true })
})

describe("e2e:create", () => {
  it("scaffolds a ts-library project without install or git", () => {
    execFileSync("pnpm", ["build"], { stdio: "inherit" })

    execFileSync(
      "node",
      [
        path.resolve("dist/bin.js"),
        "create",
        "demo-lib",
        "--preset",
        "ts-library",
        "--no-install",
        "--no-git",
        "--yes",
      ],
      { cwd: workDir, stdio: "inherit" }
    )

    const projectDir = path.resolve(workDir, "demo-lib")
    expect(existsSync(path.resolve(projectDir, "src/index.ts"))).toBe(true)
    expect(existsSync(path.resolve(projectDir, ".gitignore"))).toBe(true)

    const pkg = JSON.parse(
      readFileSync(path.resolve(projectDir, "package.json"), "utf-8")
    )
    expect(pkg.name).toBe("demo-lib")
    expect(pkg.devDependencies.typescript).toMatch(/^(?<version>\^\d|latest$)/u)
  }, 120_000)
})
