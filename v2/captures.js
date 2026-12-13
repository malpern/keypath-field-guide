// Focus rectangles use the 840 × 560 inspection grid. Each original frame is 1440 × 960.
// Each row contains the frame ID, caption, focus rectangle and width of the editorial crop.
const books = {
 o:{name:'Oryx',model:'ZSA Voyager · QMK',url:'https://configure.zsa.io/voyager/layouts/default/latest/0',
 rows:[
 ['o0','Open the default Voyager layout for editing.',230,275,50,52,485],
 ['o1','Select F. “When tapped” already says F. The link for “held” sits in the sentence below.',229,115,232,59,345],
 ['o2','Choose “held”. The new row says “Changing…” while the tap above still says F.',226,90,231,42,335],
 ['o3','Search for Ctrl. Left Ctrl appears alongside compound shortcuts and Right Ctrl.',740,279,154,26,250],
 ['o4','Choose Left Ctrl. Advice about Chordal Hold appears directly below the two assignments.',231,83,238,122,362],
 ['o5','Dismiss the editor. Left Ctrl sits beneath F on the same keycap.',231,275,47,48,211],
 ['o7','Reopen F. Each action has its own Clear link. Use the one beside “When held”.',230,92,233,44,335],
 ['o8','Clear the hold. The tap line survives and “held” becomes a link again.',231,117,232,56,336],
 ['o9','Dismiss the editor. F is a single letter again.',231,275,46,49,211]],
 setup:['o1','o2','o3','o4','o5'],restore:['o7','o8','o9'],
 matrix:['“Held” link below Tap','Stays on tap','Clear the hold line'],insight:'The separate Clear links are precise, though easy to confuse. Name the action “Remove hold”.'},
 u:{name:'UHK Agent',model:'QWERTY for PC · Base',url:'https://ultimatehackingkeyboard.github.io/agent/',
 rows:[
 ['u0','Start on the Base layer. F is a plain letter.',367,192,40,41,425],
 ['u1','Select F. The field for a secondary role sits below a separate row of modifiers.',279,278,211,66,413],
 ['u2','Open Secondary role. The choices include layer switches and modifiers. F stays in Scancode.',287,208,89,206,475],
 ['u3','Choose LCtrl as the secondary role. The modifier buttons above stay untouched.',269,277,192,66,364],
 ['u4','After Remap key, a small second legend appears at the bottom of F.',366,191,38,40,185],
 ['u5','Reopen F. Scancode still shows F and Secondary role shows LCtrl.',282,278,216,63,365],
 ['u6','Open the same menu. None is the first item, above the other roles.',286,116,83,21,251],
 ['u7','Choose None. The menu now shows the empty role. Remap key commits the change.',286,300,83,21,349],
 ['u8','After Remap key, the bottom legend is gone. The original scancode is intact.',366,191,38,40,185]],
 setup:['u1','u2','u3','u3','u4'],restore:['u5','u7','u8'],
 matrix:['Secondary role on F','Stays in Scancode','Choose None, then remap'],insight:'The compact menu works for someone who knows what a secondary role means. “Hold” would explain the gesture sooner.'},
 w:{name:'Wootility',model:'60HE demo · v5.4.3',url:'https://wootility.io/',
 rows:[
 ['w2','Start in Advanced Keys. The first choice is a type of behavior.',362,331,252,106,415],
 ['w5','Choose Mod Tap. Assign a key or start from a preset. The editor asks for the action type first.',375,362,283,86,416],
 ['w6','Select F on the board. It fills Key 1 and unlocks Continue.',375,451,56,64,255],
 ['w7','Select F and continue. The original F fills Hold. Tap starts empty.',359,410,89,57,246],
 ['w8','Put F back under Tap. For a moment both actions are F.',359,410,89,57,246],
 ['w10','Choose left Control for Hold. Now the two boxes match the intended behavior.',359,410,89,57,246],
 ['w11','Switch to Tester to see separate columns for pressed and released keys.',658,430,307,137,377],
 ['w13','After a simulated F press, F appears under Released Keys. This only verifies the tester display.',657,432,309,131,388],
 ['w15','Done leaves an MT symbol on the key. The active list carries the two actual outputs.',635,397,142,40,301],
 ['w16','Use the trash icon. A confirmation asks about removing the Mod Tap binding as a whole.',420,280,266,93,356],
 ['w17','Confirm Remove. The active count is zero. The board shows plain F again.',499,161,34,34,219],
 ['wp1','Separate trial. The Caps Lock preset opens with Fn 2 on Hold and Caps on Tap.',359,410,89,57,246]],
 setup:['w5','w7','w8','w10','w15'],restore:['w15','w16','w17'],
 matrix:['Advanced Keys first','Moves to Hold','Remove the binding'],insight:'A preset can spare a beginner the empty slot. The custom path should offer the same protection.'},
 f:{name:'Keymap Editor',model:'Nick Coutsos · ZMK demo',url:'https://nickcoutsos.github.io/keymap-editor/',
 rows:[
 ['f0','Prepared starting point. F is a Key Press, while its neighbors still have home-row behaviors.',310,154,43,43,250],
 ['f1','Select plain F. The Key Press behavior has one Key Code parameter.',375,295,155,78,330],
 ['f2','Search for mt in the behavior picker. The result is Mod/Tap.',560,233,152,61,278],
 ['f3','Choose Mod/Tap. F moves to Hold. Tap is missing, and Apply is disabled.',378,321,141,80,288],
 ['f4','Open the empty Tap and look up F.',561,254,178,56,300],
 ['f5','Assign F to Tap. Both parameters now contain the same letter.',280,319,144,81,288],
 ['f6','Look up lctrl in the Hold field.',561,279,152,60,293],
 ['f7','Choose Left Control. The miniature key and both parameters update before Apply.',316,319,179,84,311],
 ['f8','Apply. The key shows &mt and the Control symbol next to F.',310,154,43,43,195],
 ['f9','Reopen the key. Hold is the first parameter, Tap the second.',400,319,184,85,308],
 ['f10','Switch from Mod/Tap to the Key Press behavior via kp.',560,209,154,61,280],
 ['f11','Key Press inherits Control from the first slot. Applying this draft would lose the letter.',388,298,182,75,302],
 ['f12','Search for F to correct the remaining Key Code.',560,252,178,58,285],
 ['f13','Choose F again. Check the preview, then Apply.',292,297,182,75,326],
 ['f14','The final key reads &kp F. The intermediate Control-only draft was never applied.',310,154,43,43,195],
 ['z1','Original demo. The existing home-row behavior holds Command and taps F.',413,319,269,88,381],
 ['z4','Original demo. Editing only the hold parameter keeps F under Tap.',322,319,187,78,314],
 ['zg7','Cross-check. Converting a plain G to Mod/Tap also places the letter under Hold.',381,319,143,80,275]],
 setup:['f1','f3','f5','f7','f8'],restore:['f9','f11','f14'],
 matrix:['Change behavior type','Moves to Hold','Reassign F explicitly'],insight:'The parameters are clear once filled. Converting between behaviors preserves a slot, even when the meaning of that slot changes.'},
 b:{name:'Bazecor',model:'1.13.0 · Mac',url:'https://github.com/Dygmalab/Bazecor/releases/tag/v1.13.0',rows:[['b2','The virtual keyboard setup offers a new file or an existing backup.',417,279,503,174,670]]},
 m:{name:'MoErgo',model:'Glove80 · macOS layout',url:'https://my.glove80.com/',rows:[['m0','The saved macOS layout opens in read-only mode.',369,261,633,251,760],['m1','Selecting Lower reveals the navigation and number layers without copying the layout.',370,261,633,251,760]]}
}
const tasks={
 setup:{brief:'Start with a plain F. Step through the edit, then choose another editor from either menu to compare the same moment.',names:['Start','Add hold','Assign','Check','Result'],lessons:[
 'Where does a new behavior begin? Starting on the letter makes the existing assignment visible before the user chooses anything.',
 'The crucial default is which role gets the old value. Preserving the tap lets the person make just the change they came for.',
 'Every time a letter must be entered again, there is a new opportunity to change it by accident.',
 'The best preview answers two questions together. What will a tap do? What will a hold do?',
 'A keycap has room for a clue. Keep the actual action legible on selection, even if the board needs a shorter label.']},
 restore:{brief:'Remove Control and keep the letter. Watch which action each editor asks you to clear.',names:['Revisit','Remove','Result'],lessons:[
 'A person returning to the key needs to see both jobs and be able to target just one.',
 'Removing the extra behavior should leave the original tap intact. Show the remaining value before the user commits.',
 'All four boards end at plain F. The final images hide how much the person had to know to get there.']}
}
const extraText={
 'setup-u-3':'The draft keeps F in Scancode and LCtrl in Secondary role. Choose Remap key.',
 'restore-w-0':'The active row lists the binding. Use its trash icon to remove the extra behavior.',
 'restore-f-2':'I explicitly reassigned F before Apply. The letter is back because of that correction.'}

const lessonsForKeyPath={
 o:[
 'Oryx puts “held” in the sentence below F. In KeyPath the same choice lives inside Tap. Try a visible “Add hold” beside the current tap so a new user can find it without opening a menu.',
 'Both editors treat Hold as an addition. Oryx leaves “When tapped · F” on screen. In KeyPath, switching to Hold changes the output key you’re looking at. Keep a small Tap → F label in sight.',
 'Oryx names Left Ctrl and Right Ctrl. KeyPath’s Home Row Mods picker infers the side from F. Reuse that shortcut here and offer a side choice for exceptions.',
 'Oryx waits until F has a modifier before offering advice. KeyPath could offer “Try F + P” at this point, with timing options a step further away.',
 'Both use the keycap to carry the rule. KeyPath also explains the gestures on hover with Mapper closed. Keep that second way to read a crowded key.',
 'Oryx shows both assignments and puts Clear beside each one. KeyPath’s hover explanation is good for recall. Carry the same two lines into editing.',
 'Oryx wins on placement. KeyPath wins on wording. Put “Clear Hold Only” beside the hold it will remove, separate from broader resets.',
 'Both designs can describe the return to F. Repeat with Tap set to Escape. A plain F alone cannot tell you whether a previous custom tap survived.'
 ],
 w:[
 'KeyPath lets you start with F. Wootility asks for a category first. Someone who knows the key they want to change can get started in KeyPath before learning the term Mod Tap.',
 'In Wootility’s custom flow, Hold inherits F. KeyPath gives Hold its own output, so the letter does not need to be reconstructed. Keep that separation.',
 'Entering F twice creates an awkward middle state in Wootility. A persistent Tap → F in KeyPath would make the avoided work obvious.',
 'Wootility gives the pair equal visual weight, then offers a tester. Keep the first edit small in KeyPath and let someone rehearse the result alongside it.',
 'Wootility marks the key MT and lists the actual pair elsewhere. KeyPath’s two legends and hover description answer the question at the key itself.',
 'Wootility brings you back to a list of advanced bindings. KeyPath’s overlay gives you a shorter way to recognize the key from its place on the board.',
 'A trash icon raises the question of what disappears. “Clear Hold Only” answers it. Keep the precise wording and preview the tap that will remain.',
 'Removing the whole binding works here because the starting key was plain. Test KeyPath on a custom tap too. That is where clearing only the hold matters.'
 ],
 u:[
 'Agent labels the extra action “Secondary role”. KeyPath’s “Hold” describes the gesture in everyday language. Give it a visible place alongside Tap.',
 'Both protect the original job. Agent keeps the scancode visible during the choice. Show the current tap in KeyPath without borrowing the scancode terminology.',
 'Agent lists LCtrl as a secondary role alongside layer switches. A short list of named Mac modifiers would make the same choice legible without abbreviations.',
 'Agent makes the result explicit before Remap key. KeyPath could preview both jobs while editing without adding a separate confirmation for every simple change.',
 'Agent fits two legends on F. KeyPath’s hover card can expand those compact marks into words. Keep the full explanation available even when the legends are hidden.',
 'Agent shows both values on reopening. In KeyPath the selected behavior decides which output you see. Mirror the overlay’s paired explanation in Mapper.',
 'Agent puts None in the same list used to add the role. KeyPath names the effect more precisely. Keep that wording within reach of Hold.',
 'Agent asks for Remap key to commit. After a targeted clear in KeyPath, show the surviving tap and a way to undo so the result is just as clear.'
 ],
 f:[
 'Keymap Editor exposes the underlying ZMK behavior. KeyPath starts with a gesture. That lets you describe the change without learning the firmware model.',
 'The ZMK editor carries F into the first parameter, which now means Hold. KeyPath’s separate behavior choices keep the meaning of Tap stable. Protect this distinction.',
 'Keymap Editor makes the user put F back by hand. KeyPath should spend that attention on the only new decision, which modifier to add.',
 'Keymap Editor updates a miniature key before Apply. KeyPath already has the whole layout available. Preview the change on F as the person edits.',
 'The ZMK key carries a useful code for someone familiar with the firmware. Keep the Mac key legend and readable hover explanation in KeyPath.',
 'Changing behavior type in ZMK requires knowing which parameter is first. Selecting Hold in KeyPath targets the action by name.',
 'The ZMK draft keeps Control when converted back. KeyPath’s “Clear Hold Only” expresses the desired change directly. Show “Tap stays F” next to it.',
 'The same final F hides a correction in Keymap Editor. Measure how often people have to re-enter the original tap before judging the designs equivalent.'
 ]
}

books.k={
 name:'KeyPath',model:'1.5.1 · Diagram',url:'https://github.com/malpern-labs/KeyPath/tree/v1.5.1',
 rows:[
 ['k0','KeyPath 1.5.1 · Release test snapshot with A selected. Tap opens the behavior menu below the input key.',730,353,63,38,277],
 ['k1','Select F on Base. Open Tap under the input key. The output on the right is what a tap sends.',420,280,720,322,840],
 ['k2','Choose Hold. The output switches to the empty hold action. The tap has its own setting, now out of view.',420,280,720,322,840],
 ['k3','Select + to record the output. Control alone is unverified here. The Home Row Mods pack offers a named choice.',420,280,720,322,840],
 ['k4','The goal is f on tap and Control on hold. Mapper shows the selected action. The tap value is on a different menu choice.',420,280,720,322,840],
 ['k5','With detailed legends on, look for the purple hold symbol. Hover on the awake overlay to read both actions.',420,280,720,322,840],
 ['k6','Select F, choose Hold and open Clear mapping. Its scope depends on which behavior you selected.',420,280,720,322,840],
 ['k7','Choose “Clear Hold Only”. The editor clears the hold action separately from Tap.',420,280,720,322,840],
 ['k8','We expect the original tap to remain. Reopening the saved mapping still needs a live check.',420,280,720,322,840],
 ['k9','Home Row Mods · Pack detail in the release guide. F shows Command, the initial hold in this preset.',357,272,85,92,500],
 ['k10','KeyPath 1.5.1 · First run on the Mac mini guest. The screen offers Escape on tap, Caps Lock on hold and a practice menu after saving.',173,321,306,181,435]
 ],
 setup:['k1','k2','k3','k4','k5'],restore:['k6','k7','k8'],
 matrix:['Tap menu under F','Separate tap setting','Clear Hold Only'],
 insight:'The keycap and hover explanation help you remember both jobs. During editing, one output key shows only the selected job.'
}
