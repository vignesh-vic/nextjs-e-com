/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/userComponents/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/authentication/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/Nav-section/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/layouts/**/*.{js,ts,jsx,tsx,mdx}",

  ],
  theme: {
    extend: {
      boxShadow: {
        custom: 'rgba(0, 0, 0, 0.35) 0px 5px 15px',
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      backgroundImage: {
        offerImage: "url('/homePageImages/offer_bg.png')",
        relatedProductImage: "url('/homePageImages/blue_bg.png')",
        bottomRelatedProductImage: "url('/homePageImages/yellow_bg.png')",
        bgAppAddImage: "url('/homePageImages/dowload_app_bg.png')",
        heart: "url('/heart.png')", // Ensure the sprite URL matches your project setup
        blog: "url('/blog_bg1.png')",
        Festival:"url('/Festival/Header banner.png')"
          },
      keyframes: {
        slider: {
          '0%': { transform: 'translateY(-85px)' },
          '5%': { transform: 'translateY(0px)' },
          '30%': { transform: 'translateY(0px)' },
          '35%': { transform: 'translateY(85px)' },
          '65%': { transform: 'translateY(85px)' },
          '70%': { transform: 'translateY(170px)' },
          '100%': { transform: 'translateY(170px)' },
        },
        heart: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "-2800px 0" },
        },
        orderFloat: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        spinSlow: {
          '0%': { transform: 'translate(-50%, -50%) rotate(0deg) scale(1)' },
          '50%': { transform: 'translate(-50%, -50%) rotate(180deg) scale(1.2)' },
          '100%': { transform: 'translate(-50%, -50%) rotate(360deg) scale(1)' },
        },
        slide: {
          '0%, 100%': { transform: 'translateY(0) rotate(-15deg)' },
          '50%': { transform: 'translateY(-30px) rotate(15deg)' },
        },
        orderBounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-30px)' },
        },
      },
      animation: {
        slider: 'slider 7s linear infinite',
        heart: "heart 1s steps(28)  ",
        rotate: 'rotate 10s linear infinite',
        orderFloat: 'float 2s ease-in-out infinite',
        spinSlow:'spinSlow 1.5s linear infinite',
        slide: 'slide 1.8s ease-in-out infinite',
        orderBounce: 'bounce 3s ease-in-out infinite',
      },
     
    },
  },
  plugins: [
    require('tailwind-scrollbar'),
  ],
};
