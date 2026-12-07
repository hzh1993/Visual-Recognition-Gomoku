// tailwind.config.js  
// npm init -y  # 如果还没有 package.json
// npm install -D tailwindcss@^3.4.17 postcss autoprefixer 
// npx tailwindcss -i ./src/input.css -o ./dist/output.css --minify
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"], // 根据你的实际文件名调整
  theme: {
    extend: {
      colors: {
        primary: '#2C3E50',
        secondary: '#E67E22',
        wood: '#DDBB8E',
        line: '#855E42',
      }
    }
  },
  plugins: [],
}