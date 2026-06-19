# Shipping ScratchJack to TestFlight (iOS)

How to build the iOS app locally with Xcode and get it onto TestFlight — no
expo.dev / EAS required. (An EAS cloud-build alternative is noted at the end.)

The app uses Expo's managed workflow + Continuous Native Generation (CNG): the
native `ios/` and `android/` folders are **generated** (and git-ignored), not
committed. You regenerate them with `expo prebuild`.

- **Bundle identifier:** `com.ralphbyralph.scratchjack` (set in `app.json`)
- **Xcode workspace:** `ios/ScratchJack.xcworkspace`

---

## Prerequisites (one-time)

| Tool | Why | Notes |
|------|-----|-------|
| Apple Developer Program | TestFlight + signing | $99/yr membership |
| Xcode | Archive & upload the build | From the Mac App Store |
| Node 20 | Expo CLI / Metro / prebuild | `nvm use 20` (default node 18 is too old) |
| CocoaPods | Installs the native iOS pods | **Install via Homebrew — see below** |

### Why CocoaPods must come from Homebrew
macOS system Ruby is **2.6**, but current CocoaPods needs Ruby ≥ 3.0 (its `ffi`
dependency won't build on 2.6). Homebrew installs its own modern Ruby, so
CocoaPods works cleanly:

```bash
# Install Homebrew if you don't have it (prompts for your Mac LOGIN password — not Apple ID):
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Put brew on your PATH (Apple Silicon). Add to ~/.zprofile so it persists:
echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
source ~/.zprofile

# Install CocoaPods:
brew install cocoapods
```

---

## Build & upload

```bash
cd ~/Documents/CLAUDE/scratchjack-v1
nvm use 20                          # ensure Node 20
npm install                         # if node_modules is missing

# 1. Generate the native iOS project from app.json (skip if ios/ already exists)
npx expo prebuild -p ios --no-install

# 2. Install the CocoaPods dependencies — creates ScratchJack.xcworkspace
cd ios && pod install && cd ..

# 3. Open the WORKSPACE (not the .xcodeproj) in Xcode
open ios/ScratchJack.xcworkspace
```

Then, in Xcode:

4. **Sign:** select the **ScratchJack** project → **ScratchJack** target →
   **Signing & Capabilities** → check **Automatically manage signing** → pick
   your **Team**. (Add your Apple ID under **Xcode ▸ Settings ▸ Accounts** if it
   isn't listed.)
5. **Archive:** set the run destination to **Any iOS Device (arm64)** →
   **Product ▸ Archive**.
6. **Upload:** in the Organizer window → **Distribute App ▸ App Store Connect ▸
   Upload**.

---

## TestFlight

In [App Store Connect](https://appstoreconnect.apple.com) → **Apps**:

1. If the app doesn't exist yet: **＋ ▸ New App**, choose iOS, set the bundle id
   to `com.ralphbyralph.scratchjack`, give it a name + SKU.
2. Open the app → **TestFlight** tab. The uploaded build appears after a few
   minutes of "Processing".
3. Add testers:
   - **Internal** (up to 100, available immediately, no review): people you add
     under **Users and Access** on your team.
   - **External** (up to 10,000, invite by email or a public link): for friends
     / coworkers outside your team. Requires a one-time **Beta App Review** of
     the build (usually quick).

Testers install the **TestFlight** app from the App Store and accept the invite.

---

## Shipping an update

Native or JS change → bump the version and re-archive:

1. Edit `app.json` → `expo.version` (marketing version, e.g. `1.0.1`) and/or
   bump the iOS build number.
2. `npx expo prebuild -p ios --no-install` → `cd ios && pod install`
3. Re-archive & upload in Xcode (steps 5–6 above). The new build shows up in
   TestFlight automatically.

> JS-only over-the-air updates (without re-archiving) are possible with
> `expo-updates` + EAS Update, but that path runs through expo.dev.

---

## Notes & troubleshooting

- **Open the `.xcworkspace`, never the `.xcodeproj`** — the pods are only wired
  into the workspace.
- **`brew: command not found`** → Homebrew isn't on your PATH. Run
  `source ~/.zprofile` (or open a new terminal tab).
- **Bundle id already taken** → change `ios.bundleIdentifier` in `app.json`,
  re-run `expo prebuild -p ios --no-install`, then `pod install` again.
- **`ios/` got weird / want a clean slate** → delete `ios/` and re-run
  `npx expo prebuild -p ios --no-install` && `pod install`. It's regenerated
  from `app.json`, so nothing is lost.
- **Regenerating after dependency changes** → re-run `pod install` whenever you
  add/upgrade a native package.

---

## Alternative: EAS (cloud build)

If the local Xcode/CocoaPods route is painful, EAS builds and signs in the cloud
(free tier is fine for testing). This does use an expo.dev account:

```bash
npm i -g eas-cli && eas login
eas build -p ios --profile production   # cloud build, handles pods + signing
eas submit -p ios --latest              # uploads straight to TestFlight
```
