import { describe, it, expect } from "vitest"

import {
  formatCommand,
  sanitizePackageName,
  sortObject,
  validateProjectName,
} from "../src/utils"

describe("utils:formatCommand", () => {
  it("joins a command and its args", () => {
    expect(formatCommand({ args: ["run", "dev"], command: "pnpm" })).toBe(
      "pnpm run dev"
    )
  })
})

describe("utils:sortObject", () => {
  it("sorts object keys alphabetically", () => {
    expect(Object.keys(sortObject({ a: "2", b: "1" }))).toStrictEqual([
      "a",
      "b",
    ])
  })
})

describe("utils:sanitizePackageName", () => {
  it("lowercases and hyphenates", () => {
    expect(sanitizePackageName("My App")).toBe("my-app")
  })
})

describe("utils:validateProjectName", () => {
  it("accepts a valid name", () => {
    expect(validateProjectName("my-lib").valid).toBe(true)
  })

  it("rejects an empty name", () => {
    expect(validateProjectName("   ").valid).toBe(false)
  })

  it("rejects uppercase names", () => {
    expect(validateProjectName("MyLib").valid).toBe(false)
  })
})
