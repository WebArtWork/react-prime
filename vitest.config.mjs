import { transformWithOxc } from 'vite';
import { defineConfig } from 'vitest/config';

// The library sources are .js files with JSX. Vite only runs its JSX transform on .jsx and .tsx files, so this
// plugin transforms the library and spec files with the React 19 automatic runtime first.
const jsxInJs = {
    name: 'react-prime:jsx-in-js',
    enforce: 'pre',
    async transform(code, id) {
        if (!/[\\/]components[\\/](lib|test)[\\/].*\.js$/.test(id.split('?')[0])) {
            return null;
        }

        return transformWithOxc(code, id, { lang: 'jsx', jsx: { runtime: 'automatic' } });
    }
};

export default defineConfig({
    plugins: [jsxInJs],
    test: {
        environment: 'jsdom',
        include: ['components/test/**/*.spec.js'],
        setupFiles: ['components/test/setup.js']
    }
});
