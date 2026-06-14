import type { Environment, PackageManager } from "../types"
import { SUPPORTED_PACKAGE_MANAGERS } from "../types"

export { SUPPORTED_PACKAGE_MANAGERS }

export const DEFAULT_PACKAGE_MANAGER: PackageManager = "pnpm"

export const getPackageManager = (
  userAgent: string | undefined = process.env.npm_config_user_agent
): PackageManager => {
  if (userAgent === undefined) {
    return DEFAULT_PACKAGE_MANAGER
  }

  const found = SUPPORTED_PACKAGE_MANAGERS.find((manager) =>
    userAgent.startsWith(manager)
  )

  return found ?? DEFAULT_PACKAGE_MANAGER
}

export const getPackageManagerScriptCommand = (
  packageManager: PackageManager,
  args: string[] = []
) => {
  switch (packageManager) {
    case "yarn": {
      return { args: ["run", ...args], command: "yarn" }
    }
    case "pnpm": {
      return { args: [...args], command: "pnpm" }
    }
    case "bun": {
      return { args: ["run", ...args], command: "bun" }
    }
    default: {
      return { args: ["run", ...args], command: "npm" }
    }
  }
}

export const getPackageManagerExecuteCommand = (
  packageManager: PackageManager,
  pkg: string,
  args: string[] = []
) => {
  switch (packageManager) {
    case "yarn": {
      return { args: ["dlx", pkg, ...args], command: "yarn" }
    }
    case "pnpm": {
      return { args: ["dlx", pkg, ...args], command: "pnpm" }
    }
    case "bun": {
      return { args: [pkg, ...args], command: "bunx" }
    }
    default: {
      return { args: ["-y", pkg, ...args], command: "npx" }
    }
  }
}

export const getPackageManagerInstallCommand = (
  packageManager: PackageManager,
  pkg?: string,
  isDev = false
) => {
  if (!pkg) {
    return { args: ["install"], command: packageManager }
  }

  switch (packageManager) {
    case "yarn":
    case "pnpm":
    case "bun": {
      return {
        args: ["add", pkg, ...(isDev ? ["--dev"] : [])],
        command: packageManager,
      }
    }
    default: {
      return {
        args: ["install", pkg, ...(isDev ? ["-D"] : [])],
        command: "npm",
      }
    }
  }
}

export const packageManagerInstall = (
  environment: Environment,
  cwd: string,
  packageManager: PackageManager
) => {
  const { command, args } = getPackageManagerInstallCommand(packageManager)
  return environment.execute(command, args, cwd)
}
