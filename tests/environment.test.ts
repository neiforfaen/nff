import { describe, it, expect } from "vitest"

import { createMemoryEnvironment } from "../src/core/memory-environment"

describe("environment:createMemoryEnvironment", () => {
  it("captures written files in the output after finishRun", async () => {
    const { environment, output } = createMemoryEnvironment("/out")
    environment.startRun()
    await environment.writeFile("/out/src/index.ts", "export const x = 1")
    environment.finishRun()
    expect(output.files["src/index.ts"]).toBe("export const x = 1")
  })

  it("records executed commands instead of running them", async () => {
    const { environment, output } = createMemoryEnvironment("/out")
    environment.startRun()
    await environment.execute("git", ["init"], "/out")
    environment.finishRun()
    expect(output.commands).toStrictEqual([{ args: ["init"], command: "git" }])
  })
})
