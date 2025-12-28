/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
	darkMode: 'class',
	theme: {
		extend: {
			colors: {
				accent: {
					DEFAULT: '#C6FE61',
				},
			},
			boxShadow: {
				soft: '0 12px 30px rgba(16, 24, 40, 0.08)',
				softDark: '0 16px 40px rgba(0, 0, 0, 0.35)',
			},
		},
	},
	plugins: [],
};

