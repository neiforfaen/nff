import type { Environment } from "../types"

export const setupGit = async (environment: Environment, targetDir: string) => {
  await environment.execute("git", ["init"], targetDir)
}
