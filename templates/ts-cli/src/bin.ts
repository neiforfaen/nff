import { intro, outro } from "@clack/prompts"
import { Command } from "commander"

const program = new Command()

program
  .name("app")
  .description("A CLI tool")
  .version("0.0.0")
  .action(() => {
    intro("app")
    outro("Hello from your new CLI!")
  })

program.parse()
