import path from "node:path"

import { isCancel, cancel } from "@clack/prompts"

export const withCancel = async <T>(
  prompt: Promise<T>
): Promise<Exclude<T, symbol>> => {
  const result = await prompt

  if (isCancel(result)) {
    cancel("Operation cancelled.")
    process.exit(0)
  }

  return result as Exclude<T, symbol>
}

const NPM_NAME_RE = /^(?:@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/u

export const formatCommand = ({
  command,
  args,
}: {
  command: string
  args: string[]
}): string => [command, ...args].join(" ").trim()

export const sortObject = (
  obj: Record<string, string>
): Record<string, string> => {
  const sorted: Record<string, string> = {}
  for (const key of Object.keys(obj).toSorted()) {
    sorted[key] = obj[key]
  }
  return sorted
}

export const sanitizePackageName = (name: string): string =>
  name
    .toLowerCase()
    .replaceAll(/\s+/gu, "-")
    .replaceAll("_", "-")
    .replaceAll(/[^a-z0-9-]/gu, "")
    .replace(/^[^a-z]+/u, "")
    .replaceAll(/-+/gu, "-")
    .replace(/-$/u, "")

export const validateProjectName = (
  name: string
): { valid: boolean; error?: string } => {
  const trimmed = name.trim()
  if (!trimmed) {
    return { error: "Project name cannot be empty.", valid: false }
  }
  if (trimmed.length > 214) {
    return {
      error: "Project name must be 214 characters or fewer.",
      valid: false,
    }
  }
  if (trimmed !== trimmed.toLowerCase()) {
    return { error: "Project name must be lowercase.", valid: false }
  }
  if (!NPM_NAME_RE.test(trimmed)) {
    return { error: "Project name contains invalid characters.", valid: false }
  }
  return { valid: true }
}

export const isCurrentDirectoryProjectNameInput = (name: string): boolean => {
  const normalized = name.trim()
  return normalized === "" || normalized === "."
}

export const getCurrentDirectoryPackageName = (): string =>
  sanitizePackageName(path.basename(path.resolve(process.cwd()))) || "nff-app"

export const resolveProjectLocation = ({
  projectName,
  targetDir,
  emptyProjectNameIsCurrentDirectory = false,
}: {
  projectName?: string
  targetDir?: string
  emptyProjectNameIsCurrentDirectory?: boolean
}): { projectName: string; targetDir: string } | undefined => {
  const normalized = projectName?.trim() ?? ""

  if (normalized === ".") {
    return {
      projectName: getCurrentDirectoryPackageName(),
      targetDir: path.resolve(process.cwd()),
    }
  }

  if (normalized) {
    return {
      projectName: normalized,
      targetDir: targetDir
        ? path.resolve(targetDir)
        : path.resolve(process.cwd(), normalized),
    }
  }

  if (targetDir) {
    const resolved = path.resolve(targetDir)
    return {
      projectName: sanitizePackageName(path.basename(resolved)) || "nff-app",
      targetDir: resolved,
    }
  }

  if (emptyProjectNameIsCurrentDirectory) {
    return {
      projectName: getCurrentDirectoryPackageName(),
      targetDir: path.resolve(process.cwd()),
    }
  }

  return undefined
}
