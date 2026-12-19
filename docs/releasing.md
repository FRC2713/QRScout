# Release checklist

Use Node 24 and run `npm ci && npm test && npm run build`. The build runs TypeScript checks. Verify a practice match and an offline reload on a tablet. Make Checks / verify required before merging into main.

From Actions run Prepare release on main. Choose patch for fixes, minor for compatible additions, major for an approved breaking change. The workflow increments the highest stable vX.Y.Z tag (initial fallback is package.json) and prepares a draft with the Pages build. Tags are the release version source. Publish or discard the current draft before starting another.

Check the draft commit, static file path, release notes, configuration compatibility and any migration instructions. Publish manually after review. Pages deploys from main independently. For rollback, revert the offending change through a reviewed PR and validate the redeployment with a saved configuration.
