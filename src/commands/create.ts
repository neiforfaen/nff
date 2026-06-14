import { Command } from "commander"

import { getProjectName } from "../core/ui-prompts"

const create = async () => {
  await getProjectName()
}

export const cmd = new Command()

cmd.name("create")
cmd.action(create)
