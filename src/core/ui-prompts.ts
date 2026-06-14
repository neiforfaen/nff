import { confirm, text } from "@clack/prompts"

import { withCancel } from "../utils"

export const selectInstall = async (): Promise<boolean> =>
  await withCancel(
    confirm({
      initialValue: true,
      message: "Would you like to install dependencies now?",
    })
  )

export const getProjectName = async (): Promise<string> =>
  (
    (await withCancel(
      text({
        message: "Project name (leave empty to use current directory)",
        // Clack prints `undefined` on blank submit when placeholder is omitted.
        placeholder: "",
      })
    )) ?? ""
  ).trim()
