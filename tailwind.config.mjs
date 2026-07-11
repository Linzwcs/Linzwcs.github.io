/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
      extend: {
        colors: {
          paper: '#f4f7f9',
          surface: '#fbfcfd',
          ink: '#18242e',
          sub: '#5e6b76',
          primary: '#315f7a',
          accent: '#6f8490',
          line: '#d8e1e7',
        },
        fontFamily: {
          sans: [
            '"Inter Variable"',
            'ui-sans-serif',
            'system-ui',
            '-apple-system',
            'BlinkMacSystemFont',
            '"Segoe UI"',
            'sans-serif',
          ],
          serif: [
            '"Source Serif 4 Variable"',
            '"Iowan Old Style"',
            '"Palatino Linotype"',
            'Palatino',
            'Georgia',
            'serif',
          ],
          mono: [
            '"IBM Plex Mono"',
            '"SFMono-Regular"',
            'Consolas',
            '"Liberation Mono"',
            'monospace',
          ],
        },
      }
    },
    plugins: [],
}
