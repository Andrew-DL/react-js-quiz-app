import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

setupFiles: ['./src/setup.js']

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    test: {
        environment: 'jsdom',
        setupFiles: './src/setup.js',
        coverage: {
            provider: 'istanbul'
        }
    }
});
