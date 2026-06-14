import { cancel } from "@clack/prompts"
import { describe, it, expect, vi } from "vitest"

import { withCancel } from "../src/utils"

vi.mock("@clack/prompts", () => ({
  cancel: vi.fn(),
  isCancel: vi.fn((value: unknown) => value === "___CANCEL_SYMBOL___"),
}))

describe("utils:withCancel", () => {
  it("returns the resolved value when promise completes normally", async () => {
    const value = "user input"
    const promise = Promise.resolve(value)
    const result = await withCancel(promise)
    expect(result).toBe(value)
  })

  it("calls cancel() and exits with code 0 when cancelled", async () => {
    const exitSpy = vi.spyOn(process, "exit").mockImplementation(() => {
      throw new Error("process.exit called")
    })

    const promise = Promise.resolve("___CANCEL_SYMBOL___")

    try {
      await withCancel(promise)
    } catch {
      // Expected from mocked process.exit
    }

    expect(cancel).toHaveBeenCalledWith("Operation cancelled.")
    expect(exitSpy).toHaveBeenCalledWith(0)

    exitSpy.mockRestore()
  })

  it("preserves different value types", async () => {
    const objectValue = { count: 42, name: "test" }
    const result = await withCancel(Promise.resolve(objectValue))
    expect(result).toStrictEqual(objectValue)
  })

  it("propagates promise rejections", async () => {
    const error = new Error("test error")
    await expect(withCancel(Promise.reject(error))).rejects.toThrow(
      "test error"
    )
  })
})
