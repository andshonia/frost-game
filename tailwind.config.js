/** Rebuild assets/css/tailwind.css after changing classes in index.html:
 *  npx tailwindcss@3 -c tailwind.config.js -i tailwind.input.css -o assets/css/tailwind.css --minify
 */
module.exports = {
  content: ['./index.html'],
  theme: { extend: {} },
  plugins: []
};
