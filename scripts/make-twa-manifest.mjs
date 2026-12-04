// Writes android/twa-manifest.json for Meta's Bubblewrap.
// Usage: node scripts/make-twa-manifest.mjs <site-url> <version-name> <version-code>
// e.g.   node scripts/make-twa-manifest.mjs https://user.github.io/the-box-vr/ 1.0.0 3
import { mkdirSync, writeFileSync } from 'node:fs';

const [siteUrl, versionName = '1.0.0', versionCode = '1'] = process.argv.slice(2);
if (!siteUrl) { console.error('site url required'); process.exit(1); }
const base = new URL(siteUrl.endsWith('/') ? siteUrl : siteUrl + '/');
const owner = base.hostname.split('.')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
const packageId = process.env.PACKAGE_ID || `io.github.${owner || 'local'}.theboxvr`;

const twa = {
  packageId,
  host: base.host,
  name: 'The Box VR',
  launcherName: 'The Box VR',
  display: 'standalone',
  themeColor: '#05050C',
  themeColorDark: '#05050C',
  navigationColor: '#05050C',
  navigationColorDark: '#05050C',
  navigationDividerColor: '#05050C',
  navigationDividerColorDark: '#05050C',
  backgroundColor: '#05050C',
  enableNotifications: false,
  startUrl: base.pathname,
  iconUrl: new URL('icon-512.png', base).href,
  maskableIconUrl: new URL('icon-maskable-512.png', base).href,
  splashScreenFadeOutDuration: 300,
  signingKey: { path: './android.keystore', alias: 'android' },
  appVersion: versionName,
  appVersionCode: Number(versionCode),
  shortcuts: [],
  generatorApp: 'bubblewrap-cli',
  webManifestUrl: new URL('manifest.webmanifest', base).href,
  fallbackType: 'customtabs',
  features: {},
  alphaDependencies: { enabled: false },
  enableSiteSettingsShortcut: false,
  isChromeOSOnly: false,
  isMetaQuest: true,
  // immersive: the app launches straight into VR (a 2D-packaged app cannot open VR on Quest).
  horizonOSAppMode: 'immersive',
  fullScopeUrl: base.href,
  minSdkVersion: 23,
  orientation: 'landscape',
  fingerprints: [],
  additionalTrustedOrigins: [],
  retainedBundles: [],
  displayOverride: []
};

mkdirSync('android', { recursive: true });
writeFileSync('android/twa-manifest.json', JSON.stringify(twa, null, 2));
console.log(`twa-manifest.json written for ${base.href} (${packageId} ${versionName}/${versionCode})`);
