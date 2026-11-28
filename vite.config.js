import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { handleApiRequest } from './server/apiRouter.js'

function labukApiPlugin() {
  return {
    name: 'labuk-api-middleware',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url && req.url.startsWith('/api')) {
          handleApiRequest(req, res).catch(next);
        } else {
          next();
        }
      });
    }
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // Populate process.env so server middleware has access to PAYSTACK_SECRET_KEY
  Object.assign(process.env, env);

  return {
    plugins: [
      react(),
      tailwindcss(),
      labukApiPlugin()
    ],
  };
})
