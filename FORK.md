# PaperWrite fork

PaperWrite is an unofficial fork of T3 Code that adds a LaTeX review workspace and installs alongside
the official app. It is not affiliated with, endorsed by, or maintained by T3 Tools, Inc. Releases
must say so; see [TRADEMARK.md](TRADEMARK.md).

## Rebasing

Keep the fork at three commits: app identity, Paper features, and fork maintenance docs. Fold later
work into them before rebasing, so each conflict is resolved once.
Keep Paper behavior in the `paper/` directories; upstream files should only register or call it.
Do not edit upstream services' return types to carry Paper metadata.

```sh
git fetch upstream main
git switch main
git branch backup/paper-before-rebase
git rebase upstream/main
# Resolve conflicts and run the focused checks below before pushing.
git push --force-with-lease origin main
```

Never merge the translation catalogs by hand. Take upstream's, then regenerate Paper's keys, which
stay in English:

```sh
git checkout upstream/main -- apps/{web,mobile}/src/i18n/translations
(cd apps/web && vp run i18n:generate) && (cd apps/mobile && vp run i18n:generate)
vp fmt apps/{web,mobile}/src/i18n/translations
```

Use a fresh backup branch name for each rebase. Preserve upstream deletions when resolving test
conflicts; retain Paper coverage in its own test files rather than reviving removed upstream tests.

## Integration boundaries

- `packages/contracts/src/paper.ts` holds the Paper schemas and `PaperRpcGroup`. The group is
  merged into `WsRpcGroup` instead of listed in it: one more method in upstream's single
  `RpcGroup.make` call exceeds what TypeScript can infer, and every RPC type collapses.
- `apps/server/src/paper/` owns building, SyncTeX, previews and proposals; `paper/rpc.ts` handles
  the group, and `ws.ts` only merges that layer and omits Paper methods from its own handlers.
- `apps/server/src/mcp/toolkits/paper/` registers the agent tools.
- `packages/client-runtime/src/state/paper.ts` and `apps/web/src/paper/` own the client. Upstream
  files only register the right panel surface and the `paper-proposal` timeline row.
- `packages/shared/src/forkIdentity.ts` defines the app identity. Desktop startup, protocol,
  authentication, update, and packaging code read it to keep Paper separate from T3 Code.

## Branding

Ship nothing under the T3 name or logo. Little of this touches upstream files, so it survives rebases:

- `forkIdentity.name` is the app's name. Its ids, the `~/.t3-paper` home and the signing certificate
  keep the app's first name, T3 Paper: changing them loses data, Keychain access and permissions.
- `apps/web/vite/forkBranding.ts` renames the product in the built web app, and `m` in
  `apps/desktop/src/i18n/messages.ts` does it for desktop messages. Source strings and catalogs stay
  upstream's. In other languages, web messages built with `msg()` that name the product show in
  English. Server messages and agent prompts still say T3 Code.
- `assets/prod/` holds PaperWrite's icons under upstream's file names, and `T3Wordmark` draws its
  mark. After a rebase, check that upstream did not bring its own back. The `dev` and `nightly`
  icons are upstream's; never release those channels.
- `.github/README.md` is the repository's front page, in place of upstream's `README.md`.

## Verification

Use the Node and pnpm versions declared in `package.json` and the `vp` in `node_modules/.bin`. An old
Corepack cannot start pnpm 12; `vp` keeps a working copy in
`~/.local/share/vite-plus/package_manager/pnpm/`.

```sh
vp test run apps/server/src/paper apps/web/src/paper
vp test run apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.test.ts -t read-only
env -u ELECTRON_RUN_AS_NODE vp test run scripts/build-desktop-artifact.test.ts
```

Run targeted lint and the typecheck task in each affected package. Identity changes also need the
relevant desktop tests.

## Local macOS builds

Keep the public production configuration from `.env.example` in `.env`. Put the existing local
Code Signing certificate name in the gitignored `.env.local`:

```sh
CSC_NAME="T3 Paper Local Development"
```

```sh
node scripts/build-desktop-artifact.ts --platform mac --target dmg --arch arm64 --output-dir release
```

The standard packager loads these settings and signs with the same certificate on every build.
Verify the packaged app with `codesign --verify --deep --strict` before installing. Keep the same
app identity and signing certificate so Keychain can recognize future builds.

Paper uses its own `~/.t3-paper` state and Chromium profile. It does not import the official app's
account, connections, chats, or Keychain entries. Its packaged renderer uses `t3code://app` for
production sign-in compatibility; public links and OS registration use `t3paper://`. Automatic
updates are disabled so an official release cannot replace the fork.
