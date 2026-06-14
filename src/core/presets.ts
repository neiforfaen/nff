import { existsSync } from "node:fs"
import path from "node:path"

import type { FileBundleHandler, Preset } from "../types"
import { gatherTemplateFiles, readTemplateFile } from "./file-helpers"

const findTemplatesDir = (): string => {
  const here = import.meta.dirname
  const candidates = [
    path.resolve(here, "../templates"),
    path.resolve(here, "../../templates"),
  ]
  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      return candidate
    }
  }
  return candidates[0]
}

const TEMPLATES_DIR = findTemplatesDir()

const SHARED_DEV_DEPENDENCIES = {
  "@types/node": "latest",
  lefthook: "latest",
  oxfmt: "latest",
  oxlint: "latest",
  "oxlint-tsgolint": "latest",
  tsdown: "latest",
  typescript: "latest",
  ultracite: "latest",
  vitest: "latest",
}

const SHARED_SCRIPTS = {
  build: "tsdown",
  check: "ultracite check",
  fix: "ultracite fix",
  test: "vitest run",
  typecheck: "tsc --noEmit",
}

const presets: Preset[] = [
  {
    basePackageJSON: {
      devDependencies: SHARED_DEV_DEPENDENCIES,
      engines: { node: ">=24" },
      files: ["dist"],
      main: "dist/index.js",
      scripts: SHARED_SCRIPTS,
      type: "module",
      types: "dist/index.d.ts",
    },
    description: "A buildable TypeScript library with tsdown + vitest.",
    id: "ts-library",
    name: "TypeScript Library",
    templateDir: path.resolve(TEMPLATES_DIR, "ts-library"),
  },
  {
    basePackageJSON: {
      bin: { app: "dist/bin.js" },
      dependencies: {
        "@clack/prompts": "latest",
        commander: "latest",
      },
      devDependencies: SHARED_DEV_DEPENDENCIES,
      engines: { node: ">=24" },
      files: ["dist"],
      scripts: SHARED_SCRIPTS,
      type: "module",
    },
    description: "A command-line tool with commander + @clack/prompts.",
    id: "ts-cli",
    name: "TypeScript CLI",
    templateDir: path.resolve(TEMPLATES_DIR, "ts-cli"),
  },
  {
    basePackageJSON: {
      devDependencies: SHARED_DEV_DEPENDENCIES,
      engines: { node: ">=24" },
      main: "dist/index.js",
      scripts: { ...SHARED_SCRIPTS, start: "node dist/index.js" },
      type: "module",
    },
    description: "An HTTP service built on the Node standard library.",
    id: "node-service",
    name: "Node Service",
    templateDir: path.resolve(TEMPLATES_DIR, "node-service"),
  },
]

export const getPresets = (): Preset[] => presets

export const getPresetById = (id: string): Preset | undefined =>
  presets.find((preset) => preset.id === id)

export const presetToBundle = (preset: Preset): FileBundleHandler => ({
  getFileContents: (file: string) =>
    readTemplateFile(path.resolve(preset.templateDir, file)),
  getFiles: () => gatherTemplateFiles(preset.templateDir),
})
