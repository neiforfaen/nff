import { describe, it, expect } from "vitest"

import { setupGit } from "../src/core/git"
import { createMemoryEnvironment } from "../src/core/memory-environment"

describe("git:setupGit", () => {
  it("runs git init in the target directory", async () => {
    const { environment, output } = createMemoryEnvironment("/out")
    await setupGit(environment, "/out")
    expect(output.commands).toStrictEqual([{ args: ["init"], command: "git" }])
  })
})
