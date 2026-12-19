# Community handoff

## Recruit first

Keep VITE_SHOW_HANDOFF unset until the announcement is approved. Preview locally with `VITE_SHOW_HANDOFF=true npm run dev`. To announce, set that repository Actions variable to true and deploy main. Remove the variable and redeploy to retire the banner. Test the volunteer link while signed out and signed in.

Publish a pinned issue with a named coordinator and the next review date. Ask for a GitHub handle and one task someone would like to try. Keep private details out of public replies. Pair volunteers on a review, device test or release rehearsal before granting access.

## Before moving the site

1. Confirm two owners can recover the organization and manage hosting. Record the current production commit, download its artifact and test a rollback on staging.
2. Stage the new site. Check HTTPS, manifest, app icons, schema, offline reload and a practice scan. Compare the exact scan and column names with the original. Check links in older configs.
3. Publish both addresses and the cutover date on the existing site and in the pinned issue. GitHub redirects the repository but does not redirect the Pages site. Keep both sites available through the backup period.
4. Ask each team to complete the device checklist below. Resolve failures before transfer. Do not promise that cached apps will survive.
5. Inventory secrets, integrations, webhooks and deploy keys. Revoke outgoing team credentials. Transfer the existing repository into the empty destination. Never reuse its old repository name at the source.
6. Recheck team permissions, main protections, Actions variables, environments, Pages, DNS and release access. Update README, issue links and volunteer links. Have another maintainer repeat the device checklist. On failure pause rollout and restore the known-good artifact at the controlled site.

## Device checklist

- Finish the current match. Scan any outstanding row and verify it reached your sheet.
- On **each device** use Download Config. Label the JSON file with the team and device. Keep the existing app installed. A backup contains settings, not match results.
- Open the confirmed new address online. Under Edit Config open the menu and choose Upload Config. Select the saved file. Verify the form and team number, reload, then compare Copy Column Names and a practice scan with the existing spreadsheet.
- Install the new app, reopen offline and repeat a match. Keep the previous app and file until the new setup passes. Report issues with the browser, device and sanitized example.
