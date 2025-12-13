/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    theme: {
      extend: {
        colors: {
          paper: '#faf9f6',
          surface: '#ffffff',
          ink: '#44403c',
          sub: '#78716c',
          primary: '#6366f1',
          accent: '#f43f5e',
        },
        fontFamily: {
          sans: ['Nunito', 'sans-serif'],
          mono: ['Space Mono', 'monospace'],
        },
        boxShadow: {
          'soft': '0 4px 20px -2px rgba(99, 102, 241, 0.1)',
        }
      }
    },
    plugins: [],
}