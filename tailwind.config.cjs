module.exports = {
  // Be explicit about which folders/files to scan to avoid matching node_modules
  content: [
    './index.html',
    './*.{ts,tsx,js,jsx,html}',
    './components/**/*.{ts,tsx,js,jsx,html}',
    './services/**/*.{ts,tsx,js,jsx,html}',
    './database/**/*.{sql,html}',
    '!./node_modules/**'
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
