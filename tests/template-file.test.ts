import { describe, it, expect } from "vitest"

import { createTemplateFile } from "../src/core/template-file"
import type { Environment, Options, Preset } from "../src/types"

const makeOptions = (): Options => {
  const preset: Preset = {
    basePackageJSON: {},
    description: "",
    id: "ts-library",
    name: "TypeScript Library",
    templateDir: "/tmp/unused",
  }
  return {
    git: true,
    install: true,
    packageManager: "pnpm",
    preset,
    projectName: "my-lib",
    targetDir: "/out",
  }
}

const makeEnvironment = () => {
  const writes: Record<string, string> = {}
  const appends: Record<string, string> = {}
  const environment = {
    appendFile: (path: string, contents: string) => {
      appends[path] = (appends[path] ?? "") + contents
      return Promise.resolve()
    },
    writeFile: (path: string, contents: string) => {
      writes[path] = contents
      return Promise.resolve()
    },
  } as unknown as Environment
  return { appends, environment, writes }
}

describe("template-file:createTemplateFile", () => {
  it("renders EJS and strips the .ejs extension", async () => {
    const { environment, writes } = makeEnvironment()
    const templateFile = createTemplateFile(environment, makeOptions())
    await templateFile("README.md.ejs", "# <%= projectName %>")
    expect(writes["/out/README.md"]).toBe("# my-lib")
  })

  it("converts the _dot_ prefix to a leading dot", async () => {
    const { environment, writes } = makeEnvironment()
    const templateFile = createTemplateFile(environment, makeOptions())
    await templateFile("_dot_gitignore", "node_modules\n")
    expect(writes["/out/.gitignore"]).toBe("node_modules\n")
  })

  it("appends when the target ends in .append", async () => {
    const { environment, appends } = makeEnvironment()
    const templateFile = createTemplateFile(environment, makeOptions())
    await templateFile("notes.txt.append", "extra")
    expect(appends["/out/notes.txt"]).toBe("extra")
  })
})
