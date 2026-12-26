100 DAYS WITH SONIA — WEBSITE

HOW TO OPEN
1. Extract the ZIP file completely.
2. Open the extracted folder.
3. Double-click index.html (Chrome or Edge recommended).
4. Choose a song, then enter the password.

PASSWORD
SoniForever

The password is checked in script.js. To change it, find:
value.toLowerCase()==='soniforever'
and replace soniforever with your preferred password in lowercase.

CONTENTS
- Six connected pages: welcome/password + song picker, playful question, anniversary letter, memory lane, couple photo gallery, final message.
- Three bundled songs: Pardesiya, Sitaare, Be My Baby.
- Your supplied photographs and screenshots are stored in assets/images.
- Music begins after a user interaction because browsers block automatic audio playback.

CUSTOMIZATION
- Replace/add photos in assets/images and update the galleryPhotos list in script.js.
- Keep the folder structure intact so images and songs continue to load.
- For hosting, upload the entire extracted folder to a static host (for example GitHub Pages or Netlify), not just index.html.

NOTE
This is a front-end surprise website. The password is a playful page gate, not secure authentication; the password can be viewed by someone inspecting the site's JavaScript.
