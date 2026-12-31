# How to change the game

Everything you can build, and the world around it, is described in the files in `src/config/`. You change a file, then run one command. You do not need to touch the game's code.

| To change | Open |
|---|---|
| Machines, power, cooling, furniture, outdoor things | `equipment.js` |
| Floors, walls, roofs, trays and pipes | `structure.js` |
| Processors, graphics cards and other computer parts | `computers.js` |
| Lands, weather, the village, landmarks | `lands.js` |
| Staff, the jobs they do all day, and drones | `people.js` |
| Model sizes, ideas, research, customers, rivals | `company.js` |
| Starting money, stages, goals, paint colours | `game.js` |
| Colours and lettering of the menus, and what is on the number keys in a new game | `look.js` |
| Ready-made plans on the drawing board | `plans.js` |
| Small pieces the game adds by itself, such as gutters, cars and servers | `fittings.js` |

`shapes.js` explains the words used to draw things. You only read that one.

## Every change, step by step

1. Open the file and change what you like.
2. In the `bareacre` folder, run `node build.js`.
3. If you made a mistake, nothing is built, and it tells you which file and which line or part to fix.
4. Open `test/index.html` in a browser to try it.
5. To put it online, save your change to GitHub. The website updates by itself a moment later:
   `git add -A`, then `git commit -m "what you changed"`, then `git push`.

## Example: a new thing to place

Add this to `equipment.js`, just after `const Equipment={`:

```js
robot:{
  name:'Robot arm', group:'decor', price:900, stage:0, size:[1,1,1.8], place:'indoors', text:'Waves at people.',
  mood:2,
  model:[
    ['dark',tube(.3,.35,.2)],
    ['#e07020',box(.18,1,.18,0,.2),box(.7,.16,.16,.3,1.15)]]},
```

It now has a card with a picture in the build menu, a price, and rules about where it can stand. `size` is width, depth and height in metres. `stage` is when it unlocks: 0 is the start, 5 is a campus.

Words that give a thing a job: `grid` (kW of power), `solar`, `windPower`, `backup`, `feeds` and `reach` (a power board), `cools`, `uses` (kW it needs), `ports`, `machine:'desk'`, `'rack'` or `'dense'`, `fireSafety`, `camera`, `lamp`, `mood`, `seats`. The things already in the file show how each one is used.

Each line of a `model` starts with a material or a colour like `'#e07020'`. Use `'paint'` for the part the player can colour.

## Example: a new land

In `lands.js`, copy one land from its name to its closing `}`, give it a new id and change the colours, trees, weather and price. It appears under Company, Sites.

## Two rules

- **Do not rename an id that is already there** (the short name before `:{`). Saved games use it. The `name` that players see can change at any time.
- If you delete something, saved games that had it still open. They just lose that thing.

## What still needs code

A brand-new kind of behaviour, the detailed computer parts on the workbench, and what each idea, research line or staff member does. Their amounts, prices and words are in the files above, except the help staff give, which is fixed.

## Give a worker another job

Open `people.js` and find the trade. Each line under `jobs` is one thing they do. You can pick it for a person in the game under Company, Team.

```
{name:'Cooling units', at:['ac','crah','fan'], doing:'Servicing the', move:'fix'}
```

- `name` is the text on the button.
- `at` lists the things they work at, using the names from `equipment.js`. Write `patrol:1` instead to let them walk the buildings.
- `doing` is shown with the name of the thing after it: "Servicing the air handler".
- `move` is how they stand: `check`, `fix`, `type`, `write`, `look` or `drink`.
- `carry:1` lets them bring a box along.

`repairs:1` on the trade itself means those people also hurry to broken machines and mend them.

## Add a ready-made plan

Players can put these on the drawing board with one click. Add one to `plans.js`:

```js
cabin:{
  name:'Garden cabin', text:'A quiet place to think.', size:[6,6],
  rooms:[{at:[0,0], size:[6,6], floor:'wood', wall:'timber', roof:'pitch', colours:[11,7,4]}],
  openings:[['door',2,4,'front'], ['window',4,2,'right']],
  things:[['desk',1,1], ['plant',5,5], ['light',3,3]]},
```

Everything is in metres from the back left corner. Then run `node tools/plantest.js`. It builds every plan on empty land, turned all four ways, and tells you what does not fit.
