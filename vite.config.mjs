import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // the app's .js files contain JSX, as Create React App allowed
  plugins: [react()],
  oxc: { include: /src\/.*\.[jt]sx?$/, lang: 'tsx', jsx: { runtime: 'automatic' } },
  optimizeDeps: { rolldownOptions: { moduleTypes: { '.js': 'jsx' } } },
  server: { port: 3000 },
  build: { outDir: 'build', rolldownOptions: { moduleTypes: { '.js': 'jsx' } } },
  test: { environment: 'jsdom', globals: true, setupFiles: './src/setupTests.js' },
});
