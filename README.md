# The Box VR

An unofficial WebXR visualizer for the guided meditation *The Box*. It follows the narration through 17 timed scenes: the walls of a box dissolve, awareness widens into endless space, a distant light of the future self draws close, and a new box forms at the end.

**No audio is included.** Load your own copy of the recording in the app. It is kept in the headset's browser storage, so you only pick it once.

## Install on Meta Quest

1. Download the latest `TheBoxVR-x.y.z.apk` from [Releases](../../releases).
2. Sideload it with Meta Quest Developer Hub, SideQuest, or `adb install -r TheBoxVR-x.y.z.apk` (developer mode must be on).
3. **Add your audio once:** in the Quest **Browser** app, open https://kikerkov.github.io/the-box-vr/, tap **Load MP3** (and **Load captions**), and pick the files. They're kept on the headset.
4. Open **The Box VR** from *Unknown sources* in your library. It launches straight into VR and starts the meditation.

If the app says there's no audio yet, do step 3 again in the Browser. You can also press **Enter VR** right there in the Browser instead of using the app.

### In VR

| Control | Action |
|---|---|
| **A** or **X** | Captions on / off |
| **B** or **Y** | Pause / play |
| Thumbstick left / right | Skip back / forward 30 s |
| Pinch (hand tracking) | Captions on / off |

On screen, the **C** key also toggles captions.

### Captions

Tap **Load captions** and choose a `transcript.json`, a list of `{"start": seconds, "end": seconds, "text": "..."}`. Captions appear as outlined, see-through text at the bottom of the screen, and inside VR as a panel that floats low in your view and eases after your gaze. **Captions on/off** toggles them. Like the audio, the file is remembered on the device. No transcript is included in this repo.

The APK wraps the hosted web app (GitHub Pages), so it needs an internet connection.

You can also skip the APK and open the GitHub Pages URL directly in the Quest browser.

## How it is built

- `site/` is the whole app: one HTML file with Three.js and WebXR, plus a web app manifest and icons.
- On every push to `main`, GitHub Actions deploys `site/` to GitHub Pages.
- It then packages the Pages URL into a Quest APK with Meta's Bubblewrap fork (`@meta-quest/bubblewrap-cli`, immersive app mode, so it launches straight into VR) and attaches it to a GitHub Release.

Every push to `main` publishes a release named `v<VERSION>.<run number>` (for example `v1.0.7`), using the major.minor in the `VERSION` file. Pushing a `v*` tag yourself also works.

### Keeping the same signing key (optional)

Without secrets, each build is signed with a new one-off key, so installing a newer build means uninstalling the old one first. To keep one key:

```sh
keytool -genkeypair -keystore android.keystore -alias android -keyalg RSA -keysize 2048 -validity 10000
base64 -w0 android.keystore   # copy the output
```

Add two repository secrets: `ANDROID_KEYSTORE_BASE64` (that output) and `ANDROID_KEYSTORE_PASSWORD` (the password you chose for both the store and the key).

## Editing the scenes

The timeline is the `K` array near the top of the script in `site/index.html`. Each row is a moment in seconds with the scene's values (star spread, box opacity, distance of the future light, colours), and the app blends smoothly between rows.
