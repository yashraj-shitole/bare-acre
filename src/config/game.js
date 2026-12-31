/* GAME: how you start, the stages and their goals, and the paint colours.
   A goal has words, a rule for when it is done, and the card it points to.
   Rules you can use in done:
     own:'fire'  or own:['crah','chill']   you have one of each
     room:60          closed rooms of 60 m² in all            foundation:16   m² of foundation
     walls:7          pieces of wall                          roof:4          pieces of roof
     doorAndRoom:16   a closed room of 16 m² and a door       fitted:'pc'     one with parts in it
     working:'rack'   one that is running                     joined:'power'  a machine on a 'power' or 'data' tray, or a 'water' pipe
     compute:900      compute right now. Add ever:1 to count the most you ever had
     running:1        any machine is working
     model:'Seed'     you launched that size or larger        customers:1     signed so far
     hired:'tech'     that person or drone                    people:2        people in the team
     sites:2          lands you own                           lead:1          skills in which you lead the market */
const Start={money:7500, moneyPerStar:2500, name:'Bare Acre Computing', modelName:'Fallow', trust:60};

const Stages=[
{name:'Open land', reward:1500, goals:[
  {text:'Bring in a grid connection', done:{own:'meter'}, show:[['item','meter']]},
  {text:'Pour a foundation of 16 m² or more', done:{foundation:16}, show:[['floor','slab']]},
  {text:'Put walls around it', done:{walls:7}, show:[['wall','timber']]},
  {text:'Cover it with a roof', done:{roof:4}, show:[['roof','pitch']]},
  {text:'Fit a door, so the room is closed and you can get in', done:{doorAndRoom:16}, show:[['wall','door']]}]},
{name:'Shed', reward:2500, goals:[
  {text:'Install a power board indoors', done:{own:'board'}, show:[['item','board']]},
  {text:'Set up a desk computer and fit its parts', done:{fitted:'pc'}, show:[['item','pc']]},
  {text:'Connect a router', done:{own:'router'}, show:[['item','router']]},
  {text:'Get a machine running', done:{running:1}, show:[['item','pc']]},
  {text:'Train and launch a Seed model', done:{model:'Seed'}, show:[['ai','']]}]},
{name:'Workshop', reward:9000, goals:[
  {text:'Close in 60 m² of floor', done:{room:60}, show:[['floor','slab']]},
  {text:'Bring in a transformer', done:{own:'trafo'}, show:[['item','trafo']]},
  {text:'Install a server rack with working servers', done:{working:'rack'}, show:[['item','rack']]},
  {text:'Run a power tray from a cabinet to a rack', done:{joined:'power'}, show:[['line','p']]},
  {text:'Cool it with an air conditioner', done:{own:'ac'}, show:[['item','ac']]},
  {text:'Hire a repair drone', done:{hired:'tech'}, show:[['co','team']]},
  {text:'Launch a Sprout model', done:{model:'Sprout'}, show:[['ai','']]},
  {text:'Sign your first customer', done:{customers:1}, show:[['co','cust']]}]},
{name:'Server room', reward:40000, goals:[
  {text:'Close in 160 m² of floor', done:{room:160}, show:[['floor','slab']]},
  {text:'Add a fire system', done:{own:'fire'}, show:[['item','fire']]},
  {text:'Add a battery bank for power cuts', done:{own:'ups'}, show:[['item','ups']]},
  {text:'Run air handlers from a chiller', done:{own:['crah','chill']}, show:[['item','chill'],['item','crah']]},
  {text:'Pipe a chiller to an air handler', done:{joined:'water'}, show:[['line','w']]},
  {text:'Hire two people', done:{people:2}, show:[['co','team']]},
  {text:'Reach 900 compute', done:{compute:900, ever:1}, show:[['item','rack']]},
  {text:'Launch a Sapling model', done:{model:'Sapling'}, show:[['ai','']]}]},
{name:'Data centre', reward:250000, goals:[
  {text:'Close in 500 m² of floor', done:{room:500}, show:[['floor','slab']]},
  {text:'Bring in a substation', done:{own:'sub'}, show:[['item','sub']]},
  {text:'Open a second site', done:{sites:2}, show:[['co','sites']]},
  {text:'Lead the market in one skill', done:{lead:1}, show:[['co','market']]},
  {text:'Reach 14,000 compute', done:{compute:14000, ever:1}, show:[['item','rack']]},
  {text:'Launch a Grove model', done:{model:'Grove'}, show:[['ai','']]}]},
{name:'Campus', reward:5000000, goals:[
  {text:'Own three sites', done:{sites:3}, show:[['co','sites']]},
  {text:'Install a dense rack with working servers', done:{working:'dense'}, show:[['item','dense']]},
  {text:'Launch a Forest model', done:{model:'Forest'}, show:[['ai','']]},
  {text:'Reach 200,000 compute', done:{compute:200000, ever:1}, show:[['item','rack']]},
  {text:'Launch a Wildwood model', done:{model:'Wildwood'}, show:[['ai','']]}]},
{name:'Wildwood'}];

/* the paint colours. Add new ones at the end: saved games remember them by their place in this list */
const Paint=['#f4f1ea','#c9cdc8','#6d767a','#2b3336','#b5533c','#d9822b','#e3b93f','#5d8a57','#2f6f73','#3f6fa8','#7a4f73','#8a5a35'];
