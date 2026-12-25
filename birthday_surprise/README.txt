BIRTHDAY SURPRISE WEBSITE
=========================

HOW TO OPEN
1. Extract the ZIP file.
2. Open the folder.
3. Double-click index.html (Chrome/Edge recommended).

HOW TO ADD HER PHOTOS
1. Open the assets folder.
2. Replace photo-main.svg with your main photo (recommended: rename your image to photo-main.jpg).
3. Open index.html and change:
   assets/photo-main.svg
   to:
   assets/photo-main.jpg
4. Do the same for photo-1 through photo-6 in memories.html.
   Example: assets/photo-1.svg -> assets/photo-1.jpg
5. Keep the filenames consistent with the HTML, or update the HTML paths.

PERSONALIZE THE LETTER
Open letter.html and edit the paragraphs and sign-off to make it sound like you.

MUSIC
Add an MP3 you are allowed to use at assets/your-song.mp3.
The music button works after a user click (browsers block autoplay).

COUNTDOWN
The home page countdown currently counts down to the next midnight.
For a fixed date, edit the updateCountdown() function in script.js.

PAGES
- index.html: animated welcome page
- memories.html: interactive photo gallery + lightbox
- letter.html: letter page
- wishes.html: birthday cake + wish button + confetti

TECH
Plain HTML, CSS and JavaScript only. Google Fonts are loaded online; the rest runs locally.
