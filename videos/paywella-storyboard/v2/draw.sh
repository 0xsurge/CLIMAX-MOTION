#!/usr/bin/env bash
G=/home/user/CLIMAX-MOTION/.claude/skills/motion-reel/scripts/comfy_generate.py
S="professional film storyboard frame, pencil and grey marker sketch on white paper, loose confident cinematic lines, monochrome grey tones, expressive drawing"
N="text, watermark, letters, words, color, photorealistic, 3d render, blurry, deformed hands, extra fingers, deformed face, frame border"
W="Nigerian woman in her 40s wearing a patterned headwrap"
g(){ [ -s sketch/$1.png ] || python3 $G "$S, $2" --negative "$N" --seed $3 --w 768 --h 1344 --out sketch/$1.png; }
g s05 "cinematic close-up of a $W, her smile fading, eyes looking down, guilty and worried, lit by a single warm bulb at night, dark background" 21
g s01 "extreme close-up of two hands at dusk in an outdoor Lagos market, a woman's hand pressing a folded banknote into an older man's open palm, market stalls softly behind" 11
g s02 "extreme close-up insert of a ruled paper notebook, a ballpoint pen in a man's hand drawing a tick mark beside a handwritten amount, a long column of tick marks above it" 12
g s03 "medium shot of a $W closing her fabric stall at dusk in a busy Lagos market, tying her wrapper, tired but with a small proud smile, bolts of fabric around her" 21
g s04 "over-the-shoulder shot from behind a woman in a headwrap, at home at night under one bare light bulb, a 10-year-old Nigerian girl in a checked school uniform with braids holding up a letter, looking at her mother hopefully" 14
g s06 "close-up insert of a wet ruled notebook page with rain-smudged running ink, an older man's apologetic hand holding it out, rain drops, a cap visible at the edge" 16
g s07 "close-up of a woman's hand holding an Android smartphone in the foreground, sharp, behind it out of focus a 10-year-old girl in school uniform with braids waiting, night interior, shallow depth of field" 17
g s08 "close-up of a $W in a dark room, her face lit only by the glow of a phone screen from below, still, thoughtful, regretful, deep shadows" 21
g s09 "macro close-up of a thumb pressing and holding the microphone button on an Android smartphone screen, the phone held near a woman's mouth, she is speaking softly" 19
g s11 "two-shot at night, a $W sitting with her 10-year-old daughter in school uniform leaning on her shoulder, both looking at a phone screen, the mother smiling with relief, warm light from the screen on their faces" 21
g s12 "medium close-up at a market stall at dusk, a $W handing a folded banknote to a kind older man in a cap, while in her other hand she holds her Android phone, she glances at the screen and smiles" 21
echo DONE
