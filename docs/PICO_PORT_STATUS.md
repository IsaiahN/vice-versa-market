# PICO port — feasibility & progress (2027-01-01)

## Completed this run
- Installed **PICO CLI 1.0.1** (`npm install -g @picoxr/pico-cli`).
- Ran `pico-cli setup --agent-tool claude-code --region us --yes`. Installed/configured:
  - PICO_HOME (`C:\Users\Admin\AppData\Local\PICO\sdk`), SDK knowledge 6.3, Unity CLI 1.4.0,
    uv/Python, graphify, `pico-auth-cli-us`, `pico-release-cli-us`.
  - Note: OpenCode CLI is not installed on this machine, so the available **Claude Code** CLI was used as the agent host. `opencode2` setup failed for that reason.
- Created a real PICO Spatial SDK project: **`C:\Users\Admin\Desktop\XR-VR Builds\Quest Labs\Vice Versa PICO`**
  - `pico-cli project create --sdk-type spatial --template planar --name viceversa --package com.isaiahnwu.viceversa` (SDK 6.3.4)
  - `pico-cli project configure --platform spatial --agent-tool claude-code --yes`
  - This installed the project's PICO Spatial agent plugin and the official `threejs-to-spatial` migration skill.
- Verified the build toolchain: with `JAVA_HOME` pointed at Unity's bundled OpenJDK,
  `gradlew assembleDebug` succeeded and produced an installable APK:
  `Vice Versa PICO\app\build\outputs\apk\debug\app-debug.apk` (**34 MB**).
  This is the **empty template app**, not the game — proof the pipeline works, not a shippable submission.

## Hard blockers remaining
1. **PICO account signed out** — `pico-cli auth status` reports `Signed out`. A sign-in (`pico-cli auth login`) needs the user to authorize in a browser.
2. **Emulator cannot run** — `pico-cli doctor` reports Windows virtualization not ready (Hyper-V disabled; CPU virtualization may be off in BIOS). Enabling it requires an elevated shell **and a reboot**, which I will not do unattended. So no emulator install/launch/screenshot evidence yet.
3. **The actual game is not ported.** The official `threejs-to-spatial` skill describes a gated, lossy migration with required inventory/mapping/contract/verification artifacts. The web build's core systems need native rebuilds:
   - Box3D WASM rigid bodies + custom solver → native physics or a native deterministic approximation
   - Canvas-generated card/sign textures → runtime materials / pre-existing source assets (procedural content must stay code-owned)
   - DOM/HUD overlay and meta panel → SpatialUI under PicoTheme
   - Ten procedurally built 3D shops → Kotlin/ECS entity scenes
4. DevPost **still requires** a public YouTube demo showing the app on PICO/emulator plus a final APK link; the draft project stays unsubmitted until then.

## Next concrete steps (in order)
1. User authorizes `pico-cli auth login` (browser).
2. User enables Hyper-V / virtualization and reboots; then `pico-cli emulator setup` and `emulator start`.
3. Run the `threejs-to-spatial` workflow on the web source: environment + source inventory, capability mapping/admission, fit measurements, frozen contract, then Kotlin implementation.
4. Build signed release APK, install in PICO emulator, capture demo footage, upload to YouTube.
5. Return to the DevPost draft (id 1374310), add APK link + video, and submit.

## Honest current claim
Toolchain proven and a template APK built. **No game port, no emulator run, no PICO demo video, no submission.** Nothing has been claimed as submitted.
