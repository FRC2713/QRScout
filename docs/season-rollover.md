# Preparing a new game

Choose a coordinator and testers from at least two teams. Preserve prior years under config/. Copy the latest sample to config/YYYY/config.json, update the year, title, defaults and fields, and use unique codes. Include the intended column headings and one example scan in the review.

Share a candidate JSON file first. Teams can load the file through Edit Config → Upload Config or use Load from URL with a public raw JSON endpoint that allows cross-origin requests. A revision to a team's strategy only needs a new JSON file.

Test an empty form, zero scores, booleans, multi-line notes, repeated actions, a second match after reset, and an offline reload on a tablet. Check every column against the spreadsheet. Test manual scouting without a schedule.

To change the bundled starter, update the config import in src/store/store.ts and the README sample link together. Run the tests and production build. Check a fresh browser profile and an existing profile. Never clear saved team settings to force an update. Publish instructions for opting into the new configuration and reverting via a downloaded backup.
