# Build System Bench

A Cloudflare Worker and static assets for `buildsystembench.com`. No database, credentials or external service is needed to run it. The site labels the Linux VM results as a pilot and serves the runnable harness and raw samples.

```sh
npm ci
npm test
npm run build
npm run dev
```

## Continuous deployment

1. Put this project at the root of `tuist/buildsystembench` and push `main`.
2. In Tuist’s Cloudflare dashboard, open Workers & Pages, create a Worker from the GitHub repository, and use `main` as the production branch. Set the Worker name to `buildsystembench`, the build command to `npm test`, and the deploy command to `npx wrangler deploy`. Cloudflare installs dependencies from the lockfile; no Cloudflare credential needs to be stored in GitHub. Set a supported Node version of at least 22 in the Workers Builds settings if needed.
3. Verify the first Worker deployment, then add `buildsystembench.com` as a Worker Custom Domain under Settings → Domains & Routes. Leave domain attachment out of automatic builds so updates cannot claim an unreviewed hostname.

Pushes to `main` then run checks and deploy through Workers Builds. Publishing a benchmark run means reviewing the source data and committing the new summary and sample bundle together. The Worker does not run the benchmarks itself.
