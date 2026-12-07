# Dependency audit exceptions

This is the register for the CI dependency audit gate ([#462](https://github.com/technotenshi/newcastle-lgbt/issues/462), part of [#436](https://github.com/technotenshi/newcastle-lgbt/issues/436)). The gate is `scripts/audit-gate.mjs`, run by `.github/workflows/dependency-audit.yml`.

## What the gate does

It runs `yarn npm audit --all --recursive --json` and checks every report:

| Report | Result |
| --- | --- |
| Critical or high, no register entry | The job fails. |
| Critical or high, with a register entry | The job passes and logs the finding as excepted. |
| Moderate, low or info, including deprecation notices | The job passes and logs a warning. Warnings are never hidden. |
| Any severity the script does not recognise | The job fails, so a new severity cannot slip through. |
| A register entry whose review date has passed | The job fails, whether or not its finding is still reported. |
| The audit itself cannot run (for example, the registry is down) | The job fails. |

It runs on every push to `main`, every Monday, and on pull requests that change `package.json`, `yarn.lock`, or the gate itself (this register, the script, its test and the workflow). It is not a required check on every pull request, because new advisories appear independently of what a pull request changes.

## Exception register

An exception is temporary. Each entry needs a rationale and a review date. Dates are `YYYY-MM-DD` and are compared against the current UTC date, so an entry is still valid on its review date and fails the next day.

The script reads the table below, so keep its header and the four columns exactly as they are. Do not put a pipe character inside a cell.

| Package | Advisory ID | Rationale | Review date |
| --- | --- | --- | --- |
| zod | GHSA-mrhx-c7xc-m3w5 | The advisory (zod below 4.6.6, fixed in 4.6.6) is about the array parse logic in zod 4 core. @nuxt/content 3.16.2 pins zod ^3.25.76 and uses it only to declare schemas and convert them to JSON Schema (`z.toJSONSchema` from `zod/v4`, and `zod-to-json-schema`). Its `dist/module.mjs` and `dist/chunks/zod4.mjs` never call `parse` or `safeParse` on data, and this site's `content.config.ts` declares no custom schema. The vulnerable parse path is not run. Checked 2026-10-24 and again 2026-11-23 on the installed 3.16.2: the only `parse` calls in those two files are `JSON.parse` and Content's own file parser, none are zod. Content 3.17.0, the latest release, still requests zod ^3.25.76, so no fixed path exists yet. Review earlier if Content moves to zod 4, and remove the row once Content resolves zod 4.6.6 or later. | 2026-12-23 |
| tar | GHSA-25mm-r35j-6hgm | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 8.0.0; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |
| tar | GHSA-343g-5v7x-x325 | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 8.0.0; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |
| tar | GHSA-3wwj-8j6r-q339 | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 8.0.0; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |
| tar | GHSA-4pf9-5fpx-xmr6 | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 8.0.0; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |
| tar | GHSA-5qxq-cgm8-6j7r | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 8.0.0; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |
| tar | GHSA-6wwr-g865-f46r | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 8.0.0; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |
| tar | GHSA-72fp-85cc-g945 | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 8.0.0; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |
| tar | GHSA-7c32-79xj-j3jp | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 8.0.2; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |
| tar | GHSA-9239-v992-p74f | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 8.0.0; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |
| tar | GHSA-98v3-7xjr-fg83 | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 8.0.0; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |
| tar | GHSA-9hmx-4f52-v64x | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 8.0.0; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |
| tar | GHSA-ffhw-4r4q-5cwv | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 8.0.0; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |
| tar | GHSA-gvrf-jx37-rjv5 | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 8.0.0; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |
| tar | GHSA-hqgx-p3r3-2cfg | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 8.0.0; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |
| tar | GHSA-jmj2-9c5q-vw73 | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 8.0.0; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |
| tar | GHSA-mhqm-9wj8-w7r4 | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 8.0.0; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |
| tar | GHSA-mpg7-vg3p-wc3m | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 8.0.0; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |
| tar | GHSA-ph3c-p786-j4rp | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 7.5.24; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |
| tar | GHSA-qv2w-fc3h-pm27 | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 8.0.0; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |
| tar | GHSA-rgjp-p5j7-w36x | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 8.0.0; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |
| tar | GHSA-wpwg-r92p-fjjh | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 8.0.0; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |
| tar | GHSA-xm6h-2993-3ch9 | Install-time only, not in the static site. tar 7.5.22 is reached only through node-gyp 12.2.0 (header download for native builds) and @mapbox/node-pre-gyp 2.0.3 (unused CLI paths). Fixed in tar 8.0.0; tar 8 breaks node-gyp 12.2.0 until node-gyp PR 3396 ships. See the tar notes below. | 2026-12-21 |

## tar 7.5.22 exception notes

Checked 2026-12-07 on `yarn.lock` as merged in deploy PR [#582](https://github.com/technotenshi/newcastle-lgbt/pull/582). The 22 `tar` rows above share one rationale and one review date. Every row is a high-severity report against tar 7.5.22, and all concern extracting a hostile or malformed archive.

- **Who requests tar.** `yarn why tar` lists two parents: `node-gyp` 12.2.0 and `@mapbox/node-pre-gyp` 2.0.3. Both reach tar through the `tar@npm:^7.4.0` and `tar@npm:^7.5.4` resolutions in `package.json`.
- **node-gyp.** Its only tar call is the Node header download in `lib/install.js`. It runs when a native addon (better-sqlite3, @parcel/watcher) builds and no cached headers exist. The archive comes from the nodejs.org release URL and is extracted into a temporary directory, then compared with `SHASUMS256.txt` before it is copied into the cache.
- **node-pre-gyp.** Its tar calls are in `install.js`, `package.js` and `testpackage.js`, which load only when a node-pre-gyp command runs. Its parent `@vercel/nft` loads only the versioning and napi helpers and runs no command.
- **Not shipped.** The deployed site is static files. No tar code runs in the browser, the server or the prerender step.
- **No fix path yet.** Raising tar to 8.0.0 (PR [#555](https://github.com/technotenshi/newcastle-lgbt/pull/555)) fails: node-gyp 12.2.0 passes tar's `extract` a stream and tar 8 rejects it with `TypeError: extract needs input or file`, so better-sqlite3 cannot build (reproduced in Docker and in #555's CI). The upstream change, [nodejs/node-gyp#3396](https://github.com/nodejs/node-gyp/pull/3396), was still open on 2026-12-07. A fixed tar is needed for each row: 8.0.2 for GHSA-7c32-79xj-j3jp, 7.5.24 or 8.x for GHSA-ph3c-p786-j4rp, and 8.0.0 or later for the rest.
- **Remaining exposure.** A hostile archive would have to come through nodejs.org (or a host set with node-gyp's `--dist-url` option) during a native build in development or CI. Treat that as the residual risk. Do not point `--dist-url` at an untrusted host. The checksum file comes from the same host as the archive, so it does not protect against a compromised host.
- **To remove the rows.** When node-gyp ships tar 8 support, remove the tar resolutions or raise them to a tar release at or above the highest fixed version listed above, regenerate `yarn.lock`, and rerun the gate. Review earlier if a node-gyp release lands before the review date.

## Adding, renewing or removing an entry

1. Confirm the finding. Check `yarn why <package>`, the advisory, and whether a fixed version exists or the parent can move. Prefer a fix over an exception.
2. Add a row with the package name, the advisory ID, the evidence-based rationale, and a review date. Use the GHSA ID or the numeric audit ID. For a deprecation notice, which has no advisory, use the word `deprecation`.
3. Record the decision in [`DECISIONS.md`](../DECISIONS.md).
4. To renew, re-check the finding against the current release, update the rationale, and move the date. A renewal with nothing re-checked defeats the point of the date.
5. Remove the row when the finding is fixed. The gate does not complain about a row with no matching finding, so clean these up by hand.

An entry matches on package name plus advisory ID, so a different advisory on the same package still fails the gate.

## Running it locally

From the repository root, in the Docker container (the same Yarn the project uses):

```sh
docker compose run --rm --no-deps app node scripts/audit-gate.mjs
```

The script's tests need no dependencies:

```sh
node --test scripts/audit-gate.test.mjs
```
