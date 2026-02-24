// tailwind.config.js
module.exports = {
    darkMode: 'class', // <--- Añadir esta línea
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                light: {
                    bg: '#ffffff'
                },

                dark: {
                    bg: '#000000'
                }
            }
        },
    },
    plugins: [],
}
