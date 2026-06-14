import { Command } from "commander"

import packageJson from "../../package.json" with { type: "json" }
import { cmd as create } from "../commands/create"

const VERSION = packageJson.version
const NAME = packageJson.name

export const cli = () => {
  const program = new Command()

  program
    .name(NAME)
    .description(`${NAME} CLI`)
    .version(VERSION, "-v, --version", "output the current version")

  program.addCommand(create)

  program.parse()
}
