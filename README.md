# KeyPath Field Guide

[Tap and hold](https://malpern.github.io/keypath-field-guide/) · [Mapper](https://malpern.github.io/keypath-field-guide/mapper/) · [User research](https://malpern.github.io/keypath-field-guide/research/)

To read offline, download the repository and serve it locally with `python3 -m http.server 8000`. Open http://localhost:8000/. All functionality is local. Outbound reference links require a connection.

## Give F a second job

Start with KeyPath 1.5.1 on Mac. The opening screenshot is the release’s [inspector snapshot](https://github.com/malpern-labs/KeyPath/blob/v1.5.1/Tests/KeyPathSnapshotTests/__Snapshots__/ScenarioSnapshotTests/testOverlay_WithInspectorOpen.overlay-with-inspector-open.png). The second image shows the [Home Row Mods pack](https://github.com/malpern-labs/KeyPath/blob/v1.5.1/images/help/pack-detail-home-row-mods.png). The third is a first-run window capture in a disposable macOS guest on the Mini. The F sequence uses labeled diagrams based on the Mapper source and guides. Standalone modifier capture and saved state after clearing Hold remain unverified.

Reproduce the matched task from a plain F on the base layer. Set left Control on hold, keep F on tap, inspect the edited board, then restore plain F through the editor. Do not flash a keyboard. Capture screen states at 1440 × 960.

- ZSA Oryx, default Voyager. Modify layout, F, held, search Ctrl, Left Ctrl, dismiss. Reopen and clear the held action.
- UHK Agent, QWERTY for PC. F, Secondary role, LCtrl, Remap key. Reopen and change Secondary role to None, then remap.
- Wootility 5.4.3, demo 60HE. Advanced Keys, Mod Tap, F, Continue. Put F in Tap and left Control in Hold. Inspect Tester and Done. Remove the binding from Active Advanced Keys. The Caps Lock preset is a separate trial.
- Keymap Editor, ZMK demo. First document the existing Command hold. Replace the behavior with Key Press and set the key code to F for a matched baseline. Change to Mod/Tap, assign F to Tap and LCTRL to Hold, then Apply. To reverse, change to Key Press and inspect the remaining parameter before correcting it to F. Apply.

The comparison aligns selected decisions. The steps do not measure click counts. A repeated screen can carry two observations. The frame viewer includes intermediate states and separately labeled probes. The Tester capture used a browser-generated F press. No firmware or physical keyboard behavior was tested. The Bazecor and MoErgo excerpts are separate observations.

## How much should Mapper show?

[Read the Mapper study](https://malpern.github.io/keypath-field-guide/mapper/) before [trying the redesign](https://malpern.github.io/keypath-field-guide/mapper/#lab). The interactive overlay uses the actual keyboard and toolbar from frames/k0.webp, the [Caps Lock snapshot](https://github.com/malpern-labs/KeyPath/blob/v1.5.1/Tests/KeyPathSnapshotTests/__Snapshots__/ScenarioSnapshotTests/testMapperInputKeycap_CapsLockWide.mapper-input-capslock.png) and a simulated inspector. The sketches share an in-memory draft across layouts, including Safari overrides. Switching examples resets the draft. The browser neither calls KeyPath nor emulates Kanata. The published release snapshot, linked source, four matched tasks and other interface references are labeled separately. The 20 entries in mapper/evidence.js include screenshot credits and references to the matched frames.

[Try the menu examples](https://malpern.github.io/keypath-field-guide/mapper/#menus). The links with `?menu=keys`, `?menu=behavior`, `?menu=hold` and `?menu=apps` load a fresh draft with that menu open. The initial choices are suggestions to test. Discussion counts do not establish their popularity.

## What brings people to a keyboard remapper?

[Explore the discussions](https://malpern.github.io/keypath-field-guide/research/) and [try the proposed swap](https://malpern.github.io/keypath-field-guide/mapper/#swap). The 26 selected questions from broad Mac searches and the 20 targeted examples serve different purposes. Only the former contribute to the interactive counts. This is qualitative evidence about user goals. It cannot estimate how frequently KeyPath users perform each task.

The searchable entries live in research/discussions.js. Keep the row numbers stable for links from other studies. The CSV download mirrors the same records and includes the search phrases. All examples run in the page without touching the keyboard configuration.

## Files

- captures.js contains the observations and the camera coordinates on an 840 × 560 reference grid.
- frames contains lossless WebP copies of the Mini's original editor captures. The screenshots belong to their respective creators. Source links are in the site's research notes.
- study.js contains the comparison player, frame viewer and simulation. The simulation is independent of the remapping engine.
- study.css and index.html contain the responsive layout and interactive keycap drawing. Font licenses are in fonts.

Keep browser profiles, network archives, editor installations, and test outputs outside the site. GitHub Pages serves this directory at /keypath-field-guide/ from the main branch.
