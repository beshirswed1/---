  /** @type {import('tailwindcss').Config} */
  export default {
    content: ["./src/**/*.{html,js}"],
    theme: {
      extend: {colors: {
                        'primary-bg': '#D4C9A8',
                        'primary-text': '#26211C',
                    },
                    fontFamily: {
                        cairo: ['Cairo', 'sans-serif'],
                        inter: ['Inter', 'sans-serif'],
                    }},
    },
    plugins: [],
  }