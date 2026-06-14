import { confirm, select, text } from "@clack/prompts"

import { SUPPORTED_PACKAGE_MANAGERS } from "../types"
import type { PackageManager } from "../types"
import {
  isCurrentDirectoryProjectNameInput,
  validateProjectName,
  withCancel,
} from "../utils"
import { getPresets } from "./presets"

export const selectInstall = async (): Promise<boolean> =>
  await withCancel(
    confirm({
      initialValue: true,
      message: "Would you like to install dependencies now?",
    })
  )

export const selectGit = async (): Promise<boolean> =>
  await withCancel(
    confirm({
      initialValue: true,
      message: "Initialize a new git repository?",
    })
  )

export const selectPreset = async (): Promise<string> =>
  await withCancel(
    select({
      message: "Which preset would you like to use?",
      options: getPresets().map((preset) => ({
        hint: preset.description,
        label: preset.name,
        value: preset.id,
      })),
    })
  )

export const selectPackageManager = async (): Promise<PackageManager> =>
  await withCancel(
    select({
      initialValue: "pnpm" as PackageManager,
      message: "Select a package manager:",
      options: SUPPORTED_PACKAGE_MANAGERS.map((pm) => ({
        label: pm,
        value: pm,
      })),
    })
  )

export const getProjectName = async (): Promise<string> =>
  (
    (await withCancel(
      text({
        message: "Project name (leave empty to use current directory)",
        // Clack prints `undefined` on blank submit when placeholder is omitted.
        placeholder: "",
        validate: (projectName = "") => {
          if (isCurrentDirectoryProjectNameInput(projectName)) {
            return
          }
          const { valid, error } = validateProjectName(projectName)
          if (!valid) {
            return error
          }
        },
      })
    )) ?? ""
  ).trim()
