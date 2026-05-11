/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './lib/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#2D5016',
          light: '#3d6b1e',
          dark: '#1e3610',
        },
        amber: {
          herb: '#8B6914',
          light: '#b08a1c',
          pale: '#f0e4b0',
        },
        terracotta: {
          DEFAULT: '#C4813A',
          light: '#d4975a',
          dark: '#a66830',
        },
        cream: {
          DEFAULT: '#FAF7F0',
          dark: '#F0EAD6',
          deeper: '#e8dfc8',
        },
        warmBrown: '#2C2316',
        dark: '#1A1A1A',
      },
      fontFamily: {
        bengali: ['var(--font-hind)', 'Hind Siliguri', 'sans-serif'],
        sans: ['var(--font-hind)', 'Hind Siliguri', 'system-ui', 'sans-serif'],
      },
      lineHeight: {
        bengali: '1.85',
        relaxed: '1.7',
      },
      borderRadius: {
        blob: '60% 40% 55% 45% / 45% 55% 40% 60%',
        'blob-alt': '40% 60% 45% 55% / 55% 45% 60% 40%',
      },
      backgroundImage: {
        'grain': "url('/images/brand/grain-texture.svg')",
        'leaf-pattern': "url('/images/brand/leaf-pattern.svg')",
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
    },
  },
  plugins: [],
}
