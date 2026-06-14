import { describe, it, expect } from "vitest"

import { server } from "../src/index"

describe("server", () => {
  it("is created", () => {
    expect(server).toBeDefined()
  })
})
