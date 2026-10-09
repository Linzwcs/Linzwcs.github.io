/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
      extend: {
        colors: {
          paper: '#faf9f6',
          surface: '#f2f0eb',
          ink: '#292b28',
          sub: '#686c65',
          primary: '#496353',
          accent: '#879184',
          line: '#e5e5dd',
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
