import type { Config } from "tailwindcss";

export default {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // Dark Luxury Theme
                background: "#0A0A0A",
                foreground: "#F5F5F5",

                // Gold/Amber Accent Colors
                gold: {
                    DEFAULT: "#D4A853",
                    50: "#FBF5E6",
                    100: "#F5E6C3",
                    200: "#EBD194",
                    300: "#E0BC65",
                    400: "#D4A853",
                    500: "#C9942A",
                    600: "#A67B22",
                    700: "#83611A",
                    800: "#604712",
                    900: "#3D2D0A",
                },

                primary: {
                    DEFAULT: "#D4A853",
                    foreground: "#0A0A0A",
                },

                // Status Colors (muted for dark theme)
                signal: {
                    green: {
                        DEFAULT: "#4ADE80",
                        light: "rgba(74, 222, 128, 0.1)",
                    },
                    red: {
                        DEFAULT: "#F87171",
                        light: "rgba(248, 113, 113, 0.1)",
                    },
                    blue: {
                        DEFAULT: "#60A5FA",
                        light: "rgba(96, 165, 250, 0.1)",
                    }
                },

                // Card/Surface Colors
                card: {
                    DEFAULT: "rgba(20, 20, 20, 0.8)",
                    foreground: "#F5F5F5",
                },
                muted: {
                    DEFAULT: "rgba(255, 255, 255, 0.05)",
                    foreground: "#A3A3A3",
                },
                border: "rgba(255, 255, 255, 0.08)",
            },
            boxShadow: {
                'gold-glow': '0 0 20px rgba(212, 168, 83, 0.2)',
                'card': '0 4px 20px rgba(0, 0, 0, 0.4)',
                'card-hover': '0 8px 30px rgba(0, 0, 0, 0.6)',
            },
            borderRadius: {
                '2xl': '1rem',
                '3xl': '1.5rem',
                '4xl': '2rem',
            },
        },
    },
    plugins: [],
} satisfies Config;
