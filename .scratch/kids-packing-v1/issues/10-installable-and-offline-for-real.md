# 10: Installable and offline for real

**What to build:** The real app installs on an Android phone and opens offline. The service worker precaches the real app files, with a cache version that changes when the app is updated. Stored data belongs to the hosting origin, so the real HTTPS origin must be chosen before any real data is entered.

**Blocked by:** 01, and a decision from the developer on the hosting origin (a static HTTPS host).

**Status:** ready-for-human (needs the hosting decision; the service worker and install checks can then go to an agent)

- [ ] Hosting origin chosen and recorded
- [ ] Service worker precaches the real app files and the app opens in airplane mode
- [ ] Installs from Chrome on Android and runs standalone
- [ ] Data survives closing the app and restarting the phone
- [ ] An app update replaces the cached files without losing data
- [ ] Manual checks on a real phone are written down as a short checklist
