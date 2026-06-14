import { describe, it, expect } from "vitest"

import { createMemoryEnvironment } from "../src/core/environment"
import { setupGit } from "../src/core/git"

describe("git:setupGit", () => {
  it("runs git init in the target directory", async () => {
    const { environment, output } = createMemoryEnvironment("/out")
    await setupGit(environment, "/out")
    expect(output.commands).toStrictEqual([{ args: ["init"], command: "git" }])
  })
})
