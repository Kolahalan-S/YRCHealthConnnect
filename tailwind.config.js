/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1A6B4A',
          50: '#E8F5EF',
          100: '#C5E8D6',
          200: '#9ED6BA',
          300: '#6DC09A',
          400: '#40A87D',
          500: '#1A6B4A',
          600: '#145A3D',
          700: '#0F4830',
          800: '#093523',
          900: '#042115',
        },
        accent: {
          DEFAULT: '#E63946',
          50: '#FDE8E9',
          100: '#FAC5C8',
          200: '#F59EA3',
          300: '#EF747C',
          400: '#EB535D',
          500: '#E63946',
          600: '#CB2D39',
          700: '#B0222D',
          800: '#931820',
          900: '#6E0E16',
        },
        warm: {
          DEFAULT: '#F4A261',
          50: '#FEF3E8',
          100: '#FDE0C1',
          200: '#FBC995',
          300: '#F8B269',
          400: '#F4A261',
          500: '#F08030',
          600: '#D96B1E',
          700: '#B85716',
          800: '#96430F',
          900: '#72300A',
        },
        surface: '#F8FAF9',
        card: '#FFFFFF',
        border: '#E5EBE8',
        'text-primary': '#1A1F1E',
        'text-muted': '#6B7280',
      },
      fontFamily: {
        display: ['Outfit', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'count-up': 'countUp 0.6s ease-out',
        'flip': 'flip 0.6s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        flip: {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(180deg)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231A6B4A' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgba(0,0,0,0.06), 0 1px 2px 0 rgba(0,0,0,0.04)',
        'card-hover': '0 10px 25px -5px rgba(0,0,0,0.08), 0 4px 10px -5px rgba(0,0,0,0.04)',
        'modal': '0 20px 60px -15px rgba(0,0,0,0.2)',
        'inner-card': 'inset 0 2px 4px 0 rgba(0,0,0,0.04)',
      },
      screens: {
        'xs': '480px',
      },
    },
  },
  plugins: [],
}
