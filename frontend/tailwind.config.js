// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [
//     "./components/**/*.{vue,js,ts}",
//     "./layouts/**/*.vue",
//     "./pages/**/*.vue",
//     "./plugins/**/*.{js,ts}",
//     "./app.vue"
//   ],
//   theme: { extend: {} },
//   plugins: []
// }
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{vue,js,ts}",
    "./layouts/**/*.{vue,js,ts}",
    "./pages/**/*.{vue,js,ts}",
    "./app.vue",
    "./plugins/**/*.{js,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'pastel-pink': '#FFB6D9',
        'pastel-pink-light': '#FFE4F1',
        'pastel-pink-dark': '#FF99CC',
        'pastel-white': '#FFF5FA',
      }
    }
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        light: {
          "primary": "#FFB6D9",
          "primary-focus": "#FF99CC",
          "primary-content": "#333333",
          "secondary": "#FFE4F1",
          "secondary-focus": "#FFB6D9",
          "secondary-content": "#333333",
          "accent": "#FFB6D9",
          "neutral": "#f5f5f5",
          "base-100": "#FFF5FA",
          "base-200": "#FFE4F1",
          "base-300": "#FFD9EB",
          "base-content": "#333333",
          "info": "#B8E0FA",
          "success": "#BBFB9E",
          "warning": "#FFD89B",
          "error": "#FF9A9A",
        }
      },
      "dark"
    ],
    darkTheme: "dark",
  },
}
