import * as clack from "@clack/prompts"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { selectPackageManager, selectPreset } from "../src/core/ui-prompts"

vi.mock("@clack/prompts", () => ({
  cancel: vi.fn(),
  confirm: vi.fn(),
  isCancel: vi.fn(() => false),
  select: vi.fn(),
  text: vi.fn(),
}))

beforeEach(() => {
  vi.clearAllMocks()
})

describe("ui-prompts:selectPreset", () => {
  it("returns the chosen preset id", async () => {
    vi.mocked(clack.select).mockResolvedValue("ts-cli")
    expect(await selectPreset()).toBe("ts-cli")
  })
})

describe("ui-prompts:selectPackageManager", () => {
  it("returns the chosen package manager", async () => {
    vi.mocked(clack.select).mockResolvedValue("pnpm")
    expect(await selectPackageManager()).toBe("pnpm")
  })
})
