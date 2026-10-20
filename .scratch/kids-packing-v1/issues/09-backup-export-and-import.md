# 09: Backup export and import

**What to build:** A parent can export everything (Kids, Catalog, Templates, Trips) to a single JSON file with a version field, and import it on this or another device. Importing warns that it replaces the current data, validates the file first, and refuses a file that is not JSON, has an unsupported version or is missing required parts, leaving the stored data untouched. Backup is reachable from the Launcher.

**Blocked by:** 01

**Status:** ready-for-agent

- [ ] Export downloads a versioned JSON file containing all data
- [ ] Import shows a replace warning, then loads the file
- [ ] Round-trip check: export, wipe, import, and the whole state is equal
- [ ] Refusals (not JSON, wrong version, missing fields) show a clear message and change nothing
- [ ] Works with the state shape as it stands when this is picked up; if later tickets change the shape, the version handling covers them
- [ ] Every behaviour above can be done from the app's screens, not only in the domain module
