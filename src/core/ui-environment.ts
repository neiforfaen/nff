import { confirm, intro, isCancel, log, outro, spinner } from "@clack/prompts"
import pc from "picocolors"

import type { Environment } from "../types"
import { createDefaultEnvironment } from "./environment"

export const createUIEnvironment = (silent: boolean): Environment => {
  const environment = createDefaultEnvironment()

  if (silent) {
    return environment
  }

  environment.intro = intro
  environment.outro = outro
  environment.info = log.info
  environment.warn = (message: string) => log.warn(pc.yellow(message))
  environment.error = (message: string) => log.error(pc.red(message))
  environment.spinner = () => {
    const s = spinner()
    return {
      start: (message: string) => s.start(message),
      stop: (message: string) => s.stop(message),
    }
  }

  return environment
}

export { confirm, isCancel }
