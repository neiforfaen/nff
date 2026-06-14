import { describe, it, expect } from "vitest"

import {
  DEFAULT_PACKAGE_MANAGER,
  getPackageManager,
  getPackageManagerInstallCommand,
  getPackageManagerScriptCommand,
} from "../src/core/package-manager"

describe("package-manager:getPackageManager", () => {
  it("detects pnpm from the npm user agent", () => {
    expect(getPackageManager("pnpm/9.0.0 node/v24")).toBe("pnpm")
  })

  it("falls back to the default when no user agent is set", () => {
    expect(getPackageManager()).toBe(DEFAULT_PACKAGE_MANAGER)
  })
})

describe("package-manager:commands", () => {
  it("builds the pnpm install command", () => {
    expect(getPackageManagerInstallCommand("pnpm")).toStrictEqual({
      args: ["install"],
      command: "pnpm",
    })
  })

  it("builds an npm run-script command", () => {
    expect(getPackageManagerScriptCommand("npm", ["dev"])).toStrictEqual({
      args: ["run", "dev"],
      command: "npm",
    })
  })

  it("builds a pnpm run-script command without the run keyword", () => {
    expect(getPackageManagerScriptCommand("pnpm", ["dev"])).toStrictEqual({
      args: ["dev"],
      command: "pnpm",
    })
  })
})
