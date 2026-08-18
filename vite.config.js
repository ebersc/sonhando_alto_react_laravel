import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [
        laravel({
            input: 'resources/js/app.jsx',
            refresh: true,
        }),
        react(),
    ],
    resolve: {
        alias: {
            '@': '/resources/js',
        },
    },
    server: {
        host: '0.0.0.0', // Permite conexões externas ao container
        port: 5173,
        strictPort: true,
        hmr: {
            host: 'localhost', // O navegador tenta se conectar no host
        },
        watch: {
            usePolling: true, // Garante que alterações em volumes montados no Podman sejam detectadas
        },
    },
});
