/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#000000",
        accent: "#00F7FF", // Electric Cyan
        textMain: "#FFFFFF",

        // Academics Section Specific Colors - Updated Spec
        'academics-bg': '#F9FAFB', // Page background
        'academics-surface': '#FFFFFF', // Card background
        'academics-border': '#E5E7EB', // Borders
        'academics-text': '#111827', // Headings (Gray-900)
        'academics-text-secondary': '#374151', // Body (Gray-700)
        'academics-text-muted': '#6B7280', // Metadata (Gray-500)
        'academics-accent': '#0D9488', // Teal
        'academics-success': '#10B981', // Green
        'academics-warning': '#F59E0B', // Amber
        'academics-error': '#EF4444', // Red
        'academics-teal-tint': '#F0FDFA', // Teal Tint background
        'academics-dark-surface': '#1F2937', // Dark Surface
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'], // Keep existing
        'instrument-serif': ['"Instrument Serif"', 'serif'], // New Display Font
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"Inter"', 'monospace'], // Use Inter Mono for numbers if available, else Inter
        clash: ['"Clash Display"', 'sans-serif'],
        bebas: ['"Bebas Neue"', 'sans-serif'],
        'dm-sans': ['"DM Sans"', 'sans-serif'],
        'space-grotesk': ['"Space Grotesk"', 'sans-serif'],
      },
      // Adding custom neon shadows for the "Glowing" effect
      boxShadow: {
        'neon': '0 0 15px rgba(0, 247, 255, 0.4)',
        'neon-strong': '0 0 30px rgba(0, 247, 255, 0.7)',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.5s ease-out forwards',
      }
    },
  },
  plugins: [],
};