/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif']
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)'
            },
            colors: {
                background: 'hsl(var(--background))',
                foreground: 'hsl(var(--foreground))',
                card: {
                    DEFAULT: 'hsl(var(--card))',
                    foreground: 'hsl(var(--card-foreground))'
                },
                popover: {
                    DEFAULT: 'hsl(var(--popover))',
                    foreground: 'hsl(var(--popover-foreground))'
                },
                primary: {
                    DEFAULT: 'hsl(var(--primary))',
                    foreground: 'hsl(var(--primary-foreground))'
                },
                secondary: {
                    DEFAULT: 'hsl(var(--secondary))',
                    foreground: 'hsl(var(--secondary-foreground))'
                },
                muted: {
                    DEFAULT: 'hsl(var(--muted))',
                    foreground: 'hsl(var(--muted-foreground))'
                },
                accent: {
                    DEFAULT: 'hsl(var(--accent))',
                    foreground: 'hsl(var(--accent-foreground))'
                },
                destructive: {
                    DEFAULT: 'hsl(var(--destructive))',
                    foreground: 'hsl(var(--destructive-foreground))'
                },
                border: 'hsl(var(--border))',
                input: 'hsl(var(--input))',
                ring: 'hsl(var(--ring))',
                chart: {
                    '1': 'hsl(var(--chart-1))',
                    '2': 'hsl(var(--chart-2))',
                    '3': 'hsl(var(--chart-3))',
                    '4': 'hsl(var(--chart-4))',
                    '5': 'hsl(var(--chart-5))'
                },
                purple: {
                    50: '#EFFFF4',
                    100: '#DDF7E6',
                    200: '#B5EFC8',
                    300: '#6CF59A',
                    400: '#2DEB6A',
                    500: '#1FD15A',
                    600: '#0E7A3A',
                    700: '#0B6B31',
                    800: '#0A5228',
                    900: '#073A1C',
                    950: '#04200F'
                },
                indigo: {
                    50: '#F0FDF4',
                    100: '#DCFCE7',
                    200: '#BBF7D0',
                    300: '#86EFAC',
                    400: '#5CF58D',
                    500: '#2DEB6A',
                    600: '#4D7C0F',
                    700: '#3F6212',
                    800: '#365314',
                    900: '#2A4210',
                    950: '#1A2A0A'
                },
                blue: {
                    50: '#F7FEE7',
                    100: '#ECFCCB',
                    200: '#D9F99D',
                    300: '#BEF264',
                    400: '#C6F75A',
                    500: '#A3E635',
                    600: '#4D7C0F',
                    700: '#3F6212',
                    800: '#365314',
                    900: '#2A4210',
                    950: '#1A2A0A'
                },
                pink: {
                    400: '#FFA05C',
                    500: '#FF8A3D',
                    600: '#EA580C'
                },
                slate: {
                    50: '#F5FAF6',
                    100: '#E9F2EC',
                    200: '#D6E6DB',
                    300: '#C5D8CB',
                    400: '#9AABA1',
                    500: '#6E8277',
                    600: '#4A5D52',
                    700: '#2A3A30',
                    800: '#1C261F',
                    900: '#111713',
                    950: '#070A08'
                },
                gray: {
                    300: '#C9D6CE',
                    400: '#9AABA1',
                    500: '#6E8277'
                }
            },
            animation: {
                "blob": "blob 10s infinite",
                "shimmer": "shimmer 2s linear infinite",
            },
            keyframes: {
                blob: {
                    "0%": {
                        transform: "translate(0px, 0px) scale(1)",
                    },
                    "33%": {
                        transform: "translate(30px, -50px) scale(1.1)",
                    },
                    "66%": {
                        transform: "translate(-20px, 20px) scale(0.9)",
                    },
                    "100%": {
                        transform: "translate(0px, 0px) scale(1)",
                    },
                },
                shimmer: {
                    from: {
                        backgroundPosition: "0 0"
                    },
                    to: {
                        backgroundPosition: "-200% 0"
                    }
                }
            }
        }
    },
    plugins: [],
}
