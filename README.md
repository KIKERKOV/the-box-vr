# The Box VR

An unofficial WebXR visualizer for the guided meditation *The Box*. It follows the narration through 17 timed scenes: the walls of a box dissolve, awareness widens into endless space, a distant light of the future self draws close, and a new box forms at the end.

**No audio is included.** Load your own copy of the recording in the app. It is kept in the headset's browser storage, so you only pick it once.

## Install on Meta Quest

1. Download the latest APK. This link always gives the newest build: https://github.com/KIKERKOV/the-box-vr/releases/latest/download/TheBoxVR.apk
2. Sideload it with Meta Quest Developer Hub, SideQuest, or `adb install -r TheBoxVR.apk` (developer mode must be on).
3. **Add your audio once:** in the Quest **Browser** app, open https://kikerkov.github.io/the-box-vr/, tap **Load MP3** (and **Load captions**), and pick the files. They're kept on the headset.
4. Open **The Box VR** from *Unknown sources* in your library. It launches straight into VR and starts the meditation.

If the app says there's no audio yet, do step 3 again in the Browser. You can also press **Enter VR** right there in the Browser instead of using the app.

### In VR

**Press A or X to open the menu.** Point with either controller and pull the trigger to press a button (with hand tracking: point and pinch, and a pinch opens the menu). From the menu you can switch between the full meditation and practice, play / pause, skip, jump anywhere on the timeline, restart, turn captions and tips on or off, choose the practice step and length, and **Load audio & captions**: that leaves VR and shows the page's file buttons, then **Enter VR** brings you back. The menu opens by itself the first time and whenever there is no audio to play.

Shortcuts while the menu is closed:

| Control | Action |
|---|---|
| **A** or **X** | Open / close the menu |
| **B** or **Y** | Pause / play |
| Thumbstick click (either hand) | Practice tips on / off |
| Hold a grip (about 1 s) | Switch between full meditation and practice |
| Thumbstick up / down (practice) | Previous / next step |
| Thumbstick left / right | Skip back / forward 30 s |
| Pinch (hand tracking) | Open the menu / press a button |

On screen: **C** toggles captions, **T** toggles practice tips, **Space** plays / pauses, **F** is full screen.

### The ocean, the lights and scene elements

- From about 15:50 the space turns fully black and you sit in the middle of a dark sea at night. Your heart, at your chest, sends a slow pulse outward every 4.2 s; only a faint glow traces the pulse fronts and the very tops of the waves. At first the sea's swell rolls in from the horizon on its own; by 18:20 it has fallen into step, and the whole sea moves with your pulses. Move a hand quickly to stir it, or point at the water and pull the trigger to send a ripple (on screen: click the water). It fades as the two lights appear.
- In the opening minutes the stars breathe with you: closer on the in-breath, further on the out-breath. Choose what they follow under **Scene elements** (VR menu or on screen): **Guided** (5 s in, 7 s out, to follow), **Belly** (rest a controller on your belly; it rises and falls with your real breathing), **Microphone** (experimental: hears breath sounds, ignores moments when the narrator speaks, and assumes in and out alternate) or **Off**.
- From 20:50 the near light moves to your chest, and the future light travels all the way in and ends at your heart.
- **Scene elements** (VR menu, or under the controls on screen) switches parts of the space on or off: the box, the old box, stars, ocean waves, heart light, future light, threads and the gold glow. **Only the two lights** keeps just the lights, threads and stars. Remembered on the device.

### Practice (tutorial) mode

Switch between **Full meditation** and **Practice (tutorial)** on screen, or in VR by **holding a grip for about a second**. The choice is remembered.

Practice trains one step of the method at a time on a 4-week path: Induction (week 1); Recognising, Admitting and declaring, Surrendering (week 2); Observing and reminding, Redirecting (week 3); Creating and rehearsing (week 4). A session (10, 20 or 30 min) opens with a short induction, then spends most of its time on the chosen step with slow, widely spaced prompts, then closes with a chime. It uses a soft generated tone instead of the recording, so it needs no audio file. You can add the emotion you're letting go of and the new self you're rehearsing; they appear inside the prompts. Finished sessions are counted per step on the device, and the app suggests the next step and shows your streak.

In practice mode in VR: **thumbstick up / down** changes the step, **thumbstick left / right** skips 30 s, **B / Y** pauses, **A / X** or **thumbstick click** hides or shows the prompts.

### Practice tips

Each of the 17 scenes has a short tip naming the meditation skill it trains (sensing the body, open focus, surrender, rehearsing the new self and so on) and how to practise it. A tip shows for the first 40 seconds of its scene, in the same outlined style as the captions. The on/off setting is remembered.

### Captions

Tap **Load captions** and choose a `transcript.json`, a list of `{"start": seconds, "end": seconds, "text": "..."}`. Captions appear as outlined, see-through text at the bottom of the screen, and inside VR as a panel that floats low in your view and eases after your gaze. **Captions on/off** toggles them. Like the audio, the file is remembered on the device. No transcript is included in this repo.

The APK wraps the hosted web app (GitHub Pages). After the first launch with internet, the app, its 3D library, fonts, your audio and captions are all kept on the headset, so it also runs offline. When online it picks up updates automatically.

You can also skip the APK and open the GitHub Pages URL directly in the Quest browser.

## Updates

- **Visuals, captions and controls** live on the website, so every push to `main` reaches installed apps the next time they launch. Nothing to reinstall.
- **A new APK** is built only when the app wrapper changes (name, icon, packaging: `scripts/`, the workflow, `VERSION`, the web manifest or icons). Install it from the same link over the old one: the app keeps the same signing key once the secrets below are set.
- **Updates that install themselves** need the Meta Horizon Store: sideloaded apps never update on their own. Create the app in the Meta Developer Dashboard, then add the secrets `META_APP_ID` and `META_APP_SECRET` (and optionally `META_CHANNEL`, default `ALPHA`). Each new APK is then uploaded to that release channel, and headsets that installed it from the channel update automatically.

## How it is built

- `site/` is the whole app: one HTML file with Three.js and WebXR, plus a web app manifest and icons.
- On every push to `main`, GitHub Actions deploys `site/` to GitHub Pages.
- It then packages the Pages URL into a Quest APK with Meta's Bubblewrap fork (`@meta-quest/bubblewrap-cli`, immersive app mode, so it launches straight into VR) and attaches it to a GitHub Release.

When the APK is rebuilt, the release is named `v<VERSION>.<run number>` (for example `v1.0.7`), using the major.minor in the `VERSION` file. Pushing a `v*` tag yourself also works.

### Keeping the same signing key (optional)

Without secrets, each build is signed with a new one-off key, so installing a newer build means uninstalling the old one first. To keep one key:

```sh
keytool -genkeypair -keystore android.keystore -alias android -keyalg RSA -keysize 2048 -validity 10000
base64 -w0 android.keystore   # copy the output
```

Add two repository secrets: `ANDROID_KEYSTORE_BASE64` (that output) and `ANDROID_KEYSTORE_PASSWORD` (the password you chose for both the store and the key).

## Editing the scenes

The timeline is the `K` array near the top of the script in `site/index.html`. Each row is a moment in seconds with the scene's values (star spread, box opacity, distance of the future light, colours), and the app blends smoothly between rows.
