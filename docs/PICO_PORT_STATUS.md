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

## Environment update — 2027-01-02
- PICO CLI **signed in** after browser SSO authorization (`auth status`: Signed in, token valid to 2027-03-03).
- Hyper-V, HypervisorPlatform and VirtualMachinePlatform are enabled; `bcdedit hypervisorlaunchtype = Auto`.
- Emulator still blocked: `Win32_Processor.VirtualizationFirmwareEnabled = False` (Intel VT-x off in BIOS on the HP EliteDesk 800 G3 SFF). User must enable Intel Virtualization Technology / VT-d in BIOS Setup (F10 at boot) and reboot. Windows cannot set firmware virtualization.
- `pico-cli emulator start` attempted 2027-01-02: exits `PROCESS_EXITED`, `ADB status: not_detected`, log: `x86_64 emulation currently requires hardware acceleration! CPU acceleration status: Android Emulator hypervisor driver is not installed on this machine`.

## Hard blockers remaining
1. ~~PICO account signed out~~ — resolved 2027-01-02.
2. **Emulator cannot run** until firmware virtualization is enabled in BIOS + reboot. No emulator install/launch/screenshot evidence yet.
3. **Native port in progress (2027-01-02):** a playable PICO Spatial SDK implementation now exists in `..\Vice Versa PICO\app\src\main\java\com\isaiahnwu\viceversa\content\`:
   - `ViceVersaGame.kt` — original 100-card deck, rotating call cycle, play/slam/banker turns, pile scoring, tiers and four shop palettes.
   - `HomePage.kt` — SpatialUI controls plus a 3D table scene: 5 textured hand cards, centre pile, call banner, stocked shelves, shop wall colours and an original Cheese-Wheel Banker. Card/sign textures are drawn at runtime to `Bitmap`s and uploaded as `TextureResource`s, matching the paper/ticket look of the web HUD.
   - `gradlew assembleDebug` succeeds; the rebuilt **real-game debug APK** is at `app\build\outputs\apk\debug\app-debug.apk` (~34 MB). App label updated.
   - It has **not yet been run in the emulator** (see blocker 2), so the on-headset look and interaction are unverified. The web build remains the richer, fully-featured version.
   - The official `threejs-to-spatial` skill describes a gated, lossy migration with required inventory/mapping/contract/verification artifacts; the full web build's systems would still need rebuilds if we port every feature:
   - Box3D WASM rigid bodies + custom solver → native physics or a native deterministic approximation
   - Canvas-generated card/sign textures → runtime materials / pre-existing source assets (procedural content must stay code-owned)
   - DOM/HUD overlay and meta panel → SpatialUI under PicoTheme
   - Ten procedurally built 3D shops → Kotlin/ECS entity scenes
4. DevPost **still requires** a public YouTube demo showing the app on PICO/emulator plus a final APK link; the draft project stays unsubmitted until then.

## Next concrete steps (in order)
1. ~~User authorizes `pico-cli auth login` (browser).~~ DONE 2027-01-02.
2. User enables Intel VT-x/VT-d in BIOS and reboots; then `pico-cli emulator setup` and `emulator start`.
3. Run the `threejs-to-spatial` workflow on the web source: environment + source inventory, capability mapping/admission, fit measurements, frozen contract, then Kotlin implementation.
4. Build signed release APK, install in PICO emulator, capture demo footage, upload to YouTube.
5. Return to the DevPost draft (id 1374310), add APK link + video, and submit.

## Honest current claim (2027-01-02)
Toolchain proven and a **real playable native APK now builds** (core hand-race loop, original card art, 3D store scene, Banker). Still unverified on device/emulator because firmware virtualization is off. **No emulator run, no PICO demo video, no submission.** Nothing has been claimed as submitted.
