import path from "node:path"

import type { Environment, Options } from "../types"
import { formatCommand } from "../utils"
import { isBase64 } from "./file-helpers"
import { setupGit } from "./git"
import { resolvePackageJSONLatest } from "./npm-resolver"
import { createPackageJSON } from "./package-json"
import {
  getPackageManagerScriptCommand,
  packageManagerInstall,
} from "./package-manager"
import { presetToBundle } from "./presets"
import { createTemplateFile } from "./template-file"

const writeFiles = async (environment: Environment, options: Options) => {
  const templateFile = createTemplateFile(environment, options)
  const bundle = presetToBundle(options.preset)

  const files = await bundle.getFiles()
  await Promise.all(
    files.map(async (file) => {
      const contents = await bundle.getFileContents(file)
      await (isBase64(contents)
        ? environment.writeFileBase64(
            path.resolve(options.targetDir, file),
            contents
          )
        : templateFile(file, contents))
    })
  )

  const packageJSON = await resolvePackageJSONLatest(createPackageJSON(options))
  await environment.writeFile(
    path.resolve(options.targetDir, "package.json"),
    `${JSON.stringify(packageJSON, null, 2)}\n`
  )
}

const runSetup = async (environment: Environment, options: Options) => {
  if (options.git) {
    const s = environment.spinner()
    s.start("Initializing git repository...")
    await setupGit(environment, options.targetDir)
    s.stop("Initialized git repository")
  }

  if (options.install) {
    const s = environment.spinner()
    s.start(`Installing dependencies via ${options.packageManager}...`)
    await packageManagerInstall(
      environment,
      options.targetDir,
      options.packageManager
    )
    s.stop("Installed dependencies")
  }
}

const report = (environment: Environment, options: Options) => {
  const inCurrentDir =
    path.resolve(options.targetDir) === path.resolve(process.cwd())
  const cd = inCurrentDir ? "" : `cd ${path.basename(options.targetDir)}\n`
  const installHint = options.install
    ? ""
    : `${formatCommand(getPackageManagerScriptCommand(options.packageManager, ["install"]))}\n`
  const build = formatCommand(
    getPackageManagerScriptCommand(options.packageManager, ["build"])
  )

  environment.outro(
    `Your ${options.preset.name} project is ready.\n\n${cd}${installHint}${build}\n\nSee README.md for details.`
  )
}

export const createApp = async (environment: Environment, options: Options) => {
  environment.startRun()
  await writeFiles(environment, options)
  await runSetup(environment, options)
  environment.finishRun()
  report(environment, options)
}
