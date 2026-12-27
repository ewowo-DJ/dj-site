import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// base './' laat de site werken op gebruikersnaam.github.io/<repo-naam>/,
// welke naam je repo ook krijgt.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {port: 5173},
  // Twee pagina's: de site zelf en de Instagram-sjablonen.
  build: {rolldownOptions: {input: ['index.html', 'sjablonen.html']}},
});
