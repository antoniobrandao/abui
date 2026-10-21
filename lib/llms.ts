import path from "path"
import { promises as fs } from "fs"
import { siteConfig, absoluteUrl } from "@/lib/site"
import {
  registryItems,
  getRegistryItemPath,
  getRegistryItemSection,
  getInstallCommand,
  getRegistryItemJsonUrl,
  getSourceUrl,
  type RegistryItemSummary,
  type RegistrySection,
} from "@/lib/seo"

const sectionLabels: Record<RegistrySection, string> = {
  blocks: "Blocks",
  components: "Components",
  utils: "Utilities",
}

function groupBySection() {
  const groups: Record<RegistrySection, RegistryItemSummary[]> = { blocks: [], components: [], utils: [] }
  for (const item of registryItems) {
    const section = getRegistryItemSection(item)
    if (section) groups[section].push(item)
  }
  return groups
}

const intro = `# ${siteConfig.name}

> ${siteConfig.description}

ABUI is a public, open-source component registry that follows the shadcn/ui registry specification and Vercel's components.build taxonomy. Every item is a copy-and-own file: installing it writes TypeScript/React source into your project rather than adding a package dependency. Items are styled with Tailwind CSS v4 and shadcn/ui design tokens (background, foreground, primary, muted, border, etc.), so they adopt the host project's theme.

## Installation

ABUI is listed in the shadcn registry directory, so the \`${siteConfig.registryNamespace}\` namespace resolves without configuration:

\`\`\`bash
${getInstallCommand("<name>")}
\`\`\`

To pin the registry manually, add this to \`components.json\`:

\`\`\`json
{ "registries": { "${siteConfig.registryNamespace}": "${siteConfig.url}/r/{name}.json" } }
\`\`\`

Requirements: a React project initialised with shadcn/ui (\`npx shadcn@latest init\`), Tailwind CSS v4, and the \`@/lib/utils\` \`cn\` helper.
`

/** llms.txt: a concise, link-first index following the llmstxt.org convention. */
export function buildLlmsTxt() {
  const groups = groupBySection()
  const sections = (Object.keys(groups) as RegistrySection[])
    .filter(section => groups[section].length > 0)
    .map(section => {
      const lines = groups[section].map(item => {
        const title = item.title ?? item.name
        const url = absoluteUrl(getRegistryItemPath(item) ?? "/")
        const description = item.description ? `: ${item.description}` : ""
        return `- [${title}](${url})${description} Install: \`${getInstallCommand(item.name)}\``
      })
      return `## ${sectionLabels[section]}\n\n${lines.join("\n")}`
    })

  const machineReadable = `## Machine-readable registry

- [Registry index](${absoluteUrl("/r/registry.json")}): every item with its type, dependencies, and file paths
- [Item JSON](${siteConfig.url}/r/{name}.json): shadcn registry-item schema, including full source in \`files[].content\`
- [Source repository](${siteConfig.repository}): GitHub, sources live under \`registry/abui/\`

## Optional

- [Full documentation with source code](${absoluteUrl("/llms-full.txt")}): every item's description, install command, dependencies, and complete TypeScript source
- [components.build](https://www.components.build): the component taxonomy this registry follows`

  return [intro, ...sections, machineReadable].join("\n\n") + "\n"
}

async function readFileSafe(filePath: string) {
  try {
    return await fs.readFile(path.join(process.cwd(), filePath), "utf8")
  } catch {
    return null
  }
}

function languageForFile(filePath: string) {
  const ext = path.extname(filePath).slice(1)
  return ext === "md" || ext === "mdc" ? "markdown" : ext || "text"
}

/** llms-full.txt: the same index expanded with full source, for agents that want everything in one fetch. */
export async function buildLlmsFullTxt() {
  const groups = groupBySection()
  const sections: string[] = []

  for (const section of Object.keys(groups) as RegistrySection[]) {
    if (groups[section].length === 0) continue
    const entries: string[] = []

    for (const item of groups[section]) {
      const title = item.title ?? item.name
      const url = absoluteUrl(getRegistryItemPath(item) ?? "/")
      const parts: string[] = [`### ${title}`, ""]
      if (item.description) parts.push(item.description, "")
      parts.push(`- Docs: ${url}`)
      parts.push(`- Registry item: ${getRegistryItemJsonUrl(item.name)}`)
      parts.push(`- Type: ${item.type}`)
      parts.push(`- Install: \`${getInstallCommand(item.name)}\``)
      if (item.dependencies?.length) parts.push(`- npm dependencies: ${item.dependencies.join(", ")}`)
      if (item.registryDependencies?.length)
        parts.push(`- Registry dependencies: ${item.registryDependencies.join(", ")}`)
      parts.push("")

      if (item.css) {
        parts.push("CSS added to your global stylesheet:", "", "```json", JSON.stringify(item.css, null, 2), "```", "")
      }
      if (item.cssVars) {
        parts.push(
          "CSS variables added to your theme:",
          "",
          "```json",
          JSON.stringify(item.cssVars, null, 2),
          "```",
          "",
        )
      }

      for (const file of item.files ?? []) {
        const content = await readFileSafe(file.path)
        if (content === null) continue
        const target = file.target ? ` (installed to ${file.target})` : ""
        parts.push(`Source: ${getSourceUrl(file.path)}${target}`, "")
        parts.push("```" + languageForFile(file.path), content.trimEnd(), "```", "")
      }

      entries.push(parts.join("\n"))
    }

    sections.push(`## ${sectionLabels[section]}\n\n${entries.join("\n")}`)
  }

  return [intro, ...sections].join("\n\n") + "\n"
}
