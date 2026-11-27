import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import esbuild from 'esbuild';
import fs from 'fs';
import { createRequire } from 'module';
import os from 'os';
import path from 'path';
import { defineConfig } from 'vite';
import zlib from 'zlib';

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function collectFiles(dir: string, rootDir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(full, rootDir, out);
    } else if (entry.isFile()) {
      out.push(path.relative(rootDir, full).replace(/\\/g, '/'));
    }
  }
  return out;
}

function writeZipFromDir(sourceDir: string, outZipPath: string): void {
  const relFiles = collectFiles(sourceDir, sourceDir).sort();
  const localParts: Buffer[] = [];
  const centralParts: Buffer[] = [];
  let offset = 0;

  for (const relPath of relFiles) {
    const fullPath = path.join(sourceDir, relPath);
    const raw = fs.readFileSync(fullPath);
    const nameBuf = Buffer.from(relPath, 'utf8');
    const isMedia = /\.(mp4|jpg|jpeg|png|webp|mp3|woff2)$/i.test(relPath);
    const method = isMedia ? 0 : 8;
    const compressed = method === 0 ? raw : zlib.deflateRawSync(raw, { level: 9 });
    const checksum = crc32(raw);

    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(method, 8);
    local.writeUInt16LE(0, 10);
    local.writeUInt16LE(0x5421, 12);
    local.writeUInt32LE(checksum, 14);
    local.writeUInt32LE(compressed.length, 18);
    local.writeUInt32LE(raw.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);

    localParts.push(local, nameBuf, compressed);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(0x031e, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt16LE(method, 10);
    central.writeUInt16LE(0, 12);
    central.writeUInt16LE(0x5421, 14);
    central.writeUInt32LE(checksum, 16);
    central.writeUInt32LE(compressed.length, 20);
    central.writeUInt32LE(raw.length, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE((0o100644 << 16) >>> 0, 38);
    central.writeUInt32LE(offset, 42);

    centralParts.push(central, nameBuf);
    offset += local.length + nameBuf.length + compressed.length;
  }

  const centralDirBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(relFiles.length, 8);
  eocd.writeUInt16LE(relFiles.length, 10);
  eocd.writeUInt32LE(centralDirBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  fs.writeFileSync(outZipPath, Buffer.concat([...localParts, centralDirBuf, eocd]));
}

function prerenderAppHtml(rootDir: string): string {
  const tmpFile = path.join(os.tmpdir(), `ragnarok-ssr-${process.pid}.cjs`);
  try {
    esbuild.buildSync({
      stdin: {
        contents:
          "import React from 'react'; import { renderToString } from 'react-dom/server'; import App from './src/App.tsx'; export const html = renderToString(React.createElement(App));",
        resolveDir: rootDir,
        loader: 'tsx',
      },
      bundle: true,
      platform: 'node',
      format: 'cjs',
      outfile: tmpFile,
    });
    const nodeRequire = createRequire(import.meta.url);
    delete nodeRequire.cache[nodeRequire.resolve(tmpFile)];
    const { html } = nodeRequire(tmpFile) as { html: string };
    return html;
  } finally {
    if (fs.existsSync(tmpFile)) {
      fs.rmSync(tmpFile, { force: true });
    }
  }
}

function afboosterStaticOutputPlugin() {
  return {
    name: 'afbooster-static-output',
    closeBundle() {
      const rootDir = __dirname;
      const rootAssets = path.resolve(rootDir, 'assets');
      const distDir = path.resolve(rootDir, 'dist');
      const distAssets = path.resolve(distDir, 'assets');
      const distHtml = path.resolve(distDir, 'index.html');
      const outZip = path.resolve(rootDir, 'afbooster-upload.zip');

      if (fs.existsSync(rootAssets)) {
        fs.mkdirSync(distAssets, { recursive: true });
        fs.cpSync(rootAssets, distAssets, { recursive: true });
      }

      const privateAttachments = path.resolve(distAssets, 'aistudio');
      if (fs.existsSync(privateAttachments)) {
        fs.rmSync(privateAttachments, { recursive: true, force: true });
      }

      if (fs.existsSync(distAssets)) {
        for (const entry of fs.readdirSync(distAssets)) {
          if (/^(hero-midgard-poster|ragnarok-logo)-.+\.(jpg|png)$/.test(entry)) {
            fs.rmSync(path.resolve(distAssets, entry), { force: true });
          }
        }
      }

      if (fs.existsSync(distHtml)) {
        const ssrMarkup = prerenderAppHtml(rootDir);
        const html = fs
          .readFileSync(distHtml, 'utf8')
          .replace(/(\.\/)?assets\/hero-midgard-poster-[^"']+\.jpg/g, './assets/images/hero-midgard-poster.jpg')
          .replace(/(\.\/)?assets\/ragnarok-logo-[^"']+\.png/g, './assets/images/ragnarok-logo.png')
          .replace(/<script\b[^>]*src="\.\/script\.js"[^>]*><\/script>/gi, '<script defer src="./script.js"></script>')
          .replace(/<link\b[^>]*href="\.\/style\.css"[^>]*>/gi, '<link rel="stylesheet" href="./style.css">')
          .replace('<div id="root"></div>', `<div id="root">${ssrMarkup}</div>`);
        fs.writeFileSync(distHtml, html, 'utf8');
      }

      if (fs.existsSync(distDir)) {
        writeZipFromDir(distDir, outZip);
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
