/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
      "./components/**/*.{js,ts,jsx,tsx}", // If you have a components folder
      "./pages/**/*.{js,ts,jsx,tsx}",     // If you have a pages folder (for Next.js or similar)
      // Add any other directories where you use Tailwind classes
    ],
    theme: {
      extend: {},
    },
    plugins: [],
  }