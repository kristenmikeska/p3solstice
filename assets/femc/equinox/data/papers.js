/* Persona 3: Equinox · Handwritten papers (Dec 28 2026; Kat: "a cg or note that pops up on the screen of the note in
   haechans messy musician handwriting would be so good here"). A scene line `{ n | t, paper: '<id>' }` lays the paper named
   here over the scene while that line is up (equinox/paper.js draws it in code, so the words stay exact and readable).
   Each paper:
     kind   'staff' (a strip of staff paper, five-line staves) | 'plain'
     tilt   degrees the paper sits at (negative leans left)
     ink    optional CSS colour (default a warm near-black ballpoint)
     lines  the copies written down it, top to bottom: { t: text, ko: true for Korean (the font covers both),
            x: how it's crossed out: 'strike' one hard line per row | 'double' two | 'scribble' a zigzag | '' none,
            torn: [left %, top %] spots where the pen tore through (optional) }
     notes  margin doodles: [{ at: top %, kind: 'quarter' | 'eighths' }]
   The strip is clipped at its folded bottom edge, so a paper can list more copies than fit. */
window.EQX_PAPERS = {
  // haechan.js, 7/29 roof: "one line ... in English, and then under it again in Korean, and then the English again, and again,
  // all the way down the strip ... every one of them crossed out, hard, so hard the pen had torn through in places". It
  // always ends with please.
  'hyuck-stay': (() => {
    const en = "Ask her to stay with you, Hyuck. Just say it. She would. She'd stay if you asked. She'd do it for you. please";
    const ko = '혁아, 옆에 있어 달라고 해. 그냥 말해. 걔는 그럴 거야. 네가 부탁하면 있어 줄 거야. 널 위해서라면 그래 줄 거야. 제발';
    return {
      kind: 'staff', tilt: -3.2,
      lines: [
        { t: en, x: 'strike' },
        { t: ko, ko: true, x: 'strike' },
        { t: en, x: 'strike', torn: [[8, 30]] },
        { t: ko, ko: true, x: 'scribble', torn: [[80, 40]] },
        { t: en, x: 'double', torn: [[62, 45], [90, 82]] },
        { t: ko, ko: true, x: 'strike' },
        { t: en, x: 'scribble', torn: [[30, 50]] },
        { t: ko, ko: true, x: 'double' }
      ],
      notes: [{ at: 14, kind: 'quarter' }, { at: 58, kind: 'eighths' }]
    };
  })()
};
