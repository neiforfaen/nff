import { spawn } from "node:child_process"
import { existsSync } from "node:fs"
import { appendFile, mkdir, writeFile } from "node:fs/promises"
import path from "node:path"

import type { Environment } from "../types"
import { getBinaryFile } from "./file-helpers"

/* oxlint-disable no-empty-function */
const NOOP_UI = {
  appName: "nff",
  error: () => {},
  info: () => {},
  intro: () => {},
  outro: () => {},
  spinner: () => ({ start: () => {}, stop: () => {} }),
  warn: () => {},
}
/* oxlint-enable no-empty-function */

export const createDefaultEnvironment = (): Environment => {
  let errors: string[] = []

  return {
    appendFile: async (filePath: string, contents: string) => {
      await mkdir(path.dirname(filePath), { recursive: true })
      await appendFile(filePath, contents)
    },
    execute: (command, args, cwd, options) =>
      // oxlint-disable-next-line promise/avoid-new, promise/param-names
      new Promise((resolve) => {
        const child = spawn(command, args, {
          cwd,
          stdio: options?.inherit ? "inherit" : ["ignore", "pipe", "pipe"],
        })
        let stdout = ""
        let settled = false
        child.stdout?.on("data", (chunk) => {
          stdout += chunk
        })
        const fail = () => {
          if (settled) {
            return
          }
          settled = true
          errors.push(
            `Command "${command} ${args.join(" ")}" did not run successfully. Please run it manually in your project.`
          )
          resolve({ stdout: "" })
        }
        child.on("error", fail)
        child.on("close", (code) => {
          if (settled) {
            return
          }
          if (code === 0) {
            settled = true
            resolve({ stdout })
          } else {
            fail()
          }
        })
      }),
    exists: (filePath: string) => existsSync(filePath),
    // oxlint-disable-next-line no-empty-function
    finishRun: () => {},
    getErrors: () => errors,
    startRun: () => {
      errors = []
    },
    writeFile: async (filePath: string, contents: string) => {
      await mkdir(path.dirname(filePath), { recursive: true })
      await writeFile(filePath, contents)
    },
    writeFileBase64: async (filePath: string, base64Contents: string) => {
      const buffer = getBinaryFile(base64Contents)
      if (buffer === null) {
        throw new Error("Expected base64-encoded content")
      }
      await mkdir(path.dirname(filePath), { recursive: true })
      await writeFile(filePath, buffer)
    },

    ...NOOP_UI,
  }
}
