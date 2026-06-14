import { describe, it, expect, vi, afterEach } from "vitest"

import { resolvePackageJSONLatest } from "../src/core/npm-resolver"

afterEach(() => {
  vi.unstubAllGlobals()
})

describe("npm-resolver:resolvePackageJSONLatest", () => {
  it("replaces 'latest' with the pinned version from the registry", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => ({
        json: () => ({ version: "1.2.3" }),
        ok: true,
      }))
    )

    const result = await resolvePackageJSONLatest({
      dependencies: { commander: "latest" },
      devDependencies: { typescript: "^6.0.0" },
    })

    expect(result.dependencies).toStrictEqual({ commander: "^1.2.3" })
    expect(result.devDependencies).toStrictEqual({ typescript: "^6.0.0" })
  })

  it("leaves the value as 'latest' when the registry call fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => ({ ok: false }))
    )

    const result = await resolvePackageJSONLatest({
      dependencies: { unknownpkg: "latest" },
    })

    expect(result.dependencies).toStrictEqual({ unknownpkg: "latest" })
  })
})
