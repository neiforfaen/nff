import path from "node:path"

import { memfs } from "memfs"

import { createDefaultEnvironment } from "./environment"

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
