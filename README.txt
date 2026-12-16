ADVENTURE RACE HQ — iPhone PWA

Files:
- index.html, app.js: app
- manifest.webmanifest: install metadata
- sw.js: offline cache
- icons/: home-screen icons

To install on iPhone:
1. Host the contents of this folder at an HTTPS address.
2. Open that address in Safari on your iPhone.
3. Tap Share -> Add to Home Screen -> Add.

Data is stored locally in the browser on that device. Use More -> Export backup regularly.
No login, analytics, or external data service is included.

For deployment, upload the contents (not the parent folder) to a static host that supports HTTPS.


GARMIN ACTIVITY IMPORT (v1)
- In Garmin Connect, open a completed activity and use the activity menu to choose Export Original (FIT).
- On iPhone, save/share the FIT file into Files, then open Adventure Race HQ > Training > Import Garmin workout and choose the file.
- On Mac, download the FIT file and choose it from Finder in the same import panel.
- FIT, TCX and GPX files are supported. The importer reads available sport, date, duration, distance, elevation and heart-rate data.
- Check the preview, confirm the sport, optionally match a planned session, then save.
- Duplicate detection prevents importing the same activity details twice. Keep exporting a backup before major app updates.
- This first version is file-based; automatic Garmin Connect syncing is not included.
