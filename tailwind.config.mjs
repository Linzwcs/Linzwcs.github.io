/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,md,ts}'],
    theme: {
        extend: {
            colors: {
                canvas: '#e9eef0',
                paper: '#fcfcf9',
                sky: '#dde9ed',
                edge: '#748e9c',
                frame: '#b6ccd5',
                ink: '#172d3b',
                sub: '#3e5665',
                primary: '#245e76',
                line: '#cbd6d7',
            },
            fontFamily: {
                sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
                pixel: ['"Pixelify Sans Variable"', 'monospace'],
            },
        },
    },
    plugins: [],
};
