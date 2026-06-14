import type { Options } from "../types"
import { sortObject } from "../utils"

export const createPackageJSON = (
  options: Options
): Record<string, unknown> => {
  const base = structuredClone(options.preset.basePackageJSON)

  const packageJSON: Record<string, unknown> = {
    ...base,
    name: options.projectName,
  }

  if (packageJSON.dependencies) {
    packageJSON.dependencies = sortObject(
      packageJSON.dependencies as Record<string, string>
    )
  }
  if (packageJSON.devDependencies) {
    packageJSON.devDependencies = sortObject(
      packageJSON.devDependencies as Record<string, string>
    )
  }

  return packageJSON
}
