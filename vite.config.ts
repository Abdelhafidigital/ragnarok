import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

function afboosterStaticOutputPlugin() {
  return {
    name: 'afbooster-static-output',
    closeBundle() {
      const rootAssets = path.resolve(__dirname, 'assets');
      const distDir = path.resolve(__dirname, 'dist');
      const distAssets = path.resolve(distDir, 'assets');
      const distHtml = path.resolve(distDir, 'index.html');

      if (fs.existsSync(rootAssets)) {
        fs.mkdirSync(distAssets, {recursive: true});
        fs.cpSync(rootAssets, distAssets, {recursive: true});
      }

      if (fs.existsSync(distHtml)) {
        const html = fs
          .readFileSync(distHtml, 'utf8')
          .replace(/(\.\/)?assets\/hero-midgard-poster-[^"']+\.jpg/g, './assets/images/hero-midgard-poster.jpg')
          .replace(/(\.\/)?assets\/ragnarok-logo-[^"']+\.png/g, './assets/images/ragnarok-logo.png')
          .replace(/<script\b[^>]*src="\.\/script\.js"[^>]*><\/script>/gi, '<script defer src="./script.js"></script>')
          .replace(/<link\b[^>]*href="\.\/style\.css"[^>]*>/gi, '<link rel="stylesheet" href="./style.css">');
        fs.writeFileSync(distHtml, html, 'utf8');
      }

      const privateAttachments = path.resolve(distAssets, 'aistudio');
      if (fs.existsSync(privateAttachments)) {
        fs.rmSync(privateAttachments, {recursive: true, force: true});
      }

      if (fs.existsSync(distAssets)) {
        for (const entry of fs.readdirSync(distAssets)) {
          if (/^(hero-midgard-poster|ragnarok-logo)-.+\.(jpg|png)$/.test(entry)) {
            fs.rmSync(path.resolve(distAssets, entry), {force: true});
          }
        }
      }
    },
  };
}

export default defineConfig(() => {
  return {
    base: './',
    plugins: [react(), tailwindcss(), afboosterStaticOutputPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      cssCodeSplit: false,
      rollupOptions: {
        output: {
          format: 'iife',
          name: 'RagnarokLanding',
          inlineDynamicImports: true,
          entryFileNames: 'script.js',
          assetFileNames(assetInfo) {
            const firstName = assetInfo.names?.[0] ?? assetInfo.name ?? '';
            if (firstName.endsWith('.css')) {
              return 'style.css';
            }
            return 'assets/[name]-[hash][extname]';
          },
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
