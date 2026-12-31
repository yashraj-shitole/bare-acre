/* PEOPLE: who you can hire, what they look like, and who applies.
   wage is dollars a second. stage is when they start to apply. worksAt lists the equipment they like to stand at (ids from equipment.js).
   The help each one gives is a rule in the game. You can change the words here, but not the help itself. */
/* jobs: what somebody of this trade does all day. name is what you choose from under Company, Team. at lists the things they work at (ids from equipment.js),
   or patrol:1 to walk the buildings. doing is shown with the name of the thing after it. move is how they stand: check, fix, type, write, look or drink. carry:1 brings a box.
   repairs:1 means they also hurry to broken machines and mend them. */
const Staff={
elec:{name:'Electrician', price:4000, wage:1.6, stage:2, most:3, text:'Machines draw 3% less power.', shirt:'#e3802a', trousers:'#2b3b4d', helmet:'#f4c430', vest:1, repairs:1, jobs:[
    {name:'Power boards', at:['board','cab','bus'], doing:'Checking the', move:'check'},
    {name:'Batteries and generators', at:['ups','gen','trafo','sub'], doing:'Testing the', move:'check'},
    {name:'Cables in the racks', at:['rack','dense','pc'], doing:'Checking the cables of the', move:'fix'}]},
guard:{name:'Security guard', price:5000, wage:2, stage:3, most:3, text:'Trust recovers faster.', shirt:'#22303c', trousers:'#1c242b', vest:1, jobs:[
    {name:'Patrol', patrol:1, doing:'On patrol', move:'look'},
    {name:'Gate and cameras', at:['booth','cam'], doing:'Keeping watch at the', move:'look'},
    {name:'Fire safety', at:['fire'], doing:'Inspecting the', move:'check'}]},
tech:{name:'Repair drone', price:1800, wage:.5, stage:2, most:4, text:'Flies to broken machines and fixes them.', drone:'orange'},
clean:{name:'Cleaning drone', price:900, wage:.2, stage:1, most:3, text:'Keeps dust out. Machines run 4% faster for each one.', drone:'white'},
eng:{name:'Cooling engineer', price:6000, wage:2, stage:2, most:3, text:'Every room cools 8% better.', shirt:'#2f6f9f', trousers:'#3a4148', helmet:'#f4f1ea', jobs:[
    {name:'Cooling units', at:['ac','crah','fan'], doing:'Servicing the', move:'fix'},
    {name:'Chillers and towers', at:['chill','tower'], doing:'Checking the', move:'check'},
    {name:'Rack temperatures', at:['rack','dense','pc'], doing:'Taking the temperature of the', move:'check'}]},
sci:{name:'Researcher', price:9000, wage:4, stage:2, most:5, text:'Training goes 10% faster.', shirt:'#eef0ee', trousers:'#3d4a57', picture:'#dfe5e4', coat:1, jobs:[
    {name:'Servers', at:['rack','dense','pc'], doing:'Running tests on the', move:'type'},
    {name:'Whiteboard', at:['white'], doing:'Working out an idea on the', move:'write'},
    {name:'Desk work', at:['desk','meet'], doing:'Writing up results at the', move:'type'}]},
buy:{name:'Buyer', price:14000, wage:5, stage:3, most:3, text:'Parts and equipment cost 5% less.', shirt:'#7a4f73', trousers:'#33383e', jobs:[
    {name:'Stock', at:['shelf','box'], doing:'Sorting the', move:'fix', carry:1},
    {name:'Parts for the machines', at:['rack','dense','pc'], doing:'Bringing parts to the', move:'fix', carry:1},
    {name:'Desk work', at:['desk','meet'], doing:'Ordering parts at the', move:'type'}]},
care:{name:'Customer care', price:7000, wage:3, stage:3, most:3, text:'Trust recovers faster and models earn 5% more.', shirt:'#4f8a5a', trousers:'#3b4350', jobs:[
    {name:'Answering customers', at:['desk','meet'], doing:'Answering customers at the', move:'type'},
    {name:'Watching the screens', at:['screen'], doing:'Watching the', move:'look'}]}};

/* one of these is given to everybody who applies */
const Characters={
quick:{name:'Quick learner', text:'Gains experience twice as fast'},
thrift:{name:'Modest', text:'Asks for 35% less pay'},
night:{name:'Night owl', text:'Works 40% better after dark'},
early:{name:'Early bird', text:'Works 25% better by day'},
mentor:{name:'Mentor', text:'Everyone else learns 30% faster'},
joker:{name:'Good company', text:'Lifts everyone’s mood'},
steady:{name:'Unflappable', text:'Mood never affects their work'}};

const FirstNames=['Ada','Bo','Cleo','Dev','Esme','Farid','Greta','Hugo','Ines','Jun','Kofi','Lena','Milo','Nadia','Otis','Priya','Quinn','Rosa','Sami','Tove','Uma','Viktor','Wren','Yara','Zeke'];
const LastNames=['Alder','Birch','Croft','Dale','Ember','Finch','Grove','Heath','Ives','Kerr','Lark','Marsh','Nash','Oakes','Pike','Reed','Stone','Thorne','Vale','Wells'];
const SkinColours=['#f0c8a4','#d9a077','#b87a52','#8a5636','#5f3a26','#e6b48c'];
const HairColours=['#2a1d16','#5a3a22','#a9772f','#1b1b1d','#8d8f90','#7a2f1c'];
