# Microsoft Store listing

`metadata.json` is the listing copy for Partner Center (English, US). The `.txt`
files next to it hold the same text, one file per field, in the form
`asc msstore listings update` reads. `./apply.sh` runs it as a dry run, and
`./apply.sh --apply` writes it into the pending submission. It needs the
`MSSTORE_*` credentials and an existing first submission, so the first one is
filled in by hand from these files. `store-tile-300.png` is the 300x300 app tile
for the listing. If you edit `metadata.json`, regenerate the `.txt` files, and
check it with the
`microsoft-store-optimization` checker before changing it:

    python3 ~/.claude/skills/microsoft-store-optimization/scripts/check_metadata.py packaging/msstore/listing/metadata.json

Partner Center values that are not in the JSON:

| Field | Value |
|---|---|
| Category | Developer tools |
| Privacy policy URL | https://postbirdapp.com/privacy.html |
| Website | https://postbirdapp.com |
| Support contact | https://github.com/Paxa/postbird/issues |
| Price | Free |
| Age rating | IARC questionnaire: no user-generated content shared with others, no purchases, no location, no chat |
| Minimum OS | Windows 10 1809 (matches the manifest) |
| Screenshots | Six Windows captures from CI (see below) |

## Screenshots

CI takes them. The build job runs the app's built-in screenshot tour
(`scripts/appstore/screenshot_tour.ts`) against a throwaway PostgreSQL seeded with
`scripts/appstore/seed_demo_db.sql`, using `scripts/msstore/capture_screenshots_windows.ps1`.
It sets the runner's display to 1920x1080, saves the window at each scene, and uploads
the PNGs as the `store-screenshots` artifact (14 days). Six scenes, about 1424x892:
rows, structure, query, foreign-key, json, monitoring. The login screen is skipped
because it prefills the OS user name.

Partner Center's API has no screenshot upload, so download that artifact and add the
images to the listing by hand. `site/assets/screenshots/` shows macOS window chrome
and does not go in a Windows listing.
