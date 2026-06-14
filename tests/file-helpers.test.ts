import { describe, it, expect } from "vitest"

import { getBinaryFile, isBase64 } from "../src/core/file-helpers"

describe("file-helpers:isBase64", () => {
  it("detects the base64 marker prefix", () => {
    expect(isBase64("base64::abcd")).toBe(true)
    expect(isBase64("plain text")).toBe(false)
  })
})

describe("file-helpers:getBinaryFile", () => {
  it("decodes a base64 marker back to a buffer", () => {
    const encoded = `base64::${Buffer.from("hi").toString("base64")}`
    const decoded = getBinaryFile(encoded)
    expect(decoded?.toString()).toBe("hi")
  })

  it("returns null for non-base64 content", () => {
    expect(getBinaryFile("nope")).toBeNull()
  })
})
