Anvi TV - mobile web app (PWA)

FILES
  index.html            the app
  manifest.webmanifest  install details (name, icons, colours)
  sw.js                 lets the app open offline
  icons/                app icons

HOW TO PUT IT ONLINE (it must be served over https)
  GitHub Pages: create a repository, upload all these files keeping the icons folder,
                then Settings > Pages > deploy from the main branch.
  Netlify:      drag the whole folder onto app.netlify.com/drop.

HOW TO INSTALL ON A PHONE
  Android (Chrome): open the link, then menu > Install app (or Settings > Install app inside the app).
  iPhone (Safari):  open the link, Share > Add to Home Screen.

NOTES
  - Opening index.html straight from a file will not install or play streams. Use the https link.
  - Some streams will not play in a browser: they may be http-only, blocked in your region,
    or not allow web apps to read them. The app shows "Channel unavailable" for these.
  - Favourites, language filter and links are saved on the phone.
