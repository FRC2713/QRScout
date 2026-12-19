# Host QRScout

Use Node 24 and run `npm ci`. Build with `BASE_PATH=/ npm run build` for a domain root, or set a path with both slashes such as `/scout/`. The default remains `/QRScout/`. Upload the contents of dist to that path on an HTTPS static host. For Pages select GitHub Actions as the publishing source and set the repository variable BASE_PATH if necessary.

For a local test run `BASE_PATH=/ npm run preview` after a root build. PR preview artifacts also use the root path. Extract them and serve with `python3 -m http.server 8080 --bind 127.0.0.1` from the extracted directory. Only run previews from changes you trust.

Verify the manifest, schema, app icons and offline reload at the intended URL. Keep the previous site artifact for rollback. A different origin has separate browser storage.

## Optional schedule lookup

At the first schedule request enter your own [TBA read key](https://www.thebluealliance.com/account) on a trusted deployment. It stays in memory until reload or tab close. Cancel to scout manually. Do not embed credentials in the build, public configuration or PRs. Before handoff revoke the previous build key, remove the TBA_API_KEY repository secret and audit remaining integrations and deploy keys.
