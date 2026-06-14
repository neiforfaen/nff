import { spawn } from "node:child_process"
import { existsSync } from "node:fs"
import { appendFile, mkdir, writeFile } from "node:fs/promises"
import path from "node:path"

import { memfs } from "memfs"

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

export interface MemoryEnvironmentOutput {
  commands: { args: string[]; command: string }[]
  files: Record<string, string>
}

export const createMemoryEnvironment = (returnPathsRelativeTo = "") => {
  const environment = createDefaultEnvironment()
  const output: MemoryEnvironmentOutput = { commands: [], files: {} }
  const { fs, vol } = memfs({})

  environment.writeFile = (filePath: string, contents: string) => {
    fs.mkdirSync(path.dirname(filePath), { recursive: true })
    fs.writeFileSync(filePath, contents)
    return Promise.resolve()
  }
  environment.appendFile = (filePath: string, contents: string) => {
    fs.mkdirSync(path.dirname(filePath), { recursive: true })
    fs.appendFileSync(filePath, contents)
    return Promise.resolve()
  }
  environment.writeFileBase64 = (filePath: string, contents: string) => {
    fs.mkdirSync(path.dirname(filePath), { recursive: true })
    fs.writeFileSync(filePath, contents)
    return Promise.resolve()
  }
  environment.exists = (filePath: string) => fs.existsSync(filePath)
  environment.execute = (command, args) => {
    output.commands.push({ args, command })
    return Promise.resolve({ stdout: "" })
  }
  environment.finishRun = () => {
    const all = vol.toJSON() as Record<string, string>
    for (const [filePath, contents] of Object.entries(all)) {
      if (contents === null) {
        continue
      }
      const key = returnPathsRelativeTo
        ? path.relative(returnPathsRelativeTo, filePath)
        : filePath
      output.files[key] = contents
    }
  }

  return { environment, output }
}
