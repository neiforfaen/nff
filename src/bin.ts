import { cli } from "./core/cli"

const nodeMajor = Number(process.versions.node.split(".")[0])
if (nodeMajor < 20) {
  process.stderr.write(
    `nff CLI requires Node.js 24 or higher.\n` +
      `You are using Node.js ${process.versions.node}.\n` +
      `Please upgrade Node.js: https://nodejs.org/en/download\n`
  )
  process.exit(1)
}

cli()
