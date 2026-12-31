/* LOOK: the colours, the lettering and the first number keys of the screens. Change a value and run "node build.js". */

const Look={
  font:'Archivo',
  fontLink:'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..125,400..800&display=swap',
  colours:{
    panel:'#0d2347',         // menus and boxes
    raised:'#163461',        // cards and rows on a menu
    drawing:'#122c57',       // behind line drawings and the floor plan
    text:'#ffffff',
    pale:'#cfe0f7',          // smaller text, and the lines of a drawing
    line:'#8fb4e8',          // measurements, borders and bars
    chosen:'#ffd23f',        // whatever is chosen now, and nothing else
    onChosen:'#0d2347',      // text on top of it
    alert:'#ff8a3d',         // warnings, and the one main button
    onAlert:'#1d0d02',
    warm:'#ffc39c',          // warning text on a dark box
    delete:'#b3261a'},
  /* the pins over your land, seen from above */
  pins:{cool:'#0f8b8d', power:'#ffd23f', compute:'#1f5fc4', net:'#7a3fc0', alert:'#b3261a'}};

/* What number keys 1 to 8 hold in a new game: the list (floor, wall, roof, line or item), then the id. Key 9 opens every part. */
const Favourites=['floor slab', 'wall timber', 'wall door', 'roof pitch', 'item meter', 'item board', 'item router', 'item pc'];
