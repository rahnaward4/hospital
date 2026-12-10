# How to Apply Graphic Enhancements Without Removing Anything

Your existing files, text, images, and logic stay **100% untouched**. Follow these 3 quick steps:

1. Upload **`graphic-enhance.css`** and **`graphic-enhance.js`** into the same folder as your `index.html` in your GitHub repository (`rahnaward4/hospital`).
2. Open your existing **`index.html`** and add these two lines right before `</head>`:
   ```html
   <link rel="stylesheet" href="graphic-enhance.css" />
   <script src="graphic-enhance.js" defer></script>
   ```
3. Save and commit on GitHub. Your site and installed mobile app will immediately get:
   - A sticky glass header with gradient hospital title (`<h1>`)
   - Clean pill buttons for **دری | پښتو | English** with automatic RTL/LTR alignment
   - Accent-bordered section titles (`<h2>`, `<h3>`) properly placed above their related cards
   - Soft shadows, rounded cards, and a pulsing emergency ambulance button
