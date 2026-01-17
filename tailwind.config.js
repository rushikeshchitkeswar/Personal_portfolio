/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'obsidian': '#0a0a0a',
                'charcoal': '#121212',
                'electric-blue': '#00f3ff',
                'neon-cyan': '#00f3ff',
                'soft-gray': '#e0e0e0',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            backdropBlur: {
                'xs': '2px',
            }
        },
    },
    plugins: [],
}
