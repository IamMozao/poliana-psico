import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Connect, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const root = dirname(fileURLToPath(import.meta.url));

const rewriteAdmin: Connect.NextHandleFunction = (req, _res, next) => {
  if (req.url && /^\/admin\/?(\?|$)/.test(req.url)) {
    req.url = req.url.replace(/^\/admin\/?/, '/admin.html');
  }
  next();
};

const adminRoute: Plugin = {
  name: 'admin-route',
  configureServer(server) {
    server.middlewares.use(rewriteAdmin);
  },
  configurePreviewServer(server) {
    server.middlewares.use(rewriteAdmin);
  },
};

export default defineConfig({
  plugins: [react(), adminRoute],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        admin: resolve(root, 'admin.html'),
      },
    },
  },
});
