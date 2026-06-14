export const SUPPORTED_PACKAGE_MANAGERS = [
  "npm",
  "yarn",
  "pnpm",
  "bun",
] as const

export type PackageManager = (typeof SUPPORTED_PACKAGE_MANAGERS)[number]

export interface Preset {
  id: string
  name: string
  description: string
  templateDir: string
  basePackageJSON: Record<string, unknown>
}

export interface CliOptions {
  projectName?: string
  preset?: string
  packageManager?: PackageManager
  git?: boolean
  install?: boolean
  targetDir?: string
  yes?: boolean
  force?: boolean
}

export interface Options {
  projectName: string
  targetDir: string
  preset: Preset
  packageManager: PackageManager
  git: boolean
  install: boolean
}

export interface FileBundleHandler {
  getFiles: () => Promise<string[]>
  getFileContents: (path: string) => Promise<string>
}

export interface Environment {
  startRun: () => void
  finishRun: () => void
  getErrors: () => string[]

  writeFile: (path: string, contents: string) => Promise<void>
  appendFile: (path: string, contents: string) => Promise<void>
  writeFileBase64: (path: string, base64Contents: string) => Promise<void>
  execute: (
    command: string,
    args: string[],
    cwd: string,
    options?: { inherit?: boolean }
  ) => Promise<{ stdout: string }>
  exists: (path: string) => boolean

  appName: string

  intro: (message: string) => void
  outro: (message: string) => void
  info: (message: string) => void
  warn: (message: string) => void
  error: (message: string) => void
  spinner: () => { start: (m: string) => void; stop: (m: string) => void }
}
