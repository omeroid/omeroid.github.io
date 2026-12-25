// @ts-check
import { defineConfig } from 'astro/config'

// https://astro.build/config
export default defineConfig({
  site: 'https://www.omeroid.com',
  trailingSlash: 'always',
  build: {
    // 出力を /path/index.html にして GitHub Pages で拡張子なし URL を扱えるようにする
    format: 'directory',
  },
  // 旧サイト（Gatsby版）のURLからの転送。静的な meta refresh が生成される
  redirects: {
    // '/service/' は実ページ（サービス一覧）になったので転送しない
    '/service/it/': '/it/',
    '/service/consulting/': '/consulting/',
    '/service/product/': '/product/',
    '/member/matsuno/': '/company/',
    '/blogs/': '/',
    '/privacyPolicy/':
      'https://omeroid.notion.site/e6608dcc19e3414aa7458e0a6bf00145?pvs=4',
  },
  // 既定の 'jsx' は行をまたぐインライン要素の間の空白を消すので、HTMLの空白規則を保つ
  // （.prettierrc の astroCompressHTML と対。片方だけ変えると整形で表示の空白が変わる）
  compressHTML: true,
  devToolbar: { enabled: false },
  vite: {
    build: {
      // Vite 8 の既定だと @media が範囲構文（width<=736px）で出力され、
      // Safari 16.3 以前でレスポンシブが効かなくなる
      target: ['edge88', 'firefox78', 'chrome87', 'safari14'],
    },
  },
})
