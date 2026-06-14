import { readdir, readFile } from "node:fs/promises"
import path from "node:path"

const BINARY_EXTENSIONS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".gif",
  ".svg",
  ".ico",
])
const BASE64_PREFIX = "base64::"

export const isBinaryFile = (filePath: string): boolean =>
  BINARY_EXTENSIONS.has(path.extname(filePath).toLowerCase())

export const isBase64 = (content: string): boolean =>
  content.startsWith(BASE64_PREFIX)

export const getBinaryFile = (content: string): Buffer | null => {
  if (!isBase64(content)) {
    return null
  }
  return Buffer.from(content.slice(BASE64_PREFIX.length), "base64")
}

export const readTemplateFile = async (filePath: string): Promise<string> => {
  const buffer = await readFile(filePath)
  if (isBinaryFile(filePath)) {
    return `${BASE64_PREFIX}${buffer.toString("base64")}`
  }
  return buffer.toString()
}

const walk = async (
  current: string,
  prefix: string,
  out: string[]
): Promise<void> => {
  const entries = await readdir(current, { withFileTypes: true })
  await Promise.all(
    entries.map(async (entry) => {
      const rel = prefix ? `${prefix}/${entry.name}` : entry.name
      if (entry.isDirectory()) {
        await walk(path.resolve(current, entry.name), rel, out)
      } else if (entry.isFile()) {
        out.push(rel)
      }
    })
  )
}

export const gatherTemplateFiles = async (dir: string): Promise<string[]> => {
  const out: string[] = []
  await walk(dir, "", out)
  return out.toSorted()
}
