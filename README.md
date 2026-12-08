# Build System Bench

A Cloudflare Worker and static assets for `buildsystembench.com`. No database, credentials or external service is needed to run it. The site labels the Linux VM results as a pilot and serves the runnable harness and raw samples.

```sh
npm ci
npm test
npm run build
npm run dev
```

## Continuous deployment

GitHub Actions deploys the `buildsystembench` Worker after checks pass on `main`. Pull requests run checks without deploying. Do not also connect Cloudflare Workers Builds to the repo.

1. Store a dedicated Cloudflare token at `op://buildsystembench-ci/cloudflare-worker-deploy/password`. Give the token Workers Scripts Edit on the Tuist account, without DNS access.
2. Create a 1Password service account with read-only access to `buildsystembench-ci` only. In GitHub → Settings → Environments → `production`, restrict deployment branches to `main`, set the `CLOUDFLARE_ACCOUNT_ID` variable to Tuist’s Cloudflare account ID, and add the service account token as the environment secret `OP_SERVICE_ACCOUNT_TOKEN`. Do not add it as a repository secret.
3. Run **Checks** on `main` from the Actions tab to deploy the current commit, or push to `main`. Verify the Worker URL, then add `buildsystembench.com` under the Worker’s Settings → Domains & Routes once that hostname has an active Cloudflare zone in the same account.

Publishing a benchmark run means reviewing the source data and committing the new summary and sample bundle together. The Worker does not run the benchmarks itself.
