import { existsSync, readdirSync, statSync } from "node:fs"

import { log } from "@clack/prompts"
import { Command } from "commander"

import { createApp } from "../core/engine"
import { getPackageManager } from "../core/package-manager"
import { getPresetById, getPresets } from "../core/presets"
import { confirm, createUIEnvironment, isCancel } from "../core/ui-environment"
import {
  getProjectName,
  selectGit,
  selectInstall,
  selectPackageManager,
  selectPreset,
} from "../core/ui-prompts"
import type { CliOptions, Options, PackageManager } from "../types"
import { resolveProjectLocation, validateProjectName } from "../utils"

export const normalizeOptions = (cli: CliOptions): Options | undefined => {
  const location = resolveProjectLocation({
    projectName: cli.projectName,
    targetDir: cli.targetDir,
  })
  if (!location) {
    return undefined
  }

  const { valid, error } = validateProjectName(location.projectName)
  if (!valid) {
    throw new Error(error)
  }

  if (!cli.preset) {
    throw new Error(
      `A preset is required. Available presets: ${getPresets()
        .map((p) => p.id)
        .join(", ")}`
    )
  }

  const preset = getPresetById(cli.preset)
  if (!preset) {
    throw new Error(
      `Unknown preset "${cli.preset}". Available presets: ${getPresets()
        .map((p) => p.id)
        .join(", ")}`
    )
  }

  return {
    git: cli.git ?? true,
    install: cli.install ?? true,
    packageManager: cli.packageManager ?? getPackageManager(),
    preset,
    projectName: location.projectName,
    targetDir: location.targetDir,
  }
}

const confirmTargetDirectorySafety = async (
  targetDir: string,
  force?: boolean
) => {
  if (force || !existsSync(targetDir)) {
    return
  }
  if (!statSync(targetDir).isDirectory()) {
    throw new Error(`Target path exists and is not a directory: ${targetDir}`)
  }
  if (readdirSync(targetDir).length === 0) {
    return
  }
  const shouldContinue = await confirm({
    initialValue: false,
    message: `Target directory "${targetDir}" is not empty. Continue anyway?`,
  })
  if (isCancel(shouldContinue) || !shouldContinue) {
    process.exit(0)
  }
}

const promptForOptions = async (cli: CliOptions): Promise<Options> => {
  const preset = cli.preset ?? (await selectPreset())
  const projectName =
    cli.projectName ?? cli.targetDir ?? (await getProjectName())

  const location = resolveProjectLocation({
    emptyProjectNameIsCurrentDirectory: true,
    projectName,
    targetDir: cli.targetDir,
  })
  if (!location) {
    throw new Error("Project name or target directory is required")
  }

  const { valid, error } = validateProjectName(location.projectName)
  if (!valid) {
    throw new Error(error)
  }

  const presetDef = getPresetById(preset)
  if (!presetDef) {
    throw new Error(`Unknown preset "${preset}"`)
  }

  const packageManager: PackageManager =
    cli.packageManager ?? (await selectPackageManager())
  const git = cli.git ?? (await selectGit())
  const install = cli.install ?? (await selectInstall())

  return {
    git,
    install,
    packageManager,
    preset: presetDef,
    projectName: location.projectName,
    targetDir: location.targetDir,
  }
}

const handleCreate = async (projectName: string, opts: CliOptions) => {
  try {
    const cli: CliOptions = {
      ...opts,
      projectName: projectName ?? opts.projectName,
    }
    const interactive =
      !cli.yes && Boolean(process.stdin.isTTY) && Boolean(process.stdout.isTTY)

    let options: Options | undefined
    if (interactive) {
      options = await promptForOptions(cli)
    } else {
      options = normalizeOptions(cli)
      if (!options) {
        throw new Error(
          "A project name is required in non-interactive mode. Pass [project-name] or --target-dir."
        )
      }
    }

    const environment = createUIEnvironment(false)
    environment.intro(`Creating a new ${options.preset.name} project...`)
    await confirmTargetDirectorySafety(options.targetDir, cli.force)
    await createApp(environment, options)

    const errors = environment.getErrors()
    if (errors.length > 0) {
      environment.warn(`Some steps did not complete:\n${errors.join("\n")}`)
    }
  } catch (error) {
    log.error(
      error instanceof Error ? error.message : "An unknown error occurred"
    )
    process.exit(1)
  }
}

export const cmd = new Command()

cmd
  .name("create")
  .description("Scaffold a new project from an opinionated preset")
  .argument("[project-name]", "name of the project")
  .option("--preset <id>", "preset to scaffold")
  .option("--package-manager <pm>", "package manager to use")
  .option("--target-dir <path>", "target directory for the project")
  .option("--git", "initialize a git repository")
  .option("--no-git", "do not initialize a git repository")
  .option("--install", "install dependencies")
  .option("--no-install", "do not install dependencies")
  .option("-y, --yes", "accept defaults and skip prompts", false)
  .option("-f, --force", "allow creation in a non-empty directory", false)
  .action(handleCreate)
