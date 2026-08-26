/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                church: {
                    blue: '#0B1A33',
                    'blue-light': '#1A2F4F',
                    'blue-dark': '#060F1F',
                    gold: '#C9A84C',
                    'gold-light': '#DECA7A',
                    'gold-dark': '#A8883A',
                    cream: '#F8F5EE',
                },
            },
            fontFamily: {
                serif: ['Playfair Display', 'serif'],
                sans: ['Inter', 'sans-serif'],
            },
            keyframes: {
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                glow: {
                    '0%, 100%': { opacity: 0.6 },
                    '50%': { opacity: 1 },
                },
            },
            animation: {
                shimmer: 'shimmer 3s ease-in-out infinite',
                float: 'float 4s ease-in-out infinite',
                glow: 'glow 2s ease-in-out infinite',
            },
            backgroundImage: {
                'gold-gradient': 'linear-gradient(135deg, #C9A84C, #DECA7A, #C9A84C)',
                'blue-gradient': 'linear-gradient(135deg, #0B1A33, #1A2F4F)',
            },
        },
    },
    plugins: [],
}