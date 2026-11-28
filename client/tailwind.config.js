/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F8F4EF',
          50: '#FDFBF9',
          100: '#F8F4EF',
          200: '#F0E8DC',
          300: '#E8DCC9',
        },
        card: '#FFFCF9',
        forest: {
          DEFAULT: '#1F4A3F',
          light: '#2B6154',
          dark: '#14332B',
          hover: '#173B32',
        },
        rose: {
          DEFAULT: '#E3AEAE',
          50: '#FAF0F0',
          100: '#F4DDDD',
          200: '#E3AEAE',
          300: '#CF9292',
          400: '#BD7676',
        },
        sage: {
          DEFAULT: '#A3B59A',
          50: '#F3F6F1',
          100: '#E1E9DD',
          200: '#C2D1BC',
          300: '#A3B59A',
          400: '#849A7A',
        },
        olive: {
          DEFAULT: '#6B7B4F',
          dark: '#52603B',
          light: '#889B66',
        },
        taupe: {
          DEFAULT: '#E6DDD2',
          light: '#F2ECE4',
          dark: '#D0C3B2',
        },
        gold: {
          DEFAULT: '#E8C77A',
          light: '#F3DEC2',
          dark: '#D4AA55',
        },
        charcoal: '#2B2B2B',
        muted: '#6F6A65',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      boxShadow: {
        'soft': '0 8px 30px rgba(43, 43, 43, 0.04)',
        'soft-lg': '0 15px 45px rgba(31, 74, 63, 0.08)',
        'glass': '0 8px 32px 0 rgba(31, 74, 63, 0.07)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float': 'float 4s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
