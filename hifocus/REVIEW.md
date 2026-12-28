# Draft 2 review

**What it is:** the full 29-second reel, animated, with a guide voiceover and sound effects. The two Higgsfield clips are still blank and there is no music yet.

**Choices made while animating**
- The viewfinder carries most of the scene changes: it grows past the frame, then closes in on the next subject.
- Scene 5: the text panel lifts so the gate fills the frame, then drops back with "Fewer false alarms."
- Scene 6: a stone strikes the hood, so the hit has a visible cause. The camera itself never moves.
- Scene 7: the viewfinder frames the front, lens, body and mount, one for each spec line. This is a general pointer, not a part diagram; the client should be happy with it.
- The logo is the original file and only ever fades.

**Checked:** HyperFrames check has no errors. Three safe-area warnings are kept on purpose: they measure the empty font box above the large numbers, and the lettering itself starts 65 px or more below the limit. Motion was reviewed frame by frame. Sound was measured, not heard: -17.8 LUFS overall, peak -2.1 dB. All 13 voice lines fit without overlapping, and each stays inside its scene, except "Hit it.", which starts just before its scene so the impact answers it.

**Still to come**
- Clip 1 and clip 2. Replace `#clip-1` and `#clip-2` in `index.html`, remove the "Higgsfield clip" labels, put the last frame of clip 1 in the lens (`#pr-yard`), and match the viewfinders to the people and van.
- The final voiceover, in Indian English. The guide voice is for timing only: a rough speech recogniser caught about half its words, against about 70% for a standard British voice.
- Music, entering at scene 3.
- Sounds in the script with no file yet: low hum, lens motor, rain.
- A larger white logo file.
