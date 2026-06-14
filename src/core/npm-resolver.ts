const cache = new Map<string, string>()

export const resolveNpmVersion = async (
  pkg: string
): Promise<string | null> => {
  if (cache.has(pkg)) {
    return cache.get(pkg) as string
  }

  try {
    const res = await fetch(`https://registry.npmjs.org/${pkg}/latest`, {
      headers: { Accept: "application/vnd.npm.install-v1+json" },
    })
    if (!res.ok) {
      return null
    }
    const data = (await res.json()) as { version?: string }
    const version = data.version ?? null
    if (version) {
      cache.set(pkg, version)
    }
    return version
  } catch {
    return null
  }
}

const resolveLatestVersions = async (
  deps: Record<string, string>
): Promise<Record<string, string>> => {
  const resolved = await Promise.all(
    Object.entries(deps).map(async ([name, version]) => {
      if (version !== "latest") {
        return [name, version] as const
      }
      const pinned = await resolveNpmVersion(name)
      return [name, pinned ? `^${pinned}` : "latest"] as const
    })
  )
  return Object.fromEntries(resolved)
}

export const resolvePackageJSONLatest = async (
  packageJSON: Record<string, unknown>
): Promise<Record<string, unknown>> => {
  const result = { ...packageJSON }
  if (result.dependencies) {
    result.dependencies = await resolveLatestVersions(
      result.dependencies as Record<string, string>
    )
  }
  if (result.devDependencies) {
    result.devDependencies = await resolveLatestVersions(
      result.devDependencies as Record<string, string>
    )
  }
  return result
}
