import path from "node:path"

import ejs from "ejs"

import type { Environment, Options } from "../types"
import { formatCommand } from "../utils"
import {
  getPackageManagerExecuteCommand,
  getPackageManagerInstallCommand,
  getPackageManagerScriptCommand,
} from "./package-manager"

const convertDotFiles = (filePath: string): string =>
  filePath
    .split(path.sep)
    .map((segment) => segment.replace(/^_dot_/u, "."))
    .join(path.sep)

export const createTemplateFile = (
  environment: Environment,
  options: Options
) => {
  const templateValues = {
    getPackageManagerAddScript: (pkg: string, isDev = false) =>
      formatCommand(
        getPackageManagerInstallCommand(options.packageManager, pkg, isDev)
      ),
    getPackageManagerExecuteScript: (pkg: string, args: string[] = []) =>
      formatCommand(
        getPackageManagerExecuteCommand(options.packageManager, pkg, args)
      ),
    getPackageManagerRunScript: (script: string, args: string[] = []) =>
      formatCommand(
        getPackageManagerScriptCommand(options.packageManager, [
          script,
          ...args,
        ])
      ),
    git: options.git,
    install: options.install,
    packageManager: options.packageManager,
    projectName: options.projectName,
  }

  return async (file: string, content: string) => {
    let output = content
    if (file.endsWith(".ejs")) {
      output = ejs.render(content, templateValues)
    }

    let target = convertDotFiles(file.replace(/\.ejs$/u, ""))

    let append = false
    if (target.endsWith(".append")) {
      append = true
      target = target.slice(0, -".append".length)
    }

    const fullPath = path.resolve(options.targetDir, target)
    await (append
      ? environment.appendFile(fullPath, output)
      : environment.writeFile(fullPath, output))
  }
}
