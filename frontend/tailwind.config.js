export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        rentelo: {
          primary: '#111827', // slate-900
          accent: '#16a34a',  // green-600
        }
      },
      borderRadius: { '2xl': '1rem' }
    },
  },
  plugins: [],
}