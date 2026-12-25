import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function scanPublicAssets() {
  const docsDir = path.resolve(__dirname, 'public/documents')
  const profileDir = path.resolve(__dirname, 'public/images/profile')

  const documents = fs.existsSync(docsDir)
    ? fs
        .readdirSync(docsDir)
        .filter((file) => file.toLowerCase().endsWith('.pdf'))
        .filter((file) => !file.toLowerCase().includes('offer'))
    : []

  const profileImages = fs.existsSync(profileDir)
    ? fs
        .readdirSync(profileDir)
        .filter((file) => /\.(png|jpe?g|webp|avif)$/i.test(file))
    : []

  return {
    documents,
    profileImage: profileImages.length > 0 ? `/images/profile/${profileImages[0]}` : null,
  }
}

function portfolioAssetsPlugin() {
  const virtualId = 'virtual:portfolio-assets'
  const resolvedId = '\0' + virtualId

  return {
    name: 'portfolio-assets-plugin',
    resolveId(id) {
      if (id === virtualId) return resolvedId
    },
    load(id) {
      if (id === resolvedId) {
        const assets = scanPublicAssets()
        return `export const availableAssets = ${JSON.stringify(assets)};`
      }
    },
    configureServer(server) {
      const watchDirs = [
        path.resolve(__dirname, 'public/documents'),
        path.resolve(__dirname, 'public/images/profile'),
      ]
      for (const dir of watchDirs) {
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
        server.watcher.add(dir)
      }
      const invalidate = (file) => {
        if (
          file.includes(`${path.sep}public${path.sep}documents`) ||
          file.includes(`${path.sep}public${path.sep}images${path.sep}profile`)
        ) {
          const mod = server.moduleGraph.getModuleById(resolvedId)
          if (mod) {
            server.moduleGraph.invalidateModule(mod)
            server.ws.send({ type: 'full-reload' })
          }
        }
      }
      server.watcher.on('add', invalidate)
      server.watcher.on('unlink', invalidate)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  plugins: [react(), tailwindcss(), portfolioAssetsPlugin()],
})
