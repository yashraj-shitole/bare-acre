# Bare Acre

A 3D browser game about growing an AI company from an empty field to a data centre campus. You pour the floors, raise the walls, wire the power and cooling, put the computers together part by part, hire a team and train models to earn money. You can build by hand, or draw it all on the drawing board first.

Play it: https://bare-acre.vercel.app

An account is optional. Without one, games are saved in the browser.

## Run it on your computer

You need Node.js. There is nothing to install.

```
node build.js
```

This writes the game to `site/index.html`. Open that file in a browser to play.

## Change it

Parts, lands, staff, prices and colours are settings in `src/config/`. [How to change the game](HOW-TO-CHANGE-THE-GAME.md) explains each step.

| Folder | What is in it |
|---|---|
| `src/config/` | Everything you can build, and the world around it |
| `src/` | The game itself |
| `tools/` | Checks: `node tools/sim.js src` plays through the economy, `node tools/ptest.js src` tests the physics, `node tools/plantest.js` builds every ready-made plan |
| `supabase/` | The database table for saved games, and who may read it |

Built with [three.js](https://threejs.org) and [Supabase](https://supabase.com). Every push to `main` goes to the website through Vercel.
