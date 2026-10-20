# 01: Kids end to end

**What to build:** The app moves from the install-and-offline shell to a real structure. A parent can add, rename, Archive and restore a Kid, and their data is still there after closing and reopening the app. This slice also sets up the pure domain module (state plus action to next state, with refusals carrying a reason), saving and loading of the whole state on the device, and the automated test setup that every later ticket uses. The prototype's reducer is the starting point; lift the logic, not the page code.

**Blocked by:** None (can start immediately).

**Status:** done

- [x] A parent can add a Kid by name, rename them, Archive them and restore them
- [x] An Archived Kid is hidden from pickers and restorable
- [x] Kids and the rest of the state survive closing the app and a reload
- [x] The domain module is tested only through "state + action to state" (refusals return the state unchanged with a reason)
- [x] First launch shows a clear empty state
- [x] The app still installs and opens offline on mobile as the shell did
