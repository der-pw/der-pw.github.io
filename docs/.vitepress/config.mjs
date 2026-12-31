import { defineConfig } from 'vitepress'
import { readdirSync, readFileSync } from 'node:fs'
import { basename, dirname, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const docsDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const printablesSvg = readFileSync(resolve(docsDir, 'assets/images/shared/printables.svg'), 'utf8')
const printablesPath = printablesSvg.match(/<path\b[^>]*\bd="([^"]+)"/)?.[1]
if (!printablesPath) throw new Error('Das Printables-SVG enthält keinen verwendbaren Pfad.')
const printablesIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path fill="currentColor" d="${printablesPath}"/></svg>`

const preservedOrder = {
  '3d-print': ['klipper', 'controller-boards', 'slicer'],
  '3d-print/klipper': [
    'rotation-distance-calibration.md',
    'fw-retract-calibration.md',
    'macro-sammlung.md'
  ],
  homelab: ['linux', 'docker', 'macos'],
  misc: ['passwd-gen.md', 'colorpicker.md']
}
const preservedGroupLinks = {
  '3d-print/klipper': '/3d-print/klipper/rotation-distance-calibration',
  '3d-print/slicer': '/3d-print/slicer/flow-calibration'
}

function getMarkdownTitle(filePath) {
  const content = readFileSync(filePath, 'utf8')
  const frontmatter = content.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/)
  const title = frontmatter?.[1].match(/^title:\s*(?:"([^"]+)"|'([^']+)'|(.+?))\s*$/m)
  const heading = content.match(/^#\s+(.+?)\s*#*\s*$/m)

  return title?.[1] ?? title?.[2] ?? title?.[3] ?? heading?.[1] ??
    basename(filePath, '.md').replaceAll('-', ' ')
}

function getSidebarItems(directory) {
  const entries = readdirSync(directory, { withFileTypes: true })
  const directoryKey = relative(docsDir, directory).split(sep).join('/')
  const order = preservedOrder[directoryKey] ?? []
  const items = entries.flatMap((entry) => {
    const entryPath = resolve(directory, entry.name)

    if (entry.isDirectory()) {
      const nestedItems = getSidebarItems(entryPath)
      const indexFile = resolve(entryPath, 'index.md')
      const hasIndex = readdirSync(entryPath).includes('index.md')
      if (nestedItems.length === 0 && !hasIndex) return []
      const entryKey = relative(docsDir, entryPath).split(sep).join('/')

      const text = hasIndex
        ? getMarkdownTitle(indexFile)
        : entry.name.replaceAll('-', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())
      const link = hasIndex
        ? `/${relative(docsDir, indexFile).split(sep).join('/').replace(/index\.md$/, '')}`
        : undefined

      return [{
        text,
        ...(link ?? preservedGroupLinks[entryKey]
          ? { link: link ?? preservedGroupLinks[entryKey] }
          : {}),
        collapsible: true,
        collapsed: entry.name === 'controller-boards',
        ...(nestedItems.length ? { items: nestedItems } : {}),
        orderKey: entry.name
      }]
    }

    if (!entry.isFile() || !entry.name.endsWith('.md')) return []
    if (entry.name === 'index.md') return []

    const filePath = entryPath
    const link = `/${relative(docsDir, filePath).split(sep).join('/').replace(/\.md$/, '')}`
    return [{ text: getMarkdownTitle(filePath), link, orderKey: entry.name }]
  })

  return items
    .sort((a, b) => {
      const aOrder = order.indexOf(a.orderKey)
      const bOrder = order.indexOf(b.orderKey)
      if (aOrder !== -1 || bOrder !== -1) {
        if (aOrder === -1) return 1
        if (bOrder === -1) return -1
        return aOrder - bOrder
      }
      return a.text.localeCompare(b.text, 'de', { sensitivity: 'base' })
    })
    .map(({ orderKey, ...item }) => item)
}

function getSectionSidebar(section, { wrap = false, title } = {}) {
  const directory = resolve(docsDir, section)
  const items = getSidebarItems(directory)
  if (!wrap) return items

  const indexFile = resolve(directory, 'index.md')
  const sectionTitle = title ?? getMarkdownTitle(indexFile)
  return [{
    text: sectionTitle,
    link: `/${section}/`,
    items
  }]
}

const generatedRootSidebar = getSidebarItems(docsDir)

export default defineConfig({
  head: [['link', { rel: 'icon', href: '/favicon.ico' }]],
  title: "der-pw.github.io",
  description: "Nerdkram und so Sachen halt!",
  lang: "de-DE",
  base: '/',
  lastUpdated: true,
  themeConfig: {
    externalLinkIcon: true,
    outline: {
      level: [2, 3],
      label: 'Auf dieser Seite'
    },
    editLink: {
      pattern: 'https://github.com/der-pw/der-pw.github.io/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    },
    search: {
      provider: 'local'
    },
    nav: [
      { text: 'Home', link: '/' },
      { text: '3D Druck', link: '/3d-print/' },
      { text: 'Homelab', link: '/homelab/' },
      { text: 'Arduino', link: '/arduino/' },
      { text: 'Misc', link: '/misc/' },
      { text: 'Impressum', link: '/impressum' }
    ],
    sidebar: {
      '/': [{ text: 'Dokumentation', items: generatedRootSidebar }],
      '/3d-print/': getSectionSidebar('3d-print', { wrap: true }),
      '/homelab/': getSectionSidebar('homelab'),
      '/arduino/': getSectionSidebar('arduino', { wrap: true }),
      '/misc/': getSectionSidebar('misc', { wrap: true, title: 'Misc.' })
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/der-pw' },
      {
        icon: { svg: printablesIcon },
        link: 'https://www.printables.com/@derpw',
        ariaLabel: 'Printables'
      }
    ],
  },
  locales: {
    root: {
      label: 'German',
      lang: 'de-DE'
    }
  },
  markdown: {
    config(md) {
      md.core.ruler.push('render_mermaid_blocks', (state) => {
        for (const token of state.tokens) {
          if (token.type !== 'fence' || token.info.trim().split(/\s+/, 1)[0] !== 'mermaid') continue

          const source = token.content
          const escapedSource = md.utils.escapeHtml(source)
          const escapedAttribute = escapedSource.replaceAll('"', '&quot;')
          token.type = 'html_block'
          token.tag = ''
          token.info = ''
          token.content = `<div class="mermaid" data-mermaid-source="${escapedAttribute}">${escapedSource}</div>\n`
        }
      })
    }
  },
})
