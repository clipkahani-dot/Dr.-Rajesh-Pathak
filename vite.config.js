import fs from 'fs'
import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { blogs } from './src/data/blogs.js'
import { JOURNAL_META } from './src/data/journal.js'

function escapeHtmlAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function buildRouteMetaHtml(baseHtml, { title, description, url, imageUrl, imageAlt, ogType = 'website' }) {
  const safeTitle = escapeHtmlAttr(title)
  const safeDesc = escapeHtmlAttr(description)
  const safeUrl = escapeHtmlAttr(url)
  const safeImg = escapeHtmlAttr(imageUrl)
  const safeAlt = escapeHtmlAttr(imageAlt || title)

  return baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(/<meta name="title" content="[^"]*" \/>/, `<meta name="title" content="${safeTitle}" />`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${safeDesc}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${safeUrl}" />`)
    .replace(/<meta property="og:type" content="[^"]*" \/>/, `<meta property="og:type" content="${ogType}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${safeTitle}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${safeDesc}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${safeUrl}" />`)
    .replace(/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${safeImg}" />`)
    .replace(/<meta property="og:image:secure_url" content="[^"]*" \/>/, `<meta property="og:image:secure_url" content="${safeImg}" />`)
    .replace(/<meta property="og:image:alt" content="[^"]*" \/>/, `<meta property="og:image:alt" content="${safeAlt}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${safeTitle}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${safeDesc}" />`)
    .replace(/<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${safeImg}" />`)
    .replace(/<meta name="twitter:image:alt" content="[^"]*" \/>/, `<meta name="twitter:image:alt" content="${safeAlt}" />`)
}

function directRouteStaticMetaPlugin() {
  return {
    name: 'direct-route-static-meta',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist')
      const baseIndexPath = path.join(distDir, 'index.html')
      if (!fs.existsSync(baseIndexPath)) return

      const baseHtml = fs.readFileSync(baseIndexPath, 'utf-8')
      const siteOrigin = 'https://drrajeshpathak.com'

      const writeRouteHtml = (relRoute, meta) => {
        const outDir = path.join(distDir, ...relRoute.split('/').filter(Boolean))
        fs.mkdirSync(outDir, { recursive: true })
        fs.writeFileSync(path.join(outDir, 'index.html'), buildRouteMetaHtml(baseHtml, meta), 'utf-8')
      }

      // 1. Direct per-blog static HTML entrypoints (exact WhatsApp/OG card + direct load)
      blogs.forEach((b) => {
        writeRouteHtml(`blogs/${b.slug}`, {
          title: `${b.titleHi} | Dr. Rajesh Pathak MD`,
          description: `"${b.exactDoctorQuote}" — ${b.author}. ${b.summary}`,
          url: `${siteOrigin}/blogs/${b.slug}`,
          imageUrl: `${siteOrigin}${b.imageJpg}`,
          imageAlt: b.titleEn || b.titleHi,
          ogType: 'article',
        })
      })

      // 2. /blogs index route
      const latest = blogs[0]
      if (latest) {
        writeRouteHtml('blogs', {
          title: 'Health Blogs (स्वास्थ्य संदेश) | Dr. Rajesh Pathak MD Homoeopath',
          description: latest.summary,
          url: `${siteOrigin}/blogs`,
          imageUrl: `${siteOrigin}${latest.imageJpg}`,
          imageAlt: latest.titleHi,
          ogType: 'website',
        })
      }

      // 3. /journal route
      writeRouteHtml('journal', {
        title: `${JOURNAL_META.title} (${JOURNAL_META.shortTag}) | Dr. Rajesh Pathak MD`,
        description: `${JOURNAL_META.subtitle}. ${JOURNAL_META.currentIssue.volume}, ${JOURNAL_META.currentIssue.issue} (${JOURNAL_META.currentIssue.monthYear}) — ${JOURNAL_META.currentIssue.theme}`,
        url: JOURNAL_META.url,
        imageUrl: `${siteOrigin}${latest ? latest.imageJpg : '/images/doctor/dr-rajesh-pathak-portrait.jpg'}`,
        imageAlt: `${JOURNAL_META.title} - Monthly e-Journal`,
        ogType: 'website',
      })

      // 4. /submit & /admin routes
      writeRouteHtml('submit', {
        title: 'Submit Blog or Research Paper | Dr. Rajesh Pathak MD',
        description: 'Authors & homoeopathic physicians can submit health blogs or research articles for editorial review.',
        url: `${siteOrigin}/submit`,
        imageUrl: `${siteOrigin}/images/doctor/dr-rajesh-pathak-portrait.jpg`,
        imageAlt: 'Submit Article - Dr. Rajesh Pathak MD',
        ogType: 'website',
      })

      writeRouteHtml('admin', {
        title: 'Editor Verification Desk | Dr. Rajesh Pathak MD',
        description: 'Authorized editorial panel to verify, edit, and publish submitted articles.',
        url: `${siteOrigin}/admin`,
        imageUrl: `${siteOrigin}/images/doctor/dr-rajesh-pathak-portrait.jpg`,
        imageAlt: 'Editor Desk - Dr. Rajesh Pathak MD',
        ogType: 'website',
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), directRouteStaticMetaPlugin()],
  build: {
    target: 'esnext',
    cssCodeSplit: true,
    minify: 'esbuild',
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-framer': ['framer-motion'],
          'vendor-icons': ['lucide-react'],
          'vendor-firebase': ['firebase/app', 'firebase/auth', 'firebase/firestore']
        }
      }
    }
  }
})
