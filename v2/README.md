# KeyPath Field Guide · Volume 2

[Read Volume 2](https://malpern.github.io/keypath-field-guide/v2/) · [Volume 1](https://malpern.github.io/keypath-field-guide/)

To read offline, download the repository including plates.js and images at the root. Open index.html directly. All functionality is local. Outbound reference links require a connection.

## Study 01 · Give F a second job

Start with KeyPath 1.5.1 on Mac. The opening screenshot is the release’s [inspector snapshot](https://github.com/malpern-labs/KeyPath/blob/v1.5.1/Tests/KeyPathSnapshotTests/__Snapshots__/ScenarioSnapshotTests/testOverlay_WithInspectorOpen.overlay-with-inspector-open.png). The second image shows the [Home Row Mods pack](https://github.com/malpern-labs/KeyPath/blob/v1.5.1/images/help/pack-detail-home-row-mods.png). The third is a first-run window capture in a disposable macOS guest on the Mini. The F sequence uses labeled diagrams based on the Mapper source and guides. Standalone modifier capture and saved state after clearing Hold remain unverified.

Reproduce the matched task from a plain F on the base layer. Set left Control on hold, keep F on tap, inspect the edited board, then restore plain F through the editor. Do not flash a keyboard. Capture screen states at 1440 × 960.

- ZSA Oryx, default Voyager. Modify layout, F, held, search Ctrl, Left Ctrl, dismiss. Reopen and clear the held action.
- UHK Agent, QWERTY for PC. F, Secondary role, LCtrl, Remap key. Reopen and change Secondary role to None, then remap.
- Wootility 5.4.3, demo 60HE. Advanced Keys, Mod Tap, F, Continue. Put F in Tap and left Control in Hold. Inspect Tester and Done. Remove the binding from Active Advanced Keys. The Caps Lock preset is a separate trial.
- Keymap Editor, ZMK demo. First document the existing Command hold. Replace the behavior with Key Press and set the key code to F for a matched baseline. Change to Mod/Tap, assign F to Tap and LCTRL to Hold, then Apply. To reverse, change to Key Press and inspect the remaining parameter before correcting it to F. Apply.

The comparison aligns selected decisions. The steps do not measure click counts. A repeated screen can carry two observations. The frame viewer includes intermediate states and separately labeled probes. The Tester capture used a browser-generated F press. No firmware or physical keyboard behavior was tested. The Bazecor and MoErgo excerpts are separate observations.

## Study 02 · How much should Mapper show?

[Compare the three layouts](https://malpern.github.io/keypath-field-guide/v2/mapper/). The sketches share a local draft across layouts. They simplify the picker, use a fixed scope and offer example gestures and outputs. They do not call KeyPath or emulate Kanata. The published release snapshot, linked source, four matched tasks and other interface references are labeled separately. The 20 entries in mapper/evidence.js reuse the original image sources in plates.js and the matched frames from Study 01.

## Files

- captures.js contains the observations and the camera coordinates on an 840 × 560 reference grid.
- frames contains lossless WebP copies of the Mini's original editor captures. The screenshots belong to their respective creators. Source links are in the site's research notes.
- study.js contains the comparison player, frame viewer and simulation. The simulation is independent of the remapping engine.
- study.css and index.html contain the responsive layout and interactive keycap drawing. Font licenses are in fonts.

Keep browser profiles, network archives, editor installations, and test outputs outside the site. GitHub Pages serves this directory at /keypath-field-guide/v2/ from the main branch.
