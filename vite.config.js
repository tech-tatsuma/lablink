import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const backendUrl = env.REACT_APP_BASE_URL;

  return {
    plugins: [react()],
    server: backendUrl
      ? {
          proxy: {
            "/api": {
              target: backendUrl,
              changeOrigin: true,
              rewrite: (path) => path.replace(/^\/api/, ""),
              headers: env.REACT_APP_API_KEY
                ? { "X-API-KEY": env.REACT_APP_API_KEY }
                : {},
            },
          },
        }
      : undefined,
  };
});
